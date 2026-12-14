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
 * Field catalogue per table and per type (CONTRAT.md § e.6).
 *
 * Default catalogue, without any configuration (E5):
 *  1. intrinsics: identifier, preferred label (display name for entities), type;
 *  2. metadata elements that apply to the table and to the type; for a
 *     container, the whole container and each of its sub-elements;
 *  3. related records, one level deep (tables of § g.1): label and identifier;
 *  4. parent, if the table is hierarchical;
 *  5. objects: related storage location with its hierarchy (t_emplacement).
 *
 * Then the configuration (labelstudio_fields): "all types" settings
 * (empty type_code), then the settings of the type; disabling, label, group,
 * rank, added fields.
 */
final class FieldCatalog
{
	/** Data types without a printable text value (files, media, floor plans). */
	private const SKIPPED_DATATYPES = [7, 15, 16, 17, 18, 19, 21, 31, 34];

	/** "Authority" data types: the value points to a record of another table. */
	public const AUTHORITY_DATATYPES = [
		22 => 'ca_entities', 23 => 'ca_places', 24 => 'ca_occurrences', 25 => 'ca_collections',
		26 => 'ca_storage_locations', 27 => 'ca_loans', 28 => 'ca_movements', 29 => 'ca_objects', 30 => 'ca_object_lots',
	];

	public const MAX_FIELDS_SAVE = 500;

	/** @var array<string, mixed> */
	private static array $cache = [];

	public static function reset(): void
	{
		self::$cache = [];
	}

	// ------------------------------------------------------------------ tables and types

	/** Active tables: supported, not disabled by Providence, present in the tables setting. @return list<string> */
	public static function activeTables(): array
	{
		$config = \Configuration::load();
		$setting = (array)Settings::get('tables');
		$out = [];
		foreach (Plugin::TABLES as $table) {
			if ((bool)$config->get($table . '_disable')) {
				continue;
			}
			if (!in_array($table, $setting, true)) {
				continue;
			}
			if (!\Datamodel::tableExists($table)) {
				continue;
			}
			$out[] = $table;
		}
		return $out;
	}

	public static function isActiveTable(string $table): bool
	{
		return in_array($table, self::activeTables(), true);
	}

	/** Supported tables (§ g.1) that exist in Providence, active or not. */
	public static function isKnownTable(string $table): bool
	{
		return in_array($table, Plugin::TABLES, true) && \Datamodel::tableExists($table);
	}

	/**
	 * Types of the table (items of the type list, except the root).
	 * @return list<array{item_id: int, idno: string, parent_id: int|null, name: string, rank: int}>
	 */
	public static function typeRows(string $table): array
	{
		$key = 'types/' . $table;
		if (isset(self::$cache[$key])) {
			return self::$cache[$key];
		}
		$t = \Datamodel::getInstanceByTableName($table, true);
		$listCode = ($t && method_exists($t, 'getTypeListCode')) ? $t->getTypeListCode() : null;
		$rows = [];
		if ($listCode) {
			$db = Schema::db();
			$res = $db->query(
				'SELECT li.item_id, li.idno, li.parent_id, li.`rank`, li.is_enabled
				 FROM ca_list_items li INNER JOIN ca_lists l ON l.list_id = li.list_id
				 WHERE l.list_code = ? AND li.parent_id IS NOT NULL AND li.deleted = 0
				 ORDER BY li.`rank`, li.item_id',
				[$listCode]
			);
			while ($res && $res->nextRow()) {
				$rows[] = [
					'item_id' => (int)$res->get('item_id'), 'idno' => (string)$res->get('idno'),
					'parent_id' => $res->get('parent_id') !== null ? (int)$res->get('parent_id') : null,
					'name' => '', 'rank' => (int)$res->get('rank'),
				];
			}
			if ($rows) {
				$names = self::listItemNames(array_column($rows, 'item_id'));
				foreach ($rows as $i => $r) {
					$rows[$i]['name'] = $names[$r['item_id']] ?? $r['idno'];
				}
			}
		}
		return self::$cache[$key] = $rows;
	}

	/** @param list<int> $itemIds @return array<int, string> label of the list item in the interface language */
	private static function listItemNames(array $itemIds): array
	{
		if (!$itemIds) {
			return [];
		}
		$localeId = self::uiLocaleId();
		$db = Schema::db();
		$res = $db->query(
			'SELECT item_id, locale_id, name_singular, is_preferred FROM ca_list_item_labels WHERE item_id IN ('
			. implode(',', array_map('intval', $itemIds)) . ')'
		);
		$best = [];
		while ($res && $res->nextRow()) {
			$id = (int)$res->get('item_id');
			$score = ((int)$res->get('is_preferred') ? 2 : 0) + (((int)$res->get('locale_id') === $localeId) ? 4 : 0);
			if (!isset($best[$id]) || $score > $best[$id][0]) {
				$best[$id] = [$score, (string)$res->get('name_singular')];
			}
		}
		return array_map(static fn (array $b): string => $b[1], $best);
	}

	private static function uiLocaleId(): int
	{
		global $g_ui_locale_id;
		if (!empty($g_ui_locale_id)) {
			return (int)$g_ui_locale_id;
		}
		if (class_exists('\ca_locales') && defined('__CA_DEFAULT_LOCALE__')) {
			return (int)\ca_locales::codeToID(__CA_DEFAULT_LOCALE__);
		}
		return 0;
	}

	/** @return array<int, string> item_id -> code */
	public static function typeCodeMap(string $table): array
	{
		$out = [];
		foreach (self::typeRows($table) as $r) {
			$out[$r['item_id']] = $r['idno'];
		}
		return $out;
	}

	public static function typeIdForCode(string $table, ?string $code): ?int
	{
		if ($code === null || $code === '') {
			return null;
		}
		foreach (self::typeRows($table) as $r) {
			if ($r['idno'] === $code) {
				return $r['item_id'];
			}
		}
		return null;
	}

	/** @param list<int> $ids @return array<int, int|null> id -> type_id */
	public static function typeIdsOf(string $table, array $ids): array
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		$out = [];
		if (!$ids || !$t) {
			return $out;
		}
		$pk = $t->primaryKey();
		$hasType = $t->hasField('type_id');
		foreach (array_chunk(array_map('intval', $ids), 1000) as $chunk) {
			$res = Schema::db()->query('SELECT ' . $pk . ' AS id' . ($hasType ? ', type_id' : ', NULL AS type_id') . ' FROM ' . $table . ' WHERE ' . $pk . ' IN (' . implode(',', $chunk) . ')');
			while ($res && $res->nextRow()) {
				$out[(int)$res->get('id')] = $res->get('type_id') !== null ? (int)$res->get('type_id') : null;
			}
		}
		return $out;
	}

	/**
	 * TableInfo of openapi.yaml for the active tables, with the readable types only.
	 * @return list<array<string, mixed>>
	 */
	public static function tablesFor(\ca_users $user): array
	{
		$out = [];
		foreach (self::activeTables() as $table) {
			$t = \Datamodel::getInstanceByTableName($table, true);
			$readable = Access::readableTypeIds($user, $table);
			$codes = self::typeCodeMap($table);
			$types = [];
			foreach (self::typeRows($table) as $r) {
				if ($readable !== null && !in_array($r['item_id'], $readable, true)) {
					continue;
				}
				$types[] = [
					'id' => $r['item_id'], 'code' => $r['idno'], 'name' => $r['name'],
					'parentCode' => ($r['parent_id'] !== null && isset($codes[$r['parent_id']])) ? $codes[$r['parent_id']] : null,
				];
			}
			$out[] = [
				'table' => $table,
				'tableNum' => (int)\Datamodel::getTableNum($table),
				'name' => (string)$t->getProperty('NAME_PLURAL'),
				'types' => $types,
			];
		}
		return $out;
	}

	// ------------------------------------------------------------------ default catalogue

	/** Identifier field of the table (idno, idno_stub for lots). */
	public static function idnoField(string $table): ?string
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		$f = $t ? $t->getProperty('ID_NUMBERING_ID_FIELD') : null;
		return $f ? (string)$f : null;
	}

	/** Path of the printable preferred label (display name for entities). */
	public static function labelBundle(string $table): string
	{
		return $table === 'ca_entities' ? 'ca_entities.preferred_labels.displayname' : $table . '.preferred_labels';
	}

	public static function isHierarchical(string $table): bool
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		return $t && $t->getProperty('HIERARCHY_PARENT_ID_FLD') && $t->getProperty('HIERARCHY_TYPE');
	}

	/** Display templates of related records (§ e.6, 3). */
	public static function relatedTemplate(string $related, string $what): string
	{
		$path = $what === 'idno' ? $related . '.' . (self::idnoField($related) ?? 'idno') : $related . '.preferred_labels';
		return '<unit relativeTo="' . $related . '" delimiter="; ">^' . $path . '</unit>';
	}

	public const EMPLACEMENT_TEMPLATE = '<unit relativeTo="ca_storage_locations">^ca_storage_locations.hierarchy.preferred_labels.name%delimiter=_›_</unit>';

	/** Supported tables directly related to $table (foreign key or relationship table). @return list<string> */
	public static function relatedTables(string $table): array
	{
		$out = [];
		$config = \Configuration::load();
		foreach (Plugin::TABLES as $r) {
			if ($r === $table || !\Datamodel::tableExists($r) || (bool)$config->get($r . '_disable')) {
				continue;
			}
			$path = \Datamodel::getPath($table, $r);
			if (is_array($path) && (count($path) === 2 || count($path) === 3)) {
				$out[] = $r;
			}
		}
		return $out;
	}

	/**
	 * Root metadata elements that apply (null type: all types).
	 * @return list<array<string, mixed>>
	 */
	private static function rootElements(string $table, ?int $typeId): array
	{
		$list = \ca_metadata_elements::getElementsAsList(true, $table, $typeId, true, false, true);
		return is_array($list) ? array_values($list) : [];
	}

	/** @return list<array{element_id: int, element_code: string, datatype: int, label: string}> */
	private static function subElements(int $rootId): array
	{
		$key = 'sub/' . $rootId;
		if (isset(self::$cache[$key])) {
			return self::$cache[$key];
		}
		$res = Schema::db()->query(
			'SELECT element_id, element_code, datatype FROM ca_metadata_elements
			 WHERE hier_element_id = ? AND element_id <> ? AND deleted = 0 ORDER BY hier_left, `rank`',
			[$rootId, $rootId]
		);
		$rows = [];
		while ($res && $res->nextRow()) {
			$code = (string)$res->get('element_code');
			$rows[] = [
				'element_id' => (int)$res->get('element_id'), 'element_code' => $code,
				'datatype' => (int)$res->get('datatype'),
				'label' => str_replace("\\'", "'", (string)(\ca_metadata_elements::getElementLabel($code) ?: $code)),
			];
		}
		return self::$cache[$key] = $rows;
	}

	/** Information about a metadata element by code (null if unknown). @return array{element_id: int, datatype: int, root_code: string}|null */
	public static function elementInfo(string $code): ?array
	{
		$key = 'el/' . $code;
		if (array_key_exists($key, self::$cache)) {
			return self::$cache[$key];
		}
		$res = Schema::db()->query(
			'SELECT e.element_id, e.datatype, r.element_code AS root_code FROM ca_metadata_elements e
			 LEFT JOIN ca_metadata_elements r ON r.element_id = e.hier_element_id
			 WHERE e.element_code = ? AND e.deleted = 0 LIMIT 1',
			[$code]
		);
		$info = null;
		if ($res && $res->nextRow()) {
			$info = ['element_id' => (int)$res->get('element_id'), 'datatype' => (int)$res->get('datatype'), 'root_code' => (string)($res->get('root_code') ?: $code)];
		}
		return self::$cache[$key] = $info;
	}

	/**
	 * Default catalogue of a table for a type (null: all types).
	 * @return list<array<string, mixed>> CatalogField without enabled or source
	 */
	public static function defaults(string $table, ?int $typeId): array
	{
		$key = 'def/' . $table . '/' . ($typeId ?? '*');
		if (isset(self::$cache[$key])) {
			return self::$cache[$key];
		}
		$t = \Datamodel::getInstanceByTableName($table, true);
		$gRecord = I18n::t('catalog.group.record');
		$fields = [];
		$add = static function (array $f) use (&$fields): void {
			if (!isset($fields[$f['key']])) {
				$f['label'] = self::plainText((string)$f['label'], (string)$f['key']);
				$f['group'] = self::plainText((string)$f['group'], I18n::t('catalog.group.record'));
				$f['rank'] = count($fields);
				$fields[$f['key']] = $f;
			}
		};
		// 1. intrinsics
		if ($idno = self::idnoField($table)) {
			$add(['key' => $table . '.' . $idno, 'label' => I18n::t('catalog.label.idno'), 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $table . '.' . $idno]);
		}
		$lb = self::labelBundle($table);
		$add(['key' => $lb, 'label' => $table === 'ca_entities' ? I18n::t('catalog.label.name') : I18n::t('catalog.label.title'), 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $lb]);
		if ($t->hasField('type_id')) {
			$add(['key' => $table . '.type_id', 'label' => I18n::t('catalog.label.type'), 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $table . '.type_id']);
		}
		// 2. metadata
		foreach (self::rootElements($table, $typeId) as $el) {
			$dt = (int)$el['datatype'];
			$code = (string)$el['element_code'];
			if (in_array($dt, self::SKIPPED_DATATYPES, true) || !preg_match('/^[A-Za-z0-9_]+$/', $code)) {
				continue;
			}
			$label = str_replace("\\'", "'", (string)($el['display_label'] ?? $code));
			if ($dt === 0) {
				$subs = array_values(array_filter(self::subElements((int)$el['element_id']), static fn (array $s): bool => $s['datatype'] !== 0));
				$hasAuthority = false;
				$printable = [];
				foreach ($subs as $s) {
					if (in_array($s['datatype'], self::SKIPPED_DATATYPES, true)) {
						continue;
					}
					if (isset(self::AUTHORITY_DATATYPES[$s['datatype']])) {
						$hasAuthority = true;
					}
					$printable[] = $s;
				}
				if (!$printable) {
					continue;
				}
				// whole container: not if it holds an authority (related record that is not access-checked)
				if (!$hasAuthority) {
					$add(['key' => $table . '.' . $code, 'label' => $label, 'group' => $label, 'kind' => 'bundle', 'bundle' => $table . '.' . $code]);
				}
				foreach ($printable as $s) {
					if (!preg_match('/^[A-Za-z0-9_]+$/', $s['element_code'])) {
						continue;
					}
					$k = $table . '.' . $code . '.' . $s['element_code'];
					$add(['key' => $k, 'label' => $s['label'], 'group' => $label, 'kind' => 'bundle', 'bundle' => $k]);
				}
				continue;
			}
			$add(['key' => $table . '.' . $code, 'label' => $label, 'group' => I18n::t('catalog.group.metadata'), 'kind' => 'bundle', 'bundle' => $table . '.' . $code]);
		}
		// 3. related records
		foreach (self::relatedTables($table) as $r) {
			$rt = \Datamodel::getInstanceByTableName($r, true);
			$group = I18n::t('catalog.group.related', ['table' => (string)$rt->getProperty('NAME_PLURAL')]);
			$add(['key' => 't_' . $r . '_preferred_labels', 'label' => I18n::t('catalog.label.related_title', ['name' => ucfirst((string)$rt->getProperty('NAME_SINGULAR'))]), 'group' => $group, 'kind' => 'template', 'template' => self::relatedTemplate($r, 'labels')]);
			if (self::idnoField($r)) {
				$add(['key' => 't_' . $r . '_idno', 'label' => I18n::t('catalog.label.related_idno', ['name' => ucfirst((string)$rt->getProperty('NAME_SINGULAR'))]), 'group' => $group, 'kind' => 'template', 'template' => self::relatedTemplate($r, 'idno')]);
			}
		}
		// 4. hierarchy
		if (self::isHierarchical($table)) {
			$add(['key' => 't_parent_preferred_labels', 'label' => I18n::t('catalog.label.parent_title'), 'group' => I18n::t('catalog.group.hierarchy'), 'kind' => 'template', 'template' => '^' . $table . '.parent.preferred_labels']);
			if ($idno) {
				$add(['key' => 't_parent_idno', 'label' => I18n::t('catalog.label.parent_idno'), 'group' => I18n::t('catalog.group.hierarchy'), 'kind' => 'template', 'template' => '^' . $table . '.parent.' . $idno]);
			}
		}
		// 5. storage location of objects
		if ($table === 'ca_objects' && in_array('ca_storage_locations', self::relatedTables($table), true)) {
			$add(['key' => 't_emplacement', 'label' => I18n::t('catalog.label.location_path'), 'group' => I18n::t('catalog.group.location'), 'kind' => 'template', 'template' => self::EMPLACEMENT_TEMPLATE]);
		}
		// 6. labelMaker configuration of the instance (Q-L2-2): fields taken over and marked 'lm'
		$lmRank = 0;
		$sigToKey = [];
		foreach ($fields as $k => $f) {
			$sigToKey[self::signature($f)] = $k;
		}
		foreach (LabelMakerDefaults::fieldsFor($table) as $lf) {
			$sig = $lf['kind'] === 'bundle' ? 'b:' . $lf['bundle'] : 't:' . $lf['template'];
			$k = $sigToKey[$sig] ?? null;
			if ($k === null) {
				if ($lf['kind'] === 'bundle') {
					$k = (string)$lf['bundle'];
					$parts = explode('.', $k);
					$known = count($parts) === 2 && ($t->hasField($parts[1]) || self::elementInfo($parts[1]) !== null);
					if (!$known || !preg_match('/^ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}$/', $k) || isset($fields[$k])) {
						continue; // element absent from this database: skipped
					}
					$add(['key' => $k, 'label' => $lf['label'] !== '' ? $lf['label'] : $parts[1], 'group' => 'labelMaker', 'kind' => 'bundle', 'bundle' => $k]);
				} else {
					$base = 't_lm_' . substr(trim((string)preg_replace('/[^a-z0-9_]+/', '_', strtolower((string)$lf['keyHint'])), '_'), 0, 60);
					$k = $base === 't_lm_' ? 't_lm_' . substr(sha1((string)$lf['template']), 0, 10) : $base;
					if (isset($fields[$k])) {
						$k = substr($k, 0, 70) . '_' . substr(sha1((string)$lf['template']), 0, 8);
					}
					$add(['key' => $k, 'label' => $lf['label'], 'group' => 'labelMaker', 'kind' => 'template', 'template' => (string)$lf['template']]);
				}
				$sigToKey[$sig] = $k;
			}
			if (!isset($fields[$k]['lm'])) {
				$fields[$k]['lm'] = $lmRank++;
				if ($lf['label'] !== '') {
					$fields[$k]['label'] = (string)$lf['label'];
				}
			}
		}
		return self::$cache[$key] = array_values($fields);
	}

	// ------------------------------------------------------------------ configuration

	/** @return list<array<string, mixed>> rows of labelstudio_fields for (table, type_code) */
	private static function configRows(string $table, string $typeCode): array
	{
		$res = Schema::db()->query(
			'SELECT * FROM labelstudio_fields WHERE table_num = ? AND type_code = ? ORDER BY field_rank, field_id',
			[(int)\Datamodel::getTableNum($table), $typeCode]
		);
		$rows = [];
		while ($res && $res->nextRow()) {
			$rows[] = $res->getRow();
		}
		return $rows;
	}

	/** @return list<array<string, mixed>> all the rows of the table (all types) */
	private static function allConfigRows(string $table): array
	{
		$key = 'cfgall/' . $table;
		if (isset(self::$cache[$key])) {
			return self::$cache[$key];
		}
		$res = Schema::db()->query('SELECT * FROM labelstudio_fields WHERE table_num = ?', [(int)\Datamodel::getTableNum($table)]);
		$rows = [];
		while ($res && $res->nextRow()) {
			$rows[] = $res->getRow();
		}
		return self::$cache[$key] = $rows;
	}

	/** FieldDef definition of a catalogue entry. @return array<string, mixed> */
	public static function definitionOf(array $f): array
	{
		$def = ['label' => (string)$f['label'], 'group' => (string)$f['group'], 'kind' => (string)$f['kind']];
		if ($f['kind'] === 'bundle') {
			$def['bundle'] = (string)$f['bundle'];
		} else {
			$def['template'] = (string)$f['template'];
		}
		if (!empty($f['options']) && is_array($f['options'])) {
			$def['options'] = $f['options'];
		}
		return $def;
	}

	/**
	 * Merge: default catalogue of the type, "all types" settings, then the
	 * settings of the type. Returns every entry (enabled or not).
	 * @return list<array<string, mixed>> CatalogField
	 */
	public static function merged(string $table, ?string $typeCode): array
	{
		$typeId = self::typeIdForCode($table, $typeCode);
		$fields = [];
		$defaults = self::defaults($table, $typeId);
		// Q-L2-2: with a labelMaker on the instance, only its fields are enabled by default, in its order
		$fromLabelMaker = (bool)array_filter($defaults, static fn (array $f): bool => isset($f['lm']));
		foreach ($defaults as $f) {
			$f['enabled'] = !$fromLabelMaker || isset($f['lm']);
			if ($fromLabelMaker) {
				$f['rank'] = isset($f['lm']) ? (int)$f['lm'] : 1000 + (int)$f['rank'];
			}
			unset($f['lm']);
			$f['source'] = 'default';
			$f['typeCode'] = null;
			$fields[$f['key']] = $f;
		}
		$layers = [''];
		if ($typeCode !== null && $typeCode !== '') {
			$layers[] = $typeCode;
		}
		foreach ($layers as $layer) {
			foreach (self::configRows($table, $layer) as $row) {
				$k = (string)$row['field_key'];
				if ((int)$row['is_custom']) {
					$def = json_decode((string)$row['definition'], true);
					if (!is_array($def) || !isset($def['kind'])) {
						continue;
					}
					$f = [
						'key' => $k, 'label' => (string)($row['label'] ?? $def['label'] ?? $k),
						'group' => (string)($row['group_label'] ?? $def['group'] ?? I18n::t('catalog.group.custom')),
						'kind' => (string)$def['kind'], 'source' => 'custom',
					];
					if ($def['kind'] === 'bundle') {
						$f['bundle'] = (string)($def['bundle'] ?? '');
					} else {
						$f['template'] = (string)($def['template'] ?? '');
					}
					if (!empty($def['options']) && is_array($def['options'])) {
						$f['options'] = $def['options'];
					}
					$fields[$k] = $f;
				} elseif (!isset($fields[$k])) {
					continue; // setting of a field that no longer exists for this type
				}
				$fields[$k]['enabled'] = (bool)(int)$row['enabled'];
				if ($row['label'] !== null && $row['label'] !== '') {
					$fields[$k]['label'] = (string)$row['label'];
				}
				if ($row['group_label'] !== null && $row['group_label'] !== '') {
					$fields[$k]['group'] = (string)$row['group_label'];
				}
				$fields[$k]['rank'] = (int)$row['field_rank'];
				$fields[$k]['typeCode'] = $layer === '' ? null : $layer;
			}
		}
		$list = array_values($fields);
		foreach ($list as $i => $f) {
			// labels stored in the configuration or taken from an added field
			$list[$i]['label'] = self::plainText((string)$f['label'], (string)$f['key']);
			$list[$i]['group'] = self::plainText((string)$f['group'], I18n::t('catalog.group.record'));
		}
		usort($list, static fn (array $a, array $b): int => [$a['rank'], $a['key']] <=> [$b['rank'], $b['key']]);
		return $list;
	}

	/**
	 * Plain-text label. In Providence, the labels of metadata elements sometimes
	 * carry HTML (colouring, asterisk of mandatory fields): tags removed,
	 * entities decoded, whitespace collapsed. $fallback is used if nothing
	 * is left.
	 */
	public static function plainText(string $text, string $fallback = ''): string
	{
		if (strpbrk($text, '<&') === false) {
			return $text !== '' ? $text : $fallback;
		}
		$plain = html_entity_decode(strip_tags((string)preg_replace('/<(br|\/p|\/div)\b[^>]*>/i', ' ', $text)), ENT_QUOTES | ENT_HTML5, 'UTF-8');
		$plain = trim((string)preg_replace('/\s+/u', ' ', $plain));
		return $plain !== '' ? $plain : $fallback;
	}

	/**
	 * Enabled fields of the configuration refused at render time because
	 * item-level access control is enabled (freeTemplateRefusal): they leave
	 * the palette of the editor, print empty and stop the saving of a template
	 * that uses them. Shown to the configure right on the installation screen,
	 * with the reason. Empty when access control is off or the catalogue
	 * cannot be read.
	 * @return list<array{table: string, key: string, label: string, reason: string}>
	 */
	public static function aclRefusedFields(): array
	{
		if (!Access::itemCheckingEnabled()) {
			return [];
		}
		$out = [];
		try {
			foreach (self::activeTables() as $table) {
				$codes = array_merge([null], array_map(static fn (array $r): string => (string)$r['idno'], self::typeRows($table)));
				foreach ($codes as $code) {
					foreach (self::merged($table, $code) as $f) {
						$id = $table . '/' . (string)$f['key'];
						if (empty($f['enabled']) || isset($out[$id])) {
							continue;
						}
						$reason = self::freeTemplateRefusal($table, self::definitionOf($f), (string)$f['key']);
						if ($reason !== null) {
							$out[$id] = ['table' => $table, 'key' => (string)$f['key'], 'label' => (string)($f['label'] ?? $f['key']), 'reason' => $reason];
						}
					}
				}
			}
		} catch (\Throwable $e) {
			return [];
		}
		return array_values($out);
	}

	/**
	 * Catalogue of the editor: enabled fields, minus those whose bundle the
	 * user cannot read (§ e.6).
	 * @return list<array<string, mixed>>
	 */
	public static function forEditor(\ca_users $user, string $table, ?string $typeCode): array
	{
		$out = [];
		foreach (self::merged($table, $typeCode) as $f) {
			if (!$f['enabled']) {
				continue;
			}
			if (!self::userMayReadField($user, $table, $f)) {
				continue;
			}
			// item-level access control enabled: fields refused at render time are not offered
			if (Access::itemCheckingEnabled() && self::freeTemplateRefusal($table, self::definitionOf($f), (string)$f['key']) !== null) {
				continue;
			}
			unset($f['typeCode']);
			$out[] = $f;
		}
		return $out;
	}

	/** Access-control bundle of a field (null: no bundle check). */
	public static function accessBundle(string $table, array $f): ?string
	{
		if (($f['kind'] ?? '') === 'bundle') {
			$parts = explode('.', (string)($f['bundle'] ?? ''));
			$second = $parts[1] ?? '';
			if ($second === '' || ($parts[0] ?? '') !== $table) {
				return null;
			}
			if (in_array($second, ['preferred_labels', 'nonpreferred_labels'], true)) {
				return $second;
			}
			if (self::elementInfo($second)) {
				return 'ca_attribute_' . $second;
			}
			return $second;
		}
		$key = (string)($f['key'] ?? '');
		if (preg_match('/^t_(ca_[a-z_]+)_(preferred_labels|idno)$/', $key, $m)) {
			return $m[1];
		}
		if ($key === 't_emplacement') {
			return 'ca_storage_locations';
		}
		return null;
	}

	public static function userMayReadField(\ca_users $user, string $table, array $f): bool
	{
		$bundle = self::accessBundle($table, $f);
		return $bundle === null || Access::bundleReadable($user, $table, $bundle);
	}

	/**
	 * True if the definition is identical (same string) to an entry of the
	 * catalogue of the table, all types together, configuration included.
	 */
	public static function isCatalogDefinition(string $table, array $def): bool
	{
		$sig = self::signature($def);
		if ($sig === null) {
			return false;
		}
		$key = 'sigs/' . $table;
		if (!isset(self::$cache[$key])) {
			$sigs = [];
			$typeIds = array_merge([null], array_column(self::typeRows($table), 'item_id'));
			foreach ($typeIds as $tid) {
				foreach (self::defaults($table, $tid) as $f) {
					$sigs[self::signature($f)] = true;
				}
			}
			foreach (self::allConfigRows($table) as $row) {
				if ((int)$row['is_custom']) {
					$d = json_decode((string)$row['definition'], true);
					if (is_array($d) && ($s = self::signature($d)) !== null) {
						$sigs[$s] = true;
					}
				}
			}
			self::$cache[$key] = $sigs;
		}
		return isset(self::$cache[$key][$sig]);
	}

	/** Definition identical to a field of the DEFAULT catalogue (without the fields added by the configuration). */
	public static function isDefaultDefinition(string $table, array $def): bool
	{
		$sig = self::signature($def);
		if ($sig === null) {
			return false;
		}
		$key = 'dsigs/' . $table;
		if (!isset(self::$cache[$key])) {
			$sigs = [];
			foreach (array_merge([null], array_column(self::typeRows($table), 'item_id')) as $tid) {
				foreach (self::defaults($table, $tid) as $f) {
					$sigs[self::signature($f)] = true;
				}
			}
			self::$cache[$key] = $sigs;
		}
		return isset(self::$cache[$key][$sig]);
	}

	/**
	 * Paths from a record to other records of the same table, as the parser
	 * of the core reads them (DisplayTemplateParser: <unit relativeTo="T.x">,
	 * ^T.x.… tags). None of them is filtered by item-level access control.
	 */
	public const SAME_TABLE_PATHS = ['related', 'parent', 'children', 'hierarchy', 'siblings', 'descendants', 'branch', 'next', 'previous'];

	/**
	 * True when a display template holds an HTML entity (&#94;, &#x5e;, &lt;,
	 * &amp;…). Such a template is refused (freeTemplateRefusal): the parser of
	 * the core decodes the content of a <unit> (ganon getInnerText,
	 * html_entity_decode) and evaluates the result as a template again, so an
	 * entity can hide a tag, a unit or a table name from the analysis. Write
	 * the characters themselves instead (é, &, <).
	 */
	public static function hasHtmlEntity(string $template): bool
	{
		return (bool)preg_match('/&[#A-Za-z0-9]+;/', $template);
	}

	/**
	 * Names of fields and tables a display template refers to, as the parser
	 * of the core may read them (security plan 2.9):
	 * - values of the relativeTo, code and sort attributes, whatever the case
	 *   of the attribute name, quoted with " or ' or not quoted at all (the
	 *   HTML parser of the core, ganon, accepts the three forms), every item
	 *   of a list (code="a b", "a,b", "a|b"; leading ^ removed);
	 * - every ^tag of the text, attributes included (rule, skipIfExpression,
	 *   skipWhen, <expression> content…), ^{tag} too.
	 * A name may be listed more than once. @return list<string>
	 */
	public static function templateReferences(string $template): array
	{
		$names = [];
		if (preg_match_all('/\b(?:relativeTo|code|sort)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>"\']+))/i', $template, $m, PREG_SET_ORDER)) {
			foreach ($m as $hit) {
				$value = ($hit[1] ?? '') !== '' ? $hit[1] : ((($hit[2] ?? '') !== '') ? $hit[2] : ($hit[3] ?? ''));
				foreach (preg_split('/[\s,;|]+/', $value) ?: [] as $code) {
					$code = ltrim($code, '^');
					if ($code !== '') {
						$names[] = $code;
					}
				}
			}
		}
		if (preg_match_all('/\^\{?([A-Za-z_][A-Za-z0-9_.]*)/', $template, $m)) {
			foreach ($m[1] as $n) {
				$names[] = $n;
			}
		}
		return $names;
	}

	/**
	 * Tables other than $table read by a display template: any part of a
	 * name (templateReferences) that is a Providence table, compared without
	 * case. @return list<string>
	 */
	public static function foreignTables(string $table, string $template): array
	{
		$found = [];
		$own = strtolower($table);
		foreach (self::templateReferences($template) as $name) {
			foreach (explode('.', $name) as $part) {
				$part = strtolower(trim($part));
				if ($part !== '' && $part !== $own && preg_match('/^[a-z_][a-z0-9_]*$/', $part) && \Datamodel::tableExists($part)) {
					$found[$part] = true;
				}
			}
		}
		return array_keys($found);
	}

	/**
	 * Other records of the same table read by a display template:
	 * <unit relativeTo="ca_objects.related">, ^ca_objects.parent.idno… (see
	 * SAME_TABLE_PATHS). Returns "table.path" items. @return list<string>
	 */
	public static function sameTablePaths(string $table, string $template): array
	{
		$found = [];
		$own = strtolower($table);
		foreach (self::templateReferences($template) as $name) {
			$parts = array_map(static fn (string $p): string => strtolower(trim($p)), explode('.', $name));
			if (($parts[0] ?? '') === $own && isset($parts[1]) && in_array($parts[1], self::SAME_TABLE_PATHS, true)) {
				$found[$own . '.' . $parts[1]] = true;
			}
		}
		return array_keys($found);
	}

	/**
	 * Default fields that RecordData evaluates while filtering related records by
	 * rights and ACL (describeRelated, locationPaths): they stay allowed when
	 * item-level access control is enabled.
	 */
	public static function isAclFilteredDefault(string $table, ?string $key, array $def): bool
	{
		if ($key === null || !preg_match('/^t_(?:ca_[a-z_]+_(?:preferred_labels|idno)|parent_(?:preferred_labels|idno)|emplacement)$/', $key)) {
			return false;
		}
		return self::defaultEntry($table, $key, $def) !== null;
	}

	/**
	 * Reading of other tables by a display template. Returns the refusal message, or null.
	 *
	 * - Custom display templates (Q-L2-1, decision of GM, 09/12): a template absent
	 *   from the default catalogue may only read the table of the label template,
	 *   unless the allowCrossTableTemplates setting is on.
	 * - Item-level access control enabled (decision of GM, 09/12, lot L7):
	 *   no display template reads another table, default catalogue and setting
	 *   included, because caProcessTemplateForIDs does not filter related records by
	 *   ACL. Only the filtered default fields remain (isAclFilteredDefault).
	 * @param array<string, mixed> $def
	 */
	public static function freeTemplateRefusal(string $table, array $def, ?string $key = null): ?string
	{
		if (($def['kind'] ?? '') !== 'template' || !is_string($def['template'] ?? null)) {
			return null;
		}
		if (self::hasHtmlEntity((string)$def['template'])) {
			// security plan 2.9: the core decodes the entities of a <unit> content and evaluates it again as a
			// template (&#94;ca_entities… becomes ^ca_entities…, at every level of encoding): never analysable here
			return I18n::t('catalog.refusal.entity');
		}
		$foreign = self::foreignTables($table, (string)$def['template']);
		if (Access::itemCheckingEnabled()) {
			// other records of the same table (related, parent, children…) are not filtered by ACL either (plan 2.9)
			$read = array_merge($foreign, self::sameTablePaths($table, (string)$def['template']));
			if (!$read || self::isAclFilteredDefault($table, $key, $def)) {
				return null;
			}
			return I18n::t('catalog.refusal.acl', ['prefix' => self::aclRefusalPrefix(), 'tables' => implode(', ', $read)]);
		}
		if (!$foreign) {
			return null;
		}
		if (Settings::get('allowCrossTableTemplates') === true || self::isDefaultDefinition($table, $def)) {
			return null;
		}
		return I18n::t('catalog.refusal.free_template', ['tables' => implode(', ', $foreign), 'table' => $table]);
	}

	/**
	 * Start of the refusal message tied to item-level access control, in its
	 * original French wording. Value kept unchanged; the message actually returned
	 * follows the interface language and starts with aclRefusalPrefix().
	 */
	public const ACL_REFUSAL_PREFIX = 'Lecture d\'une autre table refusée';

	/** Start of the refusal message tied to item-level access control, in the interface language. */
	public static function aclRefusalPrefix(): string
	{
		return I18n::t('catalog.refusal.acl_prefix');
	}

	public static function signature(array $def): ?string
	{
		$kind = $def['kind'] ?? null;
		if ($kind === 'bundle' && isset($def['bundle']) && is_string($def['bundle'])) {
			return 'b:' . $def['bundle'];
		}
		if ($kind === 'template' && isset($def['template']) && is_string($def['template'])) {
			return 't:' . $def['template'];
		}
		return null;
	}

	/**
	 * Entry of the default catalogue (all types) whose key and definition
	 * match exactly, otherwise null. Used to choose the access-checked
	 * evaluation of related records (RecordData).
	 * @return array<string, mixed>|null
	 */
	public static function defaultEntry(string $table, string $key, array $def): ?array
	{
		$sig = self::signature($def);
		foreach (self::defaults($table, null) as $f) {
			if ($f['key'] === $key && self::signature($f) === $sig) {
				return $f;
			}
		}
		return null;
	}

	// ------------------------------------------------------------------ saving

	/**
	 * Validates and replaces the configuration of (table, type).
	 * @param list<array<string, mixed>> $fields
	 * @return list<array{path: string, message: string}> errors (empty if saved)
	 */
	public static function save(string $table, ?string $typeCode, array $fields, int $userId): array
	{
		$errors = [];
		$typeCode = ($typeCode === null) ? '' : $typeCode;
		if ($typeCode !== '' && self::typeIdForCode($table, $typeCode) === null) {
			return [['path' => '/type', 'message' => I18n::t('catalog.error.unknown_type')]];
		}
		if (count($fields) > self::MAX_FIELDS_SAVE) {
			return [['path' => '/fields', 'message' => I18n::t('catalog.error.too_many_fields', ['max' => self::MAX_FIELDS_SAVE])]];
		}
		$defaults = [];
		foreach (self::defaults($table, self::typeIdForCode($table, $typeCode)) as $f) {
			$defaults[$f['key']] = $f;
		}
		$seen = [];
		$rows = [];
		foreach ($fields as $i => $f) {
			$p = '/fields/' . $i;
			if (!is_array($f)) {
				$errors[] = ['path' => $p, 'message' => I18n::t('catalog.error.object_expected')];
				continue;
			}
			$extra = array_diff(array_keys($f), ['key', 'enabled', 'rank', 'label', 'group', 'definition']);
			if ($extra) {
				$errors[] = ['path' => $p, 'message' => I18n::t('catalog.error.unknown_properties', ['names' => implode(', ', $extra)])];
				continue;
			}
			$key = $f['key'] ?? null;
			if (!is_string($key) || !preg_match('/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/', $key) || in_array($key, ['free', 'today', 'input'], true)) {
				$errors[] = ['path' => $p . '/key', 'message' => I18n::t('catalog.error.invalid_key')];
				continue;
			}
			if (isset($seen[$key])) {
				$errors[] = ['path' => $p . '/key', 'message' => I18n::t('catalog.error.duplicate_key')];
				continue;
			}
			$seen[$key] = true;
			if (!is_bool($f['enabled'] ?? null)) {
				$errors[] = ['path' => $p . '/enabled', 'message' => I18n::t('catalog.error.boolean_expected')];
			}
			if (!is_int($f['rank'] ?? null) || $f['rank'] < 0 || $f['rank'] > 65535) {
				$errors[] = ['path' => $p . '/rank', 'message' => I18n::t('catalog.error.positive_integer_expected')];
			}
			foreach (['label' => 255, 'group' => 100] as $prop => $max) {
				if (isset($f[$prop]) && (!is_string($f[$prop]) || mb_strlen($f[$prop]) > $max)) {
					$errors[] = ['path' => $p . '/' . $prop, 'message' => I18n::t('catalog.error.text_too_long', ['max' => $max])];
				}
			}
			$def = $f['definition'] ?? null;
			$isCustom = !isset($defaults[$key]);
			if (!$isCustom && $def !== null) {
				$errors[] = ['path' => $p . '/definition', 'message' => I18n::t('catalog.error.default_no_definition')];
				continue;
			}
			if ($isCustom) {
				if (!is_array($def)) {
					$errors[] = ['path' => $p . '/definition', 'message' => I18n::t('catalog.error.definition_required')];
					continue;
				}
				foreach (TemplateValidator::validateFieldDef($def, $p . '/definition') as $e) {
					$errors[] = $e;
				}
				if (($def['kind'] ?? '') === 'bundle' && ($def['bundle'] ?? '') !== $key) {
					$errors[] = ['path' => $p . '/key', 'message' => I18n::t('catalog.error.bundle_key')];
				}
				if (($def['kind'] ?? '') === 'bundle' && strpos((string)($def['bundle'] ?? ''), $table . '.') !== 0) {
					$errors[] = ['path' => $p . '/definition/bundle', 'message' => I18n::t('catalog.error.bundle_path_prefix', ['table' => $table])];
				}
				if (($def['kind'] ?? '') === 'template' && strpos($key, 't_') !== 0) {
					$errors[] = ['path' => $p . '/key', 'message' => I18n::t('catalog.error.template_key')];
				}
				if (($msg = self::freeTemplateRefusal($table, $def, $key)) !== null) {
					$errors[] = ['path' => $p . '/definition/template', 'message' => $msg];
				}
			}
			$rows[] = [
				'key' => $key, 'enabled' => !empty($f['enabled']) ? 1 : 0, 'rank' => (int)($f['rank'] ?? 0),
				'label' => isset($f['label']) && $f['label'] !== '' ? (string)$f['label'] : null,
				'group' => isset($f['group']) && $f['group'] !== '' ? (string)$f['group'] : null,
				'custom' => $isCustom ? 1 : 0,
				'definition' => $isCustom ? json_encode($def, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : null,
			];
		}
		if ($errors) {
			return $errors;
		}
		$db = Schema::db();
		$tableNum = (int)\Datamodel::getTableNum($table);
		$now = time();
		$db->query('DELETE FROM labelstudio_fields WHERE table_num = ? AND type_code = ?', [$tableNum, $typeCode]);
		foreach ($rows as $r) {
			$db->query(
				'INSERT INTO labelstudio_fields (table_num, type_code, field_key, enabled, label, group_label, field_rank, is_custom, definition, updated_on, updated_by)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
				[$tableNum, $typeCode, $r['key'], $r['enabled'], $r['label'], $r['group'], $r['rank'], $r['custom'], $r['definition'], $now, $userId]
			);
		}
		self::reset();
		return [];
	}
}
