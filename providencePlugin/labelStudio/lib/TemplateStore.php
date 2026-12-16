<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Label templates: visibility, rights, revisions and soft deletion. */
final class TemplateStore
{
	public const LIST_DEFAULT = 200;
	public const LIST_MAX = 500;

	private static function db(): \Db
	{
		return Schema::db();
	}

	/** Deleted ones included. @return array<string, mixed>|null */
	public static function row(int $id): ?array
	{
		$res = self::db()->query('SELECT * FROM labelstudio_templates WHERE template_id = ?', [$id]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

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

	public static function isEditable(\ca_users $user, array $row): bool
	{
		if ((int)$row['deleted']) {
			return false;
		}
		return self::canWriteScope($user, (string)$row['scope'], $row['group_id'] !== null ? (int)$row['group_id'] : null, (int)$row['user_id']);
	}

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

	/**
	 * @param string $table '' for all active tables
	 * @return array{0: list<array<string, mixed>>, 1: int}
	 */
	public static function listVisible(\ca_users $user, string $table, int $offset, int $limit): array
	{
		$where = ['deleted = 0'];
		$params = [];
		if ($table !== '') {
			$where[] = 'table_num = ?';
			$params[] = (int)\Datamodel::getTableNum($table);
		} else {
			$nums = array_map(static fn (string $t): int => (int)\Datamodel::getTableNum($t), FieldCatalog::activeTables());
			$where[] = $nums ? 'table_num IN (' . implode(',', $nums) . ')' : '1 = 0';
		}
		// Same rules as isVisible(), in SQL.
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
		$res = self::db()->query(
			'SELECT template_id, table_num, name, scope, user_id, group_id, revision, json FROM labelstudio_templates WHERE ' . implode(' AND ', $where)
			. " ORDER BY FIELD(scope, 'global', 'group', 'user'), name, template_id",
			$params
		);
		$rows = [];
		while ($res && $res->nextRow()) {
			$rows[] = $res->getRow();
		}
		$out = array_map([self::class, 'toApi'], array_slice($rows, $offset, $limit));
		return [$out, count($rows)];
	}

	/** Hidden and missing templates give the same NOT_FOUND. @return array<string, mixed> */
	public static function getVisible(\ca_users $user, int $id): array
	{
		$row = self::row($id);
		if (!$row || !self::isVisible($user, $row) || !FieldCatalog::isActiveTable((string)\Datamodel::getTableName((int)$row['table_num']))) {
			throw new ApiException('NOT_FOUND', I18n::t('template.error.not_found'));
		}
		return $row;
	}

	/** @return array<string, array<string, mixed>> key -> definition */
	public static function fieldsOf(array $row): array
	{
		$tpl = json_decode((string)$row['json'], true);
		return (is_array($tpl) && is_array($tpl['fields'] ?? null)) ? $tpl['fields'] : [];
	}

	/** @return array<string, mixed> */
	private static function toApi(array $row): array
	{
		$group = null;
		if ($row['scope'] === 'group' && $row['group_id'] !== null) {
			$id = (int)$row['group_id'];
			$group = ['id' => $id, 'name' => self::groupInfo($id)['name'] ?? I18n::t('template.deleted_group')];
		}
		return [
			'id' => (int)$row['template_id'],
			'name' => (string)$row['name'],
			'table' => (string)\Datamodel::getTableName((int)$row['table_num']),
			'scope' => (string)$row['scope'],
			'group' => $group,
			'revision' => (int)$row['revision'],
			'template' => json_decode((string)$row['json']),
		];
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

	/**
	 * @param array<string, mixed> $body
	 * @param mixed $template object form of the JSON received
	 * @return array<string, mixed>
	 */
	public static function save(\ca_users $user, array $body, mixed $template): array
	{
		$uid = (int)$user->getPrimaryKey();
		$extra = array_diff(array_keys($body), ['id', 'revision', 'scope', 'groupId', 'template']);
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
		$id = $body['id'] ?? null;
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
			// The old field definitions do not hold for another table.
			$old['json'] = '{}';
		}
		// Applies to everyone, configure right included.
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
		// Without the configure right, only definitions of the catalogue or of the previous version.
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
				'INSERT INTO labelstudio_templates (table_num, type_codes, name, description, scope, user_id, group_id, json, json_version, revision, created_on, created_by, updated_on, updated_by, deleted)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, 2, 1, ?, ?, ?, ?, 0)',
				[$tableNum, $types, $name, $desc, $scope, $uid, $groupId, $json, $now, $uid, $now, $uid]
			);
			$newId = (int)$db->getLastInsertID();
			$row = self::row($newId);
			EventLog::sys('template.create', sprintf('Template "%s" created (%s, scope %s)', $name, $table, $scope), self::logData($row));
			return self::toApi($row);
		}
		$db->query(
			'UPDATE labelstudio_templates SET table_num = ?, type_codes = ?, name = ?, description = ?, scope = ?, group_id = ?, json = ?, json_version = 2,
			 revision = revision + 1, updated_on = ?, updated_by = ? WHERE template_id = ? AND revision = ? AND deleted = 0',
			[$tableNum, $types, $name, $desc, $scope, $groupId, $json, $now, $uid, (int)$old['template_id'], (int)$old['revision']]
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
		return self::toApi($row);
	}

	public static function delete(\ca_users $user, array $body): void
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
	}

	/** Creates a personal copy. @return array<string, mixed> */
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
			'INSERT INTO labelstudio_templates (table_num, type_codes, name, description, scope, user_id, group_id, json, json_version, revision, created_on, created_by, updated_on, updated_by, deleted)
			 VALUES (?, ?, ?, ?, ?, ?, NULL, ?, 2, 1, ?, ?, ?, ?, 0)',
			[(int)$row['table_num'], (string)$row['type_codes'], $name, $row['description'], 'user', $uid, $json, $now, $uid, $now, $uid]
		);
		$new = self::row((int)self::db()->getLastInsertID());
		EventLog::sys('template.create', sprintf('Template "%s" created as a copy of "%s"', $name, (string)$row['name']), self::logData($new) + ['copy_of' => (int)$row['template_id']]);
		return self::toApi($new);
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
