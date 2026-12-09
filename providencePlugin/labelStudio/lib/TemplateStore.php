<?php
/* ----------------------------------------------------------------------
 * labelstudio, plugin CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Modèles d'étiquettes (labelstudio_templates) : visibilité et droits
 * (CONTRAT.md § e.9, D1 à D3), révision, suppression logique, journal.
 */
final class TemplateStore
{
	public const LIST_DEFAULT = 200;
	public const LIST_MAX = 500;
	public const PREVIEW_MAX = 60000;

	private static function db(): \Db
	{
		return Schema::db();
	}

	/** @return array<string, mixed>|null ligne brute, suppression comprise */
	public static function row(int $id): ?array
	{
		$res = self::db()->query('SELECT * FROM labelstudio_templates WHERE template_id = ?', [$id]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	// ------------------------------------------------------------------ droits (§ e.9)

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

	/** Droit de modifier et de supprimer un modèle, selon sa portée actuelle. */
	public static function isEditable(\ca_users $user, array $row): bool
	{
		if ((int)$row['deleted']) {
			return false;
		}
		return self::canWriteScope($user, (string)$row['scope'], $row['group_id'] !== null ? (int)$row['group_id'] : null, (int)$row['user_id']);
	}

	/** Droit d'écrire dans une portée (création ou modification). */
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

	// ------------------------------------------------------------------ lecture

	/**
	 * Modèles visibles, filtrés et paginés.
	 * @param array<string, mixed> $f table, types (liste de codes), scope, q, withJson, offset, limit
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
		// visibilité, en SQL (§ e.9)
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

	/** Modèle visible, sinon NOT_FOUND (même réponse qu'un modèle inexistant). @return array<string, mixed> */
	public static function getVisible(\ca_users $user, int $id): array
	{
		$row = self::row($id);
		if (!$row || !self::isVisible($user, $row) || !FieldCatalog::isActiveTable((string)\Datamodel::getTableName((int)$row['table_num']))) {
			throw new ApiException('NOT_FOUND', 'Modèle introuvable.');
		}
		return $row;
	}

	/** Définitions des champs d'un modèle enregistré (clé -> FieldDef). @return array<string, array<string, mixed>> */
	public static function fieldsOf(array $row): array
	{
		$tpl = json_decode((string)$row['json'], true);
		return (is_array($tpl) && is_array($tpl['fields'] ?? null)) ? $tpl['fields'] : [];
	}

	/** TemplateRecord d'openapi.yaml. @return array<string, mixed> */
	public static function toApi(\ca_users $user, array $row, bool $withJson): array
	{
		$group = null;
		if ($row['scope'] === 'group' && $row['group_id'] !== null) {
			$g = self::groupInfo((int)$row['group_id']);
			$group = $g
				? ['id' => (int)$row['group_id'], 'code' => $g['code'], 'name' => $g['name'], 'member' => in_array((int)$row['group_id'], Access::groupIds($user), true)]
				: ['id' => (int)$row['group_id'], 'code' => '', 'name' => 'groupe supprimé', 'member' => false];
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
			'preview' => isset($row['preview']) && $row['preview'] !== '' ? (string)$row['preview'] : null,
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
			$cache[$userId] = ($res && $res->nextRow()) ? (string)$res->get('user_name') : 'utilisateur supprimé';
		}
		return $cache[$userId];
	}

	/** Groups d'openapi.yaml : groupes de l'utilisateur, tous pour l'administrateur. @return list<array<string, mixed>> */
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

	// ------------------------------------------------------------------ écriture

	/**
	 * TemplateSave. $template est la forme objet du JSON reçu.
	 * @param array<string, mixed> $body corps décodé en tableau (id, revision, scope, groupId, preview)
	 * @return array<string, mixed> TemplateRecord
	 */
	public static function save(\ca_users $user, array $body, mixed $template): array
	{
		$uid = (int)$user->getPrimaryKey();
		$extra = array_diff(array_keys($body), ['id', 'revision', 'scope', 'groupId', 'template', 'preview']);
		if ($extra) {
			throw new ApiException('BAD_REQUEST', 'Propriétés inconnues : ' . implode(', ', $extra) . '.');
		}
		$scope = $body['scope'] ?? null;
		if (!in_array($scope, ['user', 'group', 'global'], true)) {
			throw new ApiException('BAD_REQUEST', 'Portée (scope) attendue : user, group ou global.');
		}
		$groupId = null;
		if ($scope === 'group') {
			if (!isset($body['groupId']) || !is_int($body['groupId'])) {
				throw new ApiException('BAD_REQUEST', 'groupId obligatoire pour la portée group.');
			}
			$groupId = $body['groupId'];
			if (!self::groupInfo($groupId)) {
				throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/groupId', 'message' => 'Groupe inconnu.']]]);
			}
		}
		$preview = $body['preview'] ?? null;
		if ($preview !== null && (!is_string($preview) || strlen($preview) > self::PREVIEW_MAX || !preg_match('#^data:image/(png|jpeg);base64,#', $preview))) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/preview', 'message' => 'Vignette PNG ou JPEG en data:, 60 000 caractères au plus.']]]);
		}
		$id = isset($body['id']) && $body['id'] !== null ? $body['id'] : null;
		if ($id !== null && !is_int($id)) {
			throw new ApiException('BAD_REQUEST', 'id entier attendu.');
		}
		$old = null;
		if ($id !== null) {
			$old = self::row($id);
			if (!$old || !self::isVisible($user, $old)) {
				throw new ApiException('NOT_FOUND', 'Modèle introuvable.');
			}
			if (!self::isEditable($user, $old)) {
				throw new ApiException('FORBIDDEN', 'Vous ne pouvez pas modifier ce modèle.', ['requiredRight' => $old['scope'] === 'user' ? 'editTemplates' : 'manageShared']);
			}
			if (!isset($body['revision']) || !is_int($body['revision'])) {
				throw new ApiException('BAD_REQUEST', 'revision obligatoire en mise à jour.');
			}
			if ($body['revision'] !== (int)$old['revision']) {
				throw new ApiException('CONFLICT', 'Le modèle a été modifié entre-temps.', ['revision' => (int)$old['revision']]);
			}
		}
		$ownerId = $old ? (int)$old['user_id'] : $uid;
		if (!self::canWriteScope($user, $scope, $groupId, $scope === 'user' ? $ownerId : null)) {
			throw new ApiException('FORBIDDEN', $scope === 'user' ? 'Vous n\'avez pas le droit de créer ou modifier des modèles.' : 'Vous n\'avez pas le droit de publier dans cette portée.', ['requiredRight' => $scope === 'user' ? 'editTemplates' : 'manageShared']);
		}
		// modèle
		if (!$template instanceof \stdClass) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/template', 'message' => 'Objet JSON attendu.']]]);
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
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/template/table', 'message' => 'Table non activée pour labelstudio.']]]);
		}
		if ($old && (int)$old['table_num'] !== (int)\Datamodel::getTableNum($table)) {
			// changement de table permis, mais les anciennes définitions ne valent plus
			$old['json'] = '{}';
		}
		// gabarits libres limités à la table du modèle (Q-L2-1), pour tous, droit configure compris
		$cross = [];
		foreach ((array)$template->fields as $key => $def) {
			$d = json_decode((string)json_encode($def), true);
			if (is_array($d) && ($msg = FieldCatalog::freeTemplateRefusal($table, $d, (string)$key)) !== null) {
				$cross[] = ['path' => '/template/fields/' . $key, 'message' => $msg];
			}
		}
		if ($cross) {
			throw new ApiException('VALIDATION_FAILED', 'Gabarit libre refusé : lecture d\'une autre table que celle du modèle.', ['errors' => $cross]);
		}
		// gabarits autorisés (§ e.6) : catalogue, version précédente du même modèle, ou droit configure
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
				$bad[] = ['path' => '/template/fields/' . $key, 'message' => 'Définition absente du catalogue des champs (réservée au droit configurer).'];
			}
			if ($bad) {
				throw new ApiException('VALIDATION_FAILED', null, ['errors' => $bad]);
			}
		}
		// recopie des colonnes, réécriture de scope et group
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
			EventLog::sys('template.create', sprintf('Modèle « %s » créé (%s, portée %s)', $name, $table, $scope), self::logData($row));
			return self::toApi($user, $row, true);
		}
		$res = $db->query(
			'UPDATE labelstudio_templates SET table_num = ?, type_codes = ?, name = ?, description = ?, scope = ?, group_id = ?, json = ?, json_version = 2,
			 preview = ?, revision = revision + 1, updated_on = ?, updated_by = ? WHERE template_id = ? AND revision = ? AND deleted = 0',
			[$tableNum, $types, $name, $desc, $scope, $groupId, $json, $preview, $now, $uid, (int)$old['template_id'], (int)$old['revision']]
		);
		$row = self::row((int)$old['template_id']);
		if (!$row || (int)$row['revision'] !== (int)$old['revision'] + 1) {
			throw new ApiException('CONFLICT', 'Le modèle a été modifié entre-temps.', ['revision' => $row ? (int)$row['revision'] : null]);
		}
		EventLog::sys('template.update', sprintf('Modèle « %s » modifié (révision %d)', $name, (int)$row['revision']), self::logData($row));
		if ($old['scope'] !== $scope || (int)$old['group_id'] !== (int)$groupId) {
			EventLog::sys('template.share', sprintf('Portée du modèle « %s » : %s -> %s', $name, $old['scope'], $scope), [
				'template_id' => (int)$row['template_id'], 'from_scope' => (string)$old['scope'], 'to_scope' => $scope,
				'group' => $template->group,
			]);
		}
		return self::toApi($user, $row, true);
	}

	/** TemplateDelete : suppression logique. */
	public static function delete(\ca_users $user, array $body): int
	{
		$id = $body['id'] ?? null;
		$rev = $body['revision'] ?? null;
		if (!is_int($id) || !is_int($rev) || array_diff(array_keys($body), ['id', 'revision'])) {
			throw new ApiException('BAD_REQUEST', 'id et revision (entiers) attendus.');
		}
		$row = self::row($id);
		if (!$row || !self::isVisible($user, $row)) {
			throw new ApiException('NOT_FOUND', 'Modèle introuvable.');
		}
		if (!self::isEditable($user, $row)) {
			throw new ApiException('FORBIDDEN', 'Vous ne pouvez pas supprimer ce modèle.', ['requiredRight' => $row['scope'] === 'user' ? 'editTemplates' : 'manageShared']);
		}
		if ($rev !== (int)$row['revision']) {
			throw new ApiException('CONFLICT', 'Le modèle a été modifié entre-temps.', ['revision' => (int)$row['revision']]);
		}
		self::db()->query('UPDATE labelstudio_templates SET deleted = 1, deleted_on = ?, deleted_by = ? WHERE template_id = ? AND revision = ?', [time(), (int)$user->getPrimaryKey(), $id, $rev]);
		EventLog::sys('template.delete', sprintf('Modèle « %s » supprimé', (string)$row['name']), self::logData($row));
		return $id;
	}

	/** TemplateDuplicate : copie personnelle d'un modèle visible. @return array<string, mixed> */
	public static function duplicate(\ca_users $user, array $body): array
	{
		$id = $body['id'] ?? null;
		if (!is_int($id) || array_diff(array_keys($body), ['id', 'name']) || (isset($body['name']) && (!is_string($body['name']) || mb_strlen($body['name']) > 255 || trim($body['name']) === ''))) {
			throw new ApiException('BAD_REQUEST', 'id (entier) et name facultatif attendus.');
		}
		if (!Access::can($user, 'editTemplates') && !Access::can($user, 'manageShared')) {
			throw new ApiException('FORBIDDEN', null, ['requiredRight' => 'editTemplates']);
		}
		$row = self::getVisible($user, $id);
		$tpl = json_decode((string)$row['json']);
		if (!$tpl instanceof \stdClass) {
			throw new ApiException('INTERNAL_ERROR', 'Modèle enregistré illisible.');
		}
		$name = isset($body['name']) ? trim((string)$body['name']) : mb_substr('Copie de ' . (string)$row['name'], 0, 255);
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
		EventLog::sys('template.create', sprintf('Modèle « %s » créé par copie de « %s »', $name, (string)$row['name']), self::logData($new) + ['copy_of' => (int)$row['template_id']]);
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
