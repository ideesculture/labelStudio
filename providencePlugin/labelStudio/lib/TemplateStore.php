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
 * Label templates (labelstudio_templates): visibility and rights
 * (CONTRAT.md § e.9, D1 to D3), revision, soft deletion, event log.
 */
final class TemplateStore
{
	public const LIST_DEFAULT = 200;
	public const LIST_MAX = 500;
	public const PREVIEW_MAX = 60000;

	/** Signatures of the thumbnail formats, by media type of the data: URI. */
	private const PREVIEW_SIGNATURES = ['png' => "\x89PNG\r\n\x1A\n", 'jpeg' => "\xFF\xD8\xFF"];

	/**
	 * Thumbnail of a template (security plan 2.7): data: URI of a PNG or JPEG
	 * image, PREVIEW_MAX characters at most, strict base64 (alphabet and
	 * padding only, no spaces) whose decoded content starts with the signature
	 * of the declared type, as for the images of the template.
	 */
	public static function isValidPreview(mixed $preview): bool
	{
		if (!is_string($preview) || strlen($preview) > self::PREVIEW_MAX
			|| !preg_match('#^data:image/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$#D', $preview, $m) || strlen($m[2]) % 4 !== 0) {
			return false;
		}
		$bin = base64_decode($m[2], true);
		$signature = self::PREVIEW_SIGNATURES[$m[1]];
		return is_string($bin) && strncmp($bin, $signature, strlen($signature)) === 0;
	}

	private static function db(): \Db
	{
		return Schema::db();
	}

	/** @return array<string, mixed>|null raw row, deleted ones included */
	public static function row(int $id): ?array
	{
		$res = self::db()->query('SELECT * FROM labelstudio_templates WHERE template_id = ?', [$id]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	// ------------------------------------------------------------------ rights (§ e.9)

	public static function isVisible(\ca_users $user, array $row): bool
	{
		if ((int)$row['deleted']) {
			return false;
		}
		$admin = Access::isAdministrator($user);
		switch ($row['scope']) {
			case 'global':
				return true;
			case 'group':
				return $admin || Access::can($user, 'manageShared') || in_array((int)$row['group_id'], Access::groupIds($user), true);
			default:
				return $admin || (int)$row['user_id'] === (int)$user->getPrimaryKey();
		}
	}

	/** Right to edit and delete a template, according to its current scope. */
	public static function isEditable(\ca_users $user, array $row): bool
	{
		if ((int)$row['deleted']) {
			return false;
		}
		return self::canWriteScope($user, (string)$row['scope'], $row['group_id'] !== null ? (int)$row['group_id'] : null, (int)$row['user_id']);
	}

	/** Right to write in a scope (creation or update). */
	public static function canWriteScope(\ca_users $user, string $scope, ?int $groupId, ?int $ownerId): bool
	{
		$admin = Access::isAdministrator($user);
		switch ($scope) {
			case 'global':
				return Access::can($user, 'manageShared');
			case 'group':
				if ($admin) {
					return true;
				}
				return Access::can($user, 'manageShared') && $groupId !== null && in_array($groupId, Access::groupIds($user), true);
			case 'user':
				if ($admin) {
					return true;
				}
				return ($ownerId === null || $ownerId === (int)$user->getPrimaryKey()) && Access::can($user, 'editTemplates');
		}
		return false;
	}

	// ------------------------------------------------------------------ reading

	/**
	 * Visible templates, filtered and paginated.
	 * @param array<string, mixed> $f table, types (list of codes), scope, q, withJson, offset, limit
	 * @return array{0: list<array<string, mixed>>, 1: int}
	 */
	public static function listVisible(\ca_users $user, array $f): array
	{
		$where = ['deleted = 0'];
		$params = [];
		if (!empty($f['table'])) {
			$where[] = 'table_num = ?';
			$params[] = (int)\Datamodel::getTableNum((string)$f['table']);
		} else {
			$nums = array_map(static fn (string $t): int => (int)\Datamodel::getTableNum($t), FieldCatalog::activeTables());
			$where[] = $nums ? 'table_num IN (' . implode(',', $nums) . ')' : '1 = 0';
		}
		if (!empty($f['scope'])) {
			$where[] = 'scope = ?';
			$params[] = (string)$f['scope'];
		}
		if (isset($f['q']) && $f['q'] !== '') {
			$where[] = 'name LIKE ?';
			$params[] = '%' . addcslashes((string)$f['q'], '%_\\') . '%';
		}
		// visibility, in SQL (§ e.9)
		$uid = (int)$user->getPrimaryKey();
		if (!Access::isAdministrator($user)) {
			$vis = ["scope = 'global'", "(scope = 'user' AND user_id = " . $uid . ')'];
			if (Access::can($user, 'manageShared')) {
				$vis[] = "scope = 'group'";
			} elseif ($groups = Access::groupIds($user)) {
				$vis[] = "(scope = 'group' AND group_id IN (" . implode(',', $groups) . '))';
			}
			$where[] = '(' . implode(' OR ', $vis) . ')';
		}
		$cols = 'template_id, table_num, type_codes, name, description, scope, user_id, group_id, json_version, revision, origin_kind, origin_key, created_on, created_by, updated_on, updated_by, deleted'
			. (!empty($f['withJson']) ? ', json, preview' : ', preview');
		$res = self::db()->query(
			'SELECT ' . $cols . ' FROM labelstudio_templates WHERE ' . implode(' AND ', $where)
			. " ORDER BY FIELD(scope, 'global', 'group', 'user'), name, template_id",
			$params
		);
		$rows = [];
		$types = isset($f['types']) && is_array($f['types']) ? array_values(array_filter($f['types'], 'strlen')) : [];
		while ($res && $res->nextRow()) {
			$row = $res->getRow();
			if ($types) {
				$codes = json_decode((string)$row['type_codes'], true);
				if (is_array($codes) && $codes && !array_intersect($codes, $types)) {
					continue;
				}
			}
			$rows[] = $row;
		}
		$total = count($rows);
		$offset = max(0, (int)($f['offset'] ?? 0));
		$limit = min(self::LIST_MAX, max(1, (int)($f['limit'] ?? self::LIST_DEFAULT)));
		$out = [];
		foreach (array_slice($rows, $offset, $limit) as $row) {
			$out[] = self::toApi($user, $row, !empty($f['withJson']));
		}
		return [$out, $total];
	}

	/** Visible template, otherwise NOT_FOUND (same response as for a template that does not exist). @return array<string, mixed> */
	public static function getVisible(\ca_users $user, int $id): array
	{
		$row = self::row($id);
		if (!$row || !self::isVisible($user, $row) || !FieldCatalog::isActiveTable((string)\Datamodel::getTableName((int)$row['table_num']))) {
			throw new ApiException('NOT_FOUND', I18n::t('template.error.not_found'));
		}
		return $row;
	}

	/** Field definitions of a stored template (key -> FieldDef). @return array<string, array<string, mixed>> */
	public static function fieldsOf(array $row): array
	{
		$tpl = json_decode((string)$row['json'], true);
		return (is_array($tpl) && is_array($tpl['fields'] ?? null)) ? $tpl['fields'] : [];
	}

	/** TemplateRecord of openapi.yaml. @return array<string, mixed> */
	public static function toApi(\ca_users $user, array $row, bool $withJson): array
	{
		$group = null;
		if ($row['scope'] === 'group' && $row['group_id'] !== null) {
			$g = self::groupInfo((int)$row['group_id']);
			$group = $g
				? ['id' => (int)$row['group_id'], 'code' => $g['code'], 'name' => $g['name'], 'member' => in_array((int)$row['group_id'], Access::groupIds($user), true)]
				: ['id' => (int)$row['group_id'], 'code' => '', 'name' => I18n::t('template.deleted_group'), 'member' => false];
		}
		$out = [
			'id' => (int)$row['template_id'],
			'name' => (string)$row['name'],
			'description' => (string)($row['description'] ?? ''),
			'table' => (string)\Datamodel::getTableName((int)$row['table_num']),
			'types' => (array)(json_decode((string)$row['type_codes'], true) ?: []),
			'scope' => (string)$row['scope'],
			'group' => $group,
			'owner' => ['id' => (int)$row['user_id'], 'name' => self::userName((int)$row['user_id'])],
			'revision' => (int)$row['revision'],
			'editable' => self::isEditable($user, $row),
			'origin' => $row['origin_kind'] !== null ? ['kind' => (string)$row['origin_kind'], 'key' => (string)$row['origin_key']] : null,
			'createdOn' => Plugin::isoDate((int)$row['created_on']),
			'updatedOn' => Plugin::isoDate((int)$row['updated_on']),
			'updatedBy' => self::userName((int)$row['updated_by']),
			// a thumbnail saved before the strict check (security plan 2.7) that fails it is left out
			'preview' => isset($row['preview']) && $row['preview'] !== '' && self::isValidPreview((string)$row['preview']) ? (string)$row['preview'] : null,
		];
		if ($withJson && isset($row['json'])) {
			$tpl = json_decode((string)$row['json']);
			if ($tpl instanceof \stdClass && isset($tpl->origin) && is_object($tpl->origin)) {
				$out['origin'] = $tpl->origin;
			}
			$out['template'] = $tpl;
		}
		return $out;
	}

	/** @return array{code: string, name: string}|null */
	public static function groupInfo(int $groupId): ?array
	{
		static $cache = [];
		if (!array_key_exists($groupId, $cache)) {
			$res = self::db()->query('SELECT code, name FROM ca_user_groups WHERE group_id = ?', [$groupId]);
			$cache[$groupId] = ($res && $res->nextRow()) ? ['code' => (string)$res->get('code'), 'name' => (string)$res->get('name')] : null;
		}
		return $cache[$groupId];
	}

	public static function userName(int $userId): string
	{
		static $cache = [];
		if (!array_key_exists($userId, $cache)) {
			$res = self::db()->query('SELECT user_name FROM ca_users WHERE user_id = ?', [$userId]);
			$cache[$userId] = ($res && $res->nextRow()) ? (string)$res->get('user_name') : I18n::t('template.deleted_user');
		}
		return $cache[$userId];
	}

	/** Groups of openapi.yaml: groups of the user, all of them for the administrator. @return list<array<string, mixed>> */
	public static function groupsFor(\ca_users $user): array
	{
		$mine = Access::groupIds($user);
		$sql = 'SELECT group_id, code, name FROM ca_user_groups';
		if (!Access::isAdministrator($user)) {
			$sql .= $mine ? ' WHERE group_id IN (' . implode(',', $mine) . ')' : ' WHERE 1 = 0';
		}
		$res = self::db()->query($sql . ' ORDER BY name');
		$out = [];
		while ($res && $res->nextRow()) {
			$out[] = ['id' => (int)$res->get('group_id'), 'code' => (string)$res->get('code'), 'name' => (string)$res->get('name'), 'member' => in_array((int)$res->get('group_id'), $mine, true)];
		}
		return $out;
	}

	// ------------------------------------------------------------------ writing

	/**
	 * TemplateSave. $template is the object form of the JSON received.
	 * @param array<string, mixed> $body body decoded as an array (id, revision, scope, groupId, preview)
	 * @return array<string, mixed> TemplateRecord
	 */
	public static function save(\ca_users $user, array $body, mixed $template): array
	{
		$uid = (int)$user->getPrimaryKey();
		$extra = array_diff(array_keys($body), ['id', 'revision', 'scope', 'groupId', 'template', 'preview']);
		if ($extra) {
			throw new ApiException('BAD_REQUEST', I18n::t('template.error.unknown_properties', ['names' => implode(', ', $extra)]));
		}
		$scope = $body['scope'] ?? null;
		if (!in_array($scope, ['user', 'group', 'global'], true)) {
			throw new ApiException('BAD_REQUEST', I18n::t('template.error.scope_expected'));
		}
		$groupId = null;
		if ($scope === 'group') {
			if (!isset($body['groupId']) || !is_int($body['groupId'])) {
				throw new ApiException('BAD_REQUEST', I18n::t('template.error.group_id_required'));
			}
			$groupId = $body['groupId'];
			if (!self::groupInfo($groupId)) {
				throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/groupId', 'message' => I18n::t('template.error.unknown_group')]]]);
			}
		}
		$preview = $body['preview'] ?? null;
		if ($preview !== null && !self::isValidPreview($preview)) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/preview', 'message' => I18n::t('template.error.preview_invalid')]]]);
		}
		$id = isset($body['id']) && $body['id'] !== null ? $body['id'] : null;
		if ($id !== null && !is_int($id)) {
			throw new ApiException('BAD_REQUEST', I18n::t('template.error.id_integer'));
		}
		$old = null;
		if ($id !== null) {
			$old = self::row($id);
			if (!$old || !self::isVisible($user, $old)) {
				throw new ApiException('NOT_FOUND', I18n::t('template.error.not_found'));
			}
			if (!self::isEditable($user, $old)) {
				throw new ApiException('FORBIDDEN', I18n::t('template.error.cannot_edit'), ['requiredRight' => $old['scope'] === 'user' ? 'editTemplates' : 'manageShared']);
			}
			if (!isset($body['revision']) || !is_int($body['revision'])) {
				throw new ApiException('BAD_REQUEST', I18n::t('template.error.revision_required'));
			}
			if ($body['revision'] !== (int)$old['revision']) {
				throw new ApiException('CONFLICT', I18n::t('template.error.conflict'), ['revision' => (int)$old['revision']]);
			}
		}
		$ownerId = $old ? (int)$old['user_id'] : $uid;
		if (!self::canWriteScope($user, $scope, $groupId, $scope === 'user' ? $ownerId : null)) {
			throw new ApiException('FORBIDDEN', $scope === 'user' ? I18n::t('template.error.cannot_write_user') : I18n::t('template.error.cannot_publish'), ['requiredRight' => $scope === 'user' ? 'editTemplates' : 'manageShared']);
		}
		// template
		if (!$template instanceof \stdClass) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/template', 'message' => I18n::t('template.error.json_object_expected')]]]);
		}
		$template = TemplateValidator::upgrade($template);
		$errors = TemplateValidator::validate($template);
		if ($errors) {
			foreach ($errors as $e) {
				if (!empty($e['tooLarge'])) {
					throw new ApiException('TOO_LARGE', $e['message'], ['limit' => str_contains($e['path'], '/images/') ? TemplateValidator::MAX_IMAGE_BYTES : TemplateValidator::MAX_TEMPLATE_BYTES]);
				}
			}
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => array_map(static fn (array $e): array => ['path' => $e['path'], 'message' => $e['message']], $errors)]);
		}
		$table = (string)$template->table;
		if (!FieldCatalog::isActiveTable($table)) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/template/table', 'message' => I18n::t('template.error.table_not_enabled')]]]);
		}
		if ($old && (int)$old['table_num'] !== (int)\Datamodel::getTableNum($table)) {
			// changing the table is allowed, but the former definitions no longer hold
			$old['json'] = '{}';
		}
		// custom display templates limited to the table of the template (Q-L2-1), for everyone, configure right included
		$cross = [];
		foreach ((array)$template->fields as $key => $def) {
			$d = json_decode((string)json_encode($def), true);
			if (is_array($d) && ($msg = FieldCatalog::freeTemplateRefusal($table, $d, (string)$key)) !== null) {
				$cross[] = ['path' => '/template/fields/' . $key, 'message' => $msg];
			}
		}
		if ($cross) {
			throw new ApiException('VALIDATION_FAILED', I18n::t('template.error.cross_table'), ['errors' => $cross]);
		}
		// authorised display templates (§ e.6): catalogue, previous version of the same template, or configure right
		if (!Access::can($user, 'configure')) {
			$previous = $old ? self::fieldsOf($old) : [];
			$bad = [];
			foreach ((array)$template->fields as $key => $def) {
				$d = json_decode((string)json_encode($def), true);
				if (FieldCatalog::isCatalogDefinition($table, $d)) {
					continue;
				}
				if (isset($previous[$key]) && FieldCatalog::signature($previous[$key]) === FieldCatalog::signature($d)) {
					continue;
				}
				$bad[] = ['path' => '/template/fields/' . $key, 'message' => I18n::t('template.error.definition_not_in_catalog')];
			}
			if ($bad) {
				throw new ApiException('VALIDATION_FAILED', null, ['errors' => $bad]);
			}
		}
		// columns copied, scope and group rewritten
		$template->scope = $scope;
		$template->group = $scope === 'group' ? self::groupInfo((int)$groupId)['code'] : null;
		$json = (string)json_encode($template, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
		$name = mb_substr((string)$template->name, 0, 255);
		$desc = isset($template->description) ? (string)$template->description : null;
		$types = (string)json_encode(array_values((array)$template->types), JSON_UNESCAPED_UNICODE);
		$tableNum = (int)\Datamodel::getTableNum($table);
		$now = time();
		$db = self::db();
		if (!$old) {
			$db->query(
				'INSERT INTO labelstudio_templates (table_num, type_codes, name, description, scope, user_id, group_id, json, json_version, preview, revision, created_on, created_by, updated_on, updated_by, deleted)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 2, ?, 1, ?, ?, ?, ?, 0)',
				[$tableNum, $types, $name, $desc, $scope, $uid, $groupId, $json, $preview, $now, $uid, $now, $uid]
			);
			$newId = (int)$db->getLastInsertID();
			$row = self::row($newId);
			EventLog::sys('template.create', sprintf('Template "%s" created (%s, scope %s)', $name, $table, $scope), self::logData($row));
			return self::toApi($user, $row, true);
		}
		$res = $db->query(
			'UPDATE labelstudio_templates SET table_num = ?, type_codes = ?, name = ?, description = ?, scope = ?, group_id = ?, json = ?, json_version = 2,
			 preview = ?, revision = revision + 1, updated_on = ?, updated_by = ? WHERE template_id = ? AND revision = ? AND deleted = 0',
			[$tableNum, $types, $name, $desc, $scope, $groupId, $json, $preview, $now, $uid, (int)$old['template_id'], (int)$old['revision']]
		);
		$row = self::row((int)$old['template_id']);
		if (!$row || (int)$row['revision'] !== (int)$old['revision'] + 1) {
			throw new ApiException('CONFLICT', I18n::t('template.error.conflict'), ['revision' => $row ? (int)$row['revision'] : null]);
		}
		EventLog::sys('template.update', sprintf('Template "%s" updated (revision %d)', $name, (int)$row['revision']), self::logData($row));
		if ($old['scope'] !== $scope || (int)$old['group_id'] !== (int)$groupId) {
			EventLog::sys('template.share', sprintf('Scope of template "%s": %s -> %s', $name, $old['scope'], $scope), [
				'template_id' => (int)$row['template_id'], 'from_scope' => (string)$old['scope'], 'to_scope' => $scope,
				'group' => $template->group,
			]);
		}
		return self::toApi($user, $row, true);
	}

	/** TemplateDelete: soft deletion. */
	public static function delete(\ca_users $user, array $body): int
	{
		$id = $body['id'] ?? null;
		$rev = $body['revision'] ?? null;
		if (!is_int($id) || !is_int($rev) || array_diff(array_keys($body), ['id', 'revision'])) {
			throw new ApiException('BAD_REQUEST', I18n::t('template.error.id_revision_expected'));
		}
		$row = self::row($id);
		if (!$row || !self::isVisible($user, $row)) {
			throw new ApiException('NOT_FOUND', I18n::t('template.error.not_found'));
		}
		if (!self::isEditable($user, $row)) {
			throw new ApiException('FORBIDDEN', I18n::t('template.error.cannot_delete'), ['requiredRight' => $row['scope'] === 'user' ? 'editTemplates' : 'manageShared']);
		}
		if ($rev !== (int)$row['revision']) {
			throw new ApiException('CONFLICT', I18n::t('template.error.conflict'), ['revision' => (int)$row['revision']]);
		}
		self::db()->query('UPDATE labelstudio_templates SET deleted = 1, deleted_on = ?, deleted_by = ? WHERE template_id = ? AND revision = ?', [time(), (int)$user->getPrimaryKey(), $id, $rev]);
		EventLog::sys('template.delete', sprintf('Template "%s" deleted', (string)$row['name']), self::logData($row));
		return $id;
	}

	/** TemplateDuplicate: personal copy of a visible template. @return array<string, mixed> */
	public static function duplicate(\ca_users $user, array $body): array
	{
		$id = $body['id'] ?? null;
		if (!is_int($id) || array_diff(array_keys($body), ['id', 'name']) || (isset($body['name']) && (!is_string($body['name']) || mb_strlen($body['name']) > 255 || trim($body['name']) === ''))) {
			throw new ApiException('BAD_REQUEST', I18n::t('template.error.duplicate_args'));
		}
		if (!Access::can($user, 'editTemplates') && !Access::can($user, 'manageShared')) {
			throw new ApiException('FORBIDDEN', null, ['requiredRight' => 'editTemplates']);
		}
		$row = self::getVisible($user, $id);
		$tpl = json_decode((string)$row['json']);
		if (!$tpl instanceof \stdClass) {
			throw new ApiException('INTERNAL_ERROR', I18n::t('template.error.stored_unreadable'));
		}
		$name = isset($body['name']) ? trim((string)$body['name']) : mb_substr(I18n::t('template.copy_name', ['name' => (string)$row['name']]), 0, 255);
		$tpl->name = $name;
		$tpl->scope = 'user';
		$tpl->group = null;
		$tpl->origin = (object)['kind' => 'copy', 'name' => (string)$row['name'], 'templateId' => (int)$row['template_id']];
		$uid = (int)$user->getPrimaryKey();
		$now = time();
		$json = (string)json_encode($tpl, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
		self::db()->query(
			'INSERT INTO labelstudio_templates (table_num, type_codes, name, description, scope, user_id, group_id, json, json_version, preview, revision, created_on, created_by, updated_on, updated_by, deleted)
			 VALUES (?, ?, ?, ?, ?, ?, NULL, ?, 2, ?, 1, ?, ?, ?, ?, 0)',
			[(int)$row['table_num'], (string)$row['type_codes'], $name, $row['description'], 'user', $uid, $json, $row['preview'], $now, $uid, $now, $uid]
		);
		$new = self::row((int)self::db()->getLastInsertID());
		EventLog::sys('template.create', sprintf('Template "%s" created as a copy of "%s"', $name, (string)$row['name']), self::logData($new) + ['copy_of' => (int)$row['template_id']]);
		return self::toApi($user, $new, true);
	}

	/** @return array<string, mixed> */
	private static function logData(array $row): array
	{
		$g = ($row['group_id'] !== null) ? self::groupInfo((int)$row['group_id']) : null;
		return [
			'template_id' => (int)$row['template_id'], 'template' => (string)$row['name'],
			'table' => (string)\Datamodel::getTableName((int)$row['table_num']),
			'types' => (array)(json_decode((string)$row['type_codes'], true) ?: []),
			'scope' => (string)$row['scope'], 'group' => $g['code'] ?? null, 'revision' => (int)$row['revision'],
		];
	}
}
