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
 * Catalogue des champs par table et par type (CONTRAT.md § e.6).
 *
 * Catalogue par défaut, sans aucune configuration (E5) :
 *  1. intrinsèques : numéro, libellé préféré (nom affiché des entités), type ;
 *  2. éléments de métadonnées applicables à la table et au type ; pour un
 *     conteneur, le conteneur entier et chacun de ses sous-éléments ;
 *  3. fiches liées d'un niveau (tables de § g.1) : libellé et numéro ;
 *  4. parent, si la table est hiérarchique ;
 *  5. objets : emplacement lié avec sa hiérarchie (t_emplacement).
 *
 * Puis la configuration (labelstudio_fields) : réglages « tous les types »
 * (type_code vide), puis réglages du type ; désactivation, libellé, rubrique,
 * rang, champs ajoutés.
 */
final class FieldCatalog
{
	/** Types de données sans valeur textuelle imprimable (fichiers, médias, plans). */
	private const SKIPPED_DATATYPES = [7, 15, 16, 17, 18, 19, 21, 31, 34];

	/** Types de données « autorité » : la valeur désigne une fiche d'une autre table. */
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

	// ------------------------------------------------------------------ tables et types

	/** Tables actives : retenues, non désactivées par Providence, présentes dans le réglage tables. @return list<string> */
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

	/** Tables retenues (§ g.1) existantes dans Providence, actives ou non. */
	public static function isKnownTable(string $table): bool
	{
		return in_array($table, Plugin::TABLES, true) && \Datamodel::tableExists($table);
	}

	/**
	 * Types de la table (éléments de la liste des types, sauf la racine).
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

	/** @param list<int> $itemIds @return array<int, string> libellé de l'élément de liste dans la langue de l'interface */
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
	 * TableInfo d'openapi.yaml pour les tables actives, avec les seuls types lisibles.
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

	// ------------------------------------------------------------------ catalogue par défaut

	/** Champ numéro de la table (idno, idno_stub pour les lots). */
	public static function idnoField(string $table): ?string
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		$f = $t ? $t->getProperty('ID_NUMBERING_ID_FIELD') : null;
		return $f ? (string)$f : null;
	}

	/** Chemin du libellé préféré imprimable (nom affiché des entités). */
	public static function labelBundle(string $table): string
	{
		return $table === 'ca_entities' ? 'ca_entities.preferred_labels.displayname' : $table . '.preferred_labels';
	}

	public static function isHierarchical(string $table): bool
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		return $t && $t->getProperty('HIERARCHY_PARENT_ID_FLD') && $t->getProperty('HIERARCHY_TYPE');
	}

	/** Gabarits des fiches liées (§ e.6, 3). */
	public static function relatedTemplate(string $related, string $what): string
	{
		$path = $what === 'idno' ? $related . '.' . (self::idnoField($related) ?? 'idno') : $related . '.preferred_labels';
		return '<unit relativeTo="' . $related . '" delimiter="; ">^' . $path . '</unit>';
	}

	public const EMPLACEMENT_TEMPLATE = '<unit relativeTo="ca_storage_locations">^ca_storage_locations.hierarchy.preferred_labels.name%delimiter=_›_</unit>';

	/** Tables retenues reliées directement à $table (clé étrangère ou table de relation). @return list<string> */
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
	 * Éléments de métadonnées racines applicables (type null : tous les types).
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

	/** Informations sur un élément de métadonnées par code (null si inconnu). @return array{element_id: int, datatype: int, root_code: string}|null */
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
	 * Catalogue par défaut d'une table pour un type (null : tous les types).
	 * @return list<array<string, mixed>> CatalogField sans enabled ni source
	 */
	public static function defaults(string $table, ?int $typeId): array
	{
		$key = 'def/' . $table . '/' . ($typeId ?? '*');
		if (isset(self::$cache[$key])) {
			return self::$cache[$key];
		}
		$t = \Datamodel::getInstanceByTableName($table, true);
		$gRecord = 'Fiche';
		$fields = [];
		$add = static function (array $f) use (&$fields): void {
			if (!isset($fields[$f['key']])) {
				$f['label'] = self::plainText((string)$f['label'], (string)$f['key']);
				$f['group'] = self::plainText((string)$f['group'], 'Fiche');
				$f['rank'] = count($fields);
				$fields[$f['key']] = $f;
			}
		};
		// 1. intrinsèques
		if ($idno = self::idnoField($table)) {
			$add(['key' => $table . '.' . $idno, 'label' => 'Numéro', 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $table . '.' . $idno]);
		}
		$lb = self::labelBundle($table);
		$add(['key' => $lb, 'label' => $table === 'ca_entities' ? 'Nom' : 'Libellé', 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $lb]);
		if ($t->hasField('type_id')) {
			$add(['key' => $table . '.type_id', 'label' => 'Type', 'group' => $gRecord, 'kind' => 'bundle', 'bundle' => $table . '.type_id']);
		}
		// 2. métadonnées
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
				// conteneur entier : pas s'il contient une autorité (fiche liée non contrôlée)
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
			$add(['key' => $table . '.' . $code, 'label' => $label, 'group' => 'Métadonnées', 'kind' => 'bundle', 'bundle' => $table . '.' . $code]);
		}
		// 3. fiches liées
		foreach (self::relatedTables($table) as $r) {
			$rt = \Datamodel::getInstanceByTableName($r, true);
			$group = 'Liées : ' . (string)$rt->getProperty('NAME_PLURAL');
			$add(['key' => 't_' . $r . '_preferred_labels', 'label' => ucfirst((string)$rt->getProperty('NAME_SINGULAR')) . ' (libellé)', 'group' => $group, 'kind' => 'template', 'template' => self::relatedTemplate($r, 'labels')]);
			if (self::idnoField($r)) {
				$add(['key' => 't_' . $r . '_idno', 'label' => ucfirst((string)$rt->getProperty('NAME_SINGULAR')) . ' (numéro)', 'group' => $group, 'kind' => 'template', 'template' => self::relatedTemplate($r, 'idno')]);
			}
		}
		// 4. hiérarchie
		if (self::isHierarchical($table)) {
			$add(['key' => 't_parent_preferred_labels', 'label' => 'Parent (libellé)', 'group' => 'Hiérarchie', 'kind' => 'template', 'template' => '^' . $table . '.parent.preferred_labels']);
			if ($idno) {
				$add(['key' => 't_parent_idno', 'label' => 'Parent (numéro)', 'group' => 'Hiérarchie', 'kind' => 'template', 'template' => '^' . $table . '.parent.' . $idno]);
			}
		}
		// 5. emplacement des objets
		if ($table === 'ca_objects' && in_array('ca_storage_locations', self::relatedTables($table), true)) {
			$add(['key' => 't_emplacement', 'label' => 'Emplacement (chemin complet)', 'group' => 'Emplacement', 'kind' => 'template', 'template' => self::EMPLACEMENT_TEMPLATE]);
		}
		// 6. paramétrage labelMaker de l'instance (Q-L2-2) : champs repris et marqués « lm »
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
						continue; // élément absent de cette base : ignoré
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

	/** @return list<array<string, mixed>> lignes de labelstudio_fields pour (table, type_code) */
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

	/** @return list<array<string, mixed>> toutes les lignes de la table (tous types) */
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

	/** Définition FieldDef d'une entrée de catalogue. @return array<string, mixed> */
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
	 * Fusion : catalogue par défaut du type, réglages « tous les types », puis
	 * réglages du type. Rend toutes les entrées (activées ou non).
	 * @return list<array<string, mixed>> CatalogField
	 */
	public static function merged(string $table, ?string $typeCode): array
	{
		$typeId = self::typeIdForCode($table, $typeCode);
		$fields = [];
		$defaults = self::defaults($table, $typeId);
		// Q-L2-2 : avec un labelMaker sur l'instance, seuls ses champs sont activés par défaut, dans son ordre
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
						'group' => (string)($row['group_label'] ?? $def['group'] ?? 'Champs ajoutés'),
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
					continue; // réglage d'un champ qui n'existe plus pour ce type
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
			// libellés enregistrés dans la configuration ou repris d'un champ ajouté
			$list[$i]['label'] = self::plainText((string)$f['label'], (string)$f['key']);
			$list[$i]['group'] = self::plainText((string)$f['group'], 'Fiche');
		}
		usort($list, static fn (array $a, array $b): int => [$a['rank'], $a['key']] <=> [$b['rank'], $b['key']]);
		return $list;
	}

	/**
	 * Libellé en texte brut. Dans Providence, les libellés d'éléments de
	 * métadonnées portent parfois du HTML (mise en couleur, astérisque des
	 * champs obligatoires) : balises retirées, entités décodées, espaces
	 * réduits. $fallback sert si rien ne reste.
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
	 * Catalogue de l'éditeur : champs activés, moins ceux dont l'utilisateur
	 * ne peut pas lire le bundle (§ e.6).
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
			// contrôle d'accès par fiche actif : les champs refusés au rendu ne sont pas proposés
			if (Access::itemCheckingEnabled() && self::freeTemplateRefusal($table, self::definitionOf($f), (string)$f['key']) !== null) {
				continue;
			}
			unset($f['typeCode']);
			$out[] = $f;
		}
		return $out;
	}

	/** Bundle de contrôle d'accès d'un champ (null : pas de contrôle de bundle). */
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
	 * Vrai si la définition est identique (même chaîne) à une entrée du
	 * catalogue de la table, tous types confondus, configuration comprise.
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

	/** Définition identique à un champ du catalogue PAR DÉFAUT (sans les champs ajoutés par la configuration). */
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
	 * Tables autres que $table lues par un gabarit : <unit relativeTo="X">,
	 * code="X…" (ifcount, ifdef…) et balises ^X.… dont X est une table de
	 * Providence. @return list<string>
	 */
	public static function foreignTables(string $table, string $template): array
	{
		$found = [];
		$consider = static function (string $name) use ($table, &$found): void {
			$first = strtolower((string)strtok($name, '.'));
			if ($first !== '' && $first !== strtolower($table) && \Datamodel::tableExists($first)) {
				$found[$first] = true;
			}
		};
		if (preg_match_all('/\b(?:relativeTo|code)\s*=\s*["\']\s*([A-Za-z0-9_.]+)/i', $template, $m)) {
			foreach ($m[1] as $n) {
				$consider($n);
			}
		}
		if (preg_match_all('/\^([A-Za-z_][A-Za-z0-9_]*)/', $template, $m)) {
			foreach ($m[1] as $n) {
				$consider($n);
			}
		}
		return array_keys($found);
	}

	/**
	 * Champs par défaut que RecordData évalue en filtrant les fiches liées par
	 * droits et ACL (describeRelated, locationPaths) : ils restent permis quand
	 * le contrôle d'accès par fiche est actif.
	 */
	public static function isAclFilteredDefault(string $table, ?string $key, array $def): bool
	{
		if ($key === null || !preg_match('/^t_(?:ca_[a-z_]+_(?:preferred_labels|idno)|parent_(?:preferred_labels|idno)|emplacement)$/', $key)) {
			return false;
		}
		return self::defaultEntry($table, $key, $def) !== null;
	}

	/**
	 * Lecture d'autres tables par un gabarit. Renvoie le message de refus, ou null.
	 *
	 * - Gabarits libres (Q-L2-1, décision de GM du 09/12) : un gabarit absent du
	 *   catalogue par défaut ne peut lire que la table du modèle, sauf réglage
	 *   allowCrossTableTemplates.
	 * - Contrôle d'accès par fiche actif (décision de GM du 09/12, lot L7) :
	 *   aucun gabarit ne lit une autre table, catalogue par défaut et réglage
	 *   compris, car caProcessTemplateForIDs ne filtre pas les fiches liées par
	 *   ACL. Seuls restent les champs par défaut filtrés (isAclFilteredDefault).
	 * @param array<string, mixed> $def
	 */
	public static function freeTemplateRefusal(string $table, array $def, ?string $key = null): ?string
	{
		if (($def['kind'] ?? '') !== 'template' || !is_string($def['template'] ?? null)) {
			return null;
		}
		$foreign = self::foreignTables($table, (string)$def['template']);
		if (!$foreign) {
			return null;
		}
		if (Access::itemCheckingEnabled()) {
			if (self::isAclFilteredDefault($table, $key, $def)) {
				return null;
			}
			return self::ACL_REFUSAL_PREFIX . ' : ce champ lit une autre table (' . implode(', ', $foreign)
				. ') sans filtrer les fiches liées par ACL, et le contrôle d\'accès par fiche est actif (perform_item_level_access_checking).';
		}
		if (Settings::get('allowCrossTableTemplates') === true || self::isDefaultDefinition($table, $def)) {
			return null;
		}
		return 'Gabarit libre refusé : il lit une autre table (' . implode(', ', $foreign) . ') ; seule la table du modèle (' . $table
			. ') est permise. Un administrateur peut lever cette interdiction (réglage allowCrossTableTemplates).';
	}

	/** Début du message de refus lié au contrôle d'accès par fiche. */
	public const ACL_REFUSAL_PREFIX = 'Lecture d\'une autre table refusée';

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
	 * Entrée du catalogue par défaut (tous types) dont la clé et la
	 * définition correspondent exactement, sinon null. Sert à choisir
	 * l'évaluation contrôlée des fiches liées (RecordData).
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

	// ------------------------------------------------------------------ enregistrement

	/**
	 * Valide et remplace la configuration de (table, type).
	 * @param list<array<string, mixed>> $fields
	 * @return list<array{path: string, message: string}> erreurs (vide si enregistré)
	 */
	public static function save(string $table, ?string $typeCode, array $fields, int $userId): array
	{
		$errors = [];
		$typeCode = ($typeCode === null) ? '' : $typeCode;
		if ($typeCode !== '' && self::typeIdForCode($table, $typeCode) === null) {
			return [['path' => '/type', 'message' => 'Type inconnu pour cette table.']];
		}
		if (count($fields) > self::MAX_FIELDS_SAVE) {
			return [['path' => '/fields', 'message' => 'Au plus 500 champs.']];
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
				$errors[] = ['path' => $p, 'message' => 'Objet attendu.'];
				continue;
			}
			$extra = array_diff(array_keys($f), ['key', 'enabled', 'rank', 'label', 'group', 'definition']);
			if ($extra) {
				$errors[] = ['path' => $p, 'message' => 'Propriétés inconnues : ' . implode(', ', $extra) . '.'];
				continue;
			}
			$key = $f['key'] ?? null;
			if (!is_string($key) || !preg_match('/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/', $key) || in_array($key, ['free', 'today', 'input'], true)) {
				$errors[] = ['path' => $p . '/key', 'message' => 'Clé de champ invalide.'];
				continue;
			}
			if (isset($seen[$key])) {
				$errors[] = ['path' => $p . '/key', 'message' => 'Clé en double.'];
				continue;
			}
			$seen[$key] = true;
			if (!is_bool($f['enabled'] ?? null)) {
				$errors[] = ['path' => $p . '/enabled', 'message' => 'Booléen attendu.'];
			}
			if (!is_int($f['rank'] ?? null) || $f['rank'] < 0 || $f['rank'] > 65535) {
				$errors[] = ['path' => $p . '/rank', 'message' => 'Entier positif attendu.'];
			}
			foreach (['label' => 255, 'group' => 100] as $prop => $max) {
				if (isset($f[$prop]) && (!is_string($f[$prop]) || mb_strlen($f[$prop]) > $max)) {
					$errors[] = ['path' => $p . '/' . $prop, 'message' => 'Texte de ' . $max . ' caractères au plus attendu.'];
				}
			}
			$def = $f['definition'] ?? null;
			$isCustom = !isset($defaults[$key]);
			if (!$isCustom && $def !== null) {
				$errors[] = ['path' => $p . '/definition', 'message' => 'Un champ du catalogue par défaut ne prend pas de définition.'];
				continue;
			}
			if ($isCustom) {
				if (!is_array($def)) {
					$errors[] = ['path' => $p . '/definition', 'message' => 'Définition obligatoire pour un champ ajouté.'];
					continue;
				}
				foreach (TemplateValidator::validateFieldDef($def, $p . '/definition') as $e) {
					$errors[] = $e;
				}
				if (($def['kind'] ?? '') === 'bundle' && ($def['bundle'] ?? '') !== $key) {
					$errors[] = ['path' => $p . '/key', 'message' => 'La clé d\'un champ bundle est son chemin.'];
				}
				if (($def['kind'] ?? '') === 'bundle' && strpos((string)($def['bundle'] ?? ''), $table . '.') !== 0) {
					$errors[] = ['path' => $p . '/definition/bundle', 'message' => 'Le chemin doit commencer par ' . $table . '.'];
				}
				if (($def['kind'] ?? '') === 'template' && strpos($key, 't_') !== 0) {
					$errors[] = ['path' => $p . '/key', 'message' => 'La clé d\'un gabarit commence par t_.'];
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
