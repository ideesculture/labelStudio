<?php
/* ----------------------------------------------------------------------
 * labelstudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture
 *
 * This program is free software: you can redistribute it and/or modify it
 * under the terms of the GNU General Public License as published by the
 * Free Software Foundation, version 3 of the License. It is distributed in
 * the hope that it will be useful, but WITHOUT ANY WARRANTY. See the LICENSE
 * file or <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Frozen selections (CONTRAT.md § e.5, labelstudio_selections): record,
 * checked records, set, last search or browse. Deleted or unreadable
 * records are removed (their number is returned in denied), the selection
 * can only be read by its creator and expires after
 * selectionRetentionHours.
 */
final class Selection
{
	public const MAX_IDS_REQUEST = 20000;

	/**
	 * POST Selection.
	 * @param array<string, mixed> $body SelectionRequest
	 * @return array<string, mixed> Selection
	 */
	public static function create(\ca_users $user, array $body, ?\RequestHTTP $request): array
	{
		self::purge();
		$extra = array_diff(array_keys($body), ['kind', 'table', 'id', 'ids', 'setId', 'findType', 'returnUrl']);
		if ($extra) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.unknown_properties', ['list' => implode(', ', $extra)]));
		}
		$kind = $body['kind'] ?? null;
		$table = $body['table'] ?? null;
		if (!in_array($kind, ['record', 'ids', 'set', 'find'], true) || !is_string($table)) {
			throw new ApiException('BAD_REQUEST', I18n::t('selection.kind_table_expected'));
		}
		if (!FieldCatalog::isActiveTable($table)) {
			throw new ApiException('BAD_REQUEST', I18n::t('selection.table_unsupported', ['table' => $table]));
		}
		$returnUrl = isset($body['returnUrl']) ? Http::safeReturnPath(is_string($body['returnUrl']) ? $body['returnUrl'] : null) : null;
		$max = (int)Settings::get('maxSelection');
		$setId = null;
		$findType = null;
		$title = '';
		switch ($kind) {
			case 'record':
				if (!isset($body['id']) || !is_int($body['id']) || $body['id'] < 1) {
					throw new ApiException('BAD_REQUEST', I18n::t('selection.id_expected'));
				}
				$ids = [$body['id']];
				break;
			case 'ids':
				if (!isset($body['ids']) || !is_array($body['ids']) || !$body['ids']) {
					throw new ApiException('BAD_REQUEST', I18n::t('selection.ids_expected'));
				}
				if (count($body['ids']) > self::MAX_IDS_REQUEST) {
					throw new ApiException('TOO_LARGE', I18n::t('api.too_many_records'), ['limit' => self::MAX_IDS_REQUEST]);
				}
				foreach ($body['ids'] as $v) {
					if (!is_int($v)) {
						throw new ApiException('BAD_REQUEST', I18n::t('api.ids_integers'));
					}
				}
				$ids = $body['ids'];
				break;
			case 'set':
				if (!isset($body['setId']) || !is_int($body['setId'])) {
					throw new ApiException('BAD_REQUEST', I18n::t('selection.set_id_expected'));
				}
				$setId = $body['setId'];
				[$ids, $title] = self::setItems($user, $setId, $table);
				break;
			default: // find
				$findType = isset($body['findType']) && is_string($body['findType']) && $body['findType'] !== '' ? $body['findType'] : null;
				if ($findType !== null && !preg_match('#^[A-Za-z0-9_]{1,50}(/[A-Za-z0-9_]{1,50})?$#', $findType)) {
					throw new ApiException('BAD_REQUEST', I18n::t('api.invalid_param', ['name' => 'findType']));
				}
				if (!$request) {
					throw new ApiException('BAD_REQUEST', I18n::t('selection.no_find_context'));
				}
				[$ids, $title, $findType] = self::findItems($request, $table, $findType);
				break;
		}
		$ids = array_values(array_unique(array_map('intval', $ids)));
		if (count($ids) > $max) {
			throw new ApiException('TOO_LARGE', I18n::t('selection.too_large', ['count' => count($ids), 'max' => $max]), ['limit' => $max]);
		}
		[$allowed, $denied, $missing] = Access::filterReadable($user, $table, $ids);
		$denied = array_merge($denied, $missing); // deleted or unreadable: same count, without identifiers
		if ($kind === 'record') {
			$title = $allowed ? (RecordData::titles($table, $allowed)[$allowed[0]] ?? '') : '';
		} elseif ($kind === 'ids') {
			$title = I18n::t('selection.title.checked', ['count' => count($ids)]);
		}
		$types = [];
		$codes = FieldCatalog::typeCodeMap($table);
		foreach (FieldCatalog::typeIdsOf($table, $allowed) as $tid) {
			$code = $tid !== null ? ($codes[$tid] ?? '') : '';
			$types[$code] = ($types[$code] ?? 0) + 1;
		}
		$key = bin2hex(random_bytes(16));
		$now = time();
		Schema::db()->query(
			'INSERT INTO labelstudio_selections (sel_key, user_id, table_num, kind, set_id, find_type, title, return_url, ids, id_count, denied_count, created_on)
			 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
			[$key, (int)$user->getPrimaryKey(), (int)\Datamodel::getTableNum($table), $kind, $setId, $findType, mb_substr($title, 0, 255), $returnUrl,
				json_encode($allowed), count($allowed), count($denied), $now]
		);
		return self::toApi(self::row($key) ?? []);
	}

	/** GET Selection: the creator only, before expiry. @return array<string, mixed> */
	public static function get(\ca_users $user, string $key): array
	{
		$row = preg_match('/^[0-9a-f]{32}$/', $key) ? self::row($key) : null;
		$ttl = 3600 * (int)Settings::get('selectionRetentionHours');
		if (!$row || (int)$row['user_id'] !== (int)$user->getPrimaryKey() || (int)$row['created_on'] < time() - $ttl) {
			throw new ApiException('NOT_FOUND', I18n::t('selection.not_found'));
		}
		// rights may have changed since then: filter again
		$table = (string)\Datamodel::getTableName((int)$row['table_num']);
		$ids = (array)json_decode((string)$row['ids'], true);
		[$allowed, $denied, $missing] = Access::filterReadable($user, $table, $ids);
		$out = self::toApi($row, $allowed);
		$out['denied'] = (int)$row['denied_count'] + count($denied) + count($missing);
		return $out;
	}

	/** @return array<string, mixed>|null */
	public static function row(string $key): ?array
	{
		$res = Schema::db()->query('SELECT * FROM labelstudio_selections WHERE sel_key = ?', [$key]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	/** Selection of openapi.yaml. @return array<string, mixed> */
	public static function toApi(array $row, ?array $ids = null): array
	{
		$table = (string)\Datamodel::getTableName((int)$row['table_num']);
		$ids = $ids ?? array_map('intval', (array)json_decode((string)$row['ids'], true));
		$types = [];
		$codes = FieldCatalog::typeCodeMap($table);
		foreach (FieldCatalog::typeIdsOf($table, $ids) as $tid) {
			$code = $tid !== null ? ($codes[$tid] ?? '') : '';
			$types[$code] = ($types[$code] ?? 0) + 1;
		}
		return [
			'sel' => (string)$row['sel_key'],
			'kind' => (string)$row['kind'],
			'table' => $table,
			'title' => (string)$row['title'],
			'count' => count($ids),
			'denied' => (int)$row['denied_count'],
			'ids' => $ids,
			'types' => $types ?: new \stdClass(),
			'setId' => $row['set_id'] !== null ? (int)$row['set_id'] : null,
			'returnUrl' => $row['return_url'] !== null ? (string)$row['return_url'] : null,
			'createdOn' => Plugin::isoDate((int)$row['created_on']),
		];
	}

	/**
	 * Items of a readable set, in the order of the set.
	 * @return array{0: list<int>, 1: string}
	 */
	private static function setItems(\ca_users $user, int $setId, string $table): array
	{
		$set = new \ca_sets();
		if (!$set->load($setId) || (int)$set->get('deleted')
			|| !$set->haveAccessToSet((int)$user->getPrimaryKey(), __CA_SET_READ_ACCESS__, $setId)) {
			throw new ApiException('NOT_FOUND', I18n::t('selection.set_not_found'));
		}
		if ((int)$set->get('table_num') !== (int)\Datamodel::getTableNum($table)) {
			throw new ApiException('BAD_REQUEST', I18n::t('selection.set_other_table', ['table' => $table]));
		}
		$items = $set->getItemRowIDs();
		$ids = is_array($items) ? array_map('intval', array_keys($items)) : [];
		$name = (string)$set->get('ca_sets.preferred_labels.name');
		return [$ids, $name !== '' ? $name : (string)$set->get('set_code')];
	}

	/**
	 * Results of the last search or browse (ResultContext).
	 * @return array{0: list<int>, 1: string, 2: string|null}
	 */
	private static function findItems(\RequestHTTP $request, string $table, ?string $findType): array
	{
		if ($findType === null) {
			$ctx = \ResultContext::getResultContextForLastFind($request, $table);
			$findType = \ResultContext::getLastFind($request, $table);
		} else {
			$parts = explode('/', $findType);
			$ctx = new \ResultContext($request, $table, $parts[0], $parts[1] ?? null);
		}
		$list = $ctx ? $ctx->getResultList() : null;
		if (!is_array($list)) {
			throw new ApiException('NOT_FOUND', I18n::t('selection.no_recent_find'));
		}
		$expr = $ctx ? (string)$ctx->getSearchExpression(true) : '';
		$title = $expr !== '' && $expr !== '*' ? I18n::t('selection.title.search', ['expression' => $expr]) : I18n::t('selection.title.results');
		return [array_map('intval', array_values($list)), mb_substr($title, 0, 255), $findType !== null && $findType !== '' ? (string)$findType : null];
	}

	/** Purge of expired selections (at the start of each POST Selection). */
	public static function purge(): void
	{
		$ttl = 3600 * (int)Settings::get('selectionRetentionHours');
		Schema::db()->query('DELETE FROM labelstudio_selections WHERE created_on < ?', [time() - $ttl]);
	}
}
