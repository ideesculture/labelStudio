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
 * Valeurs des fiches par paquets de 1 000 au plus (CONTRAT.md § e.7), pour
 * POST Records et pour la phase data des travaux PDF.
 *
 * Règles d'accès, appliquées à chaque paquet :
 *  - fiches : existantes, non supprimées, lisibles (caCanRead : restrictions
 *    de type et contrôle d'accès par fiche), sinon denied ou missing ;
 *  - champs : bundle lisible (getBundleAccessLevel), définition autorisée
 *    (§ e.6 : catalogue, modèle visible ou droit configure), sinon valeur
 *    vide et fieldErrors ;
 *  - fiches liées des champs du catalogue par défaut (fiches liées, parent,
 *    emplacement, éléments « autorité ») : évaluées par le plugin, qui ne
 *    garde que les fiches liées lisibles par l'utilisateur. Les gabarits
 *    libres (ajoutés par un titulaire du droit configure) sont évalués par
 *    caProcessTemplateForIDs, sans ce filtrage des fiches liées.
 */
final class RecordData
{
	public const MAX_IDS = 1000;
	public const MAX_FIELDS = 200;
	public const DEFAULT_DELIMITER = '; ';

	/**
	 * Autorise les définitions de champs (§ e.6).
	 * @param array<string, array<string, mixed>> $fields clé -> FieldDef
	 * @param array<string, array<string, mixed>>|null $trusted définitions d'un modèle enregistré visible
	 * @return array{0: array<string, array<string, mixed>>, 1: array<string, string>} [autorisés, fieldErrors]
	 */
	public static function authorize(\ca_users $user, string $table, array $fields, ?array $trusted = null): array
	{
		$configure = Access::can($user, 'configure');
		$ok = [];
		$errors = [];
		foreach ($fields as $key => $def) {
			$key = (string)$key;
			if (!is_array($def) || FieldCatalog::signature($def) === null) {
				$errors[$key] = 'Définition invalide.';
				continue;
			}
			if (($def['kind'] ?? '') === 'bundle' && strpos((string)$def['bundle'], $table . '.') !== 0) {
				$errors[$key] = 'Chemin d\'une autre table.';
				continue;
			}
			$allowed = $configure
				|| FieldCatalog::isCatalogDefinition($table, $def)
				|| ($trusted !== null && isset($trusted[$key]) && FieldCatalog::signature($trusted[$key]) === FieldCatalog::signature($def));
			if (!$allowed) {
				$errors[$key] = 'Gabarit non autorisé : absent du catalogue des champs.';
				continue;
			}
			if (($msg = FieldCatalog::freeTemplateRefusal($table, $def, $key)) !== null) {
				$errors[$key] = $msg;
				self::logAclRefusal($msg, $table, $key, $def);
				continue;
			}
			if (!FieldCatalog::userMayReadField($user, $table, ['key' => $key] + $def)) {
				$errors[$key] = 'Champ non lisible avec vos droits.';
				continue;
			}
			$ok[$key] = $def;
		}
		return [$ok, $errors];
	}

	/**
	 * Valeurs d'un paquet de fiches, dans l'ordre demandé.
	 * @param list<int> $ids
	 * @param array<string, array<string, mixed>> $fields champs déjà autorisés
	 * @param list<string>|null $restrictTypes codes de types admis (modèle restreint), null : tous
	 * @return array{records: list<array<string, mixed>>, denied: list<int>, missing: list<int>, excluded: list<int>}
	 */
	public static function fetch(\ca_users $user, string $table, array $ids, array $fields, ?array $restrictTypes = null): array
	{
		[$allowed, $denied, $missing] = Access::filterReadable($user, $table, $ids);
		$typeIds = FieldCatalog::typeIdsOf($table, $allowed);
		$codes = FieldCatalog::typeCodeMap($table);
		$excluded = [];
		if ($restrictTypes) {
			$keep = [];
			foreach ($allowed as $id) {
				$code = isset($typeIds[$id]) ? ($codes[$typeIds[$id]] ?? null) : null;
				if ($code !== null && in_array($code, $restrictTypes, true)) {
					$keep[] = $id;
				} else {
					$excluded[] = $id;
				}
			}
			$allowed = $keep;
		}
		$records = [];
		if ($allowed) {
			$values = Access::withActingUser($user, static fn (): array => self::evaluate($user, $table, $allowed, $fields));
			$titles = Access::withActingUser($user, static fn (): array => self::titles($table, $allowed));
			foreach ($allowed as $id) {
				$vals = [];
				foreach ($fields as $key => $def) {
					$vals[(string)$key] = $values[$key][$id] ?? '';
				}
				$records[] = [
					'id' => $id,
					'type' => isset($typeIds[$id]) ? ($codes[$typeIds[$id]] ?? null) : null,
					'title' => $titles[$id] ?? ('#' . $id),
					'values' => $vals ?: new \stdClass(),
				];
			}
		}
		return ['records' => $records, 'denied' => $denied, 'missing' => $missing, 'excluded' => $excluded];
	}

	/**
	 * Fournisseur de données de la file de travaux (Jobs, phase data) : les
	 * droits sont ceux du demandeur, relus à chaque paquet ; les champs sont
	 * ceux que POST Jobs a autorisés (clé fields de la demande) ; les fiches
	 * d'un type hors de la restriction du modèle sont écartées.
	 * @param list<int> $ids
	 * @param array<string, mixed> $request
	 * @return list<array{id: int, type: string|null, values: array<string, string>}>
	 */
	public static function forJob(int $tableNum, array $ids, int $userId, array $request): array
	{
		$user = new \ca_users($userId);
		if (!$user->getPrimaryKey() || !(int)$user->get('active')) {
			return [];
		}
		$table = (string)\Datamodel::getTableName($tableNum);
		$fields = is_array($request['fields'] ?? null) ? $request['fields'] : [];
		$types = isset($request['template']['types']) && is_array($request['template']['types']) && $request['template']['types'] ? array_values($request['template']['types']) : null;
		$res = self::fetch($user, $table, $ids, $fields, $types);
		$out = [];
		foreach ($res['records'] as $rec) {
			$vals = (array)$rec['values'];
			foreach ((array)($request['emptyFields'] ?? []) as $k) {
				$vals[(string)$k] = '';
			}
			$out[] = ['id' => $rec['id'], 'type' => $rec['type'], 'values' => $vals ?: new \stdClass()];
		}
		return $out;
	}

	/** Libellé préféré et numéro, pour les listes. @param list<int> $ids @return array<int, string> */
	public static function titles(string $table, array $ids): array
	{
		$idno = FieldCatalog::idnoField($table);
		$tpl = '^' . FieldCatalog::labelBundle($table) . ($idno ? '<ifdef code="' . $table . '.' . $idno . '"> (^' . $table . '.' . $idno . ')</ifdef>' : '');
		$out = [];
		foreach (self::processTemplate($tpl, $table, $ids, ', ', true) as $id => $v) {
			$out[$id] = self::clean($v, null, null);
		}
		return $out;
	}

	/**
	 * @param list<int> $ids fiches lisibles
	 * @param array<string, array<string, mixed>> $fields
	 * @return array<string, array<int, string>> clé -> id -> valeur
	 */
	private static function evaluate(\ca_users $user, string $table, array $ids, array $fields): array
	{
		$out = [];
		foreach ($fields as $key => $def) {
			$key = (string)$key;
			$opts = (array)($def['options'] ?? []);
			$delimiter = isset($opts['delimiter']) && is_string($opts['delimiter']) ? $opts['delimiter'] : self::DEFAULT_DELIMITER;
			$max = isset($opts['maxValues']) && is_int($opts['maxValues']) && $opts['maxValues'] > 0 ? $opts['maxValues'] : null;
			$convert = !array_key_exists('convertCodesToDisplayText', $opts) || (bool)$opts['convertCodesToDisplayText'];
			$lists = self::secureLists($user, $table, $key, $def, $ids);
			if ($lists !== null) {
				foreach ($ids as $id) {
					$vals = array_values(array_filter(array_map(static fn ($v) => self::clean((string)$v, null, null), $lists[$id] ?? []), static fn (string $v): bool => $v !== ''));
					if ($max !== null) {
						$vals = array_slice($vals, 0, $max);
					}
					$out[$key][$id] = implode($delimiter, $vals);
				}
				continue;
			}
			if (($msg = FieldCatalog::freeTemplateRefusal($table, $def, $key)) !== null) {
				// refus au rendu aussi (travaux créés avant un changement de réglage) : valeur vide
				self::logAclRefusal($msg, $table, $key, $def);
				foreach ($ids as $id) {
					$out[$key][$id] = '';
				}
				continue;
			}
			$tpl = ($def['kind'] === 'bundle') ? '^' . $def['bundle'] : (string)$def['template'];
			$res = self::processTemplate($tpl, $table, $ids, $delimiter, $convert);
			foreach ($ids as $id) {
				$out[$key][$id] = self::clean((string)($res[$id] ?? ''), $delimiter, $max);
			}
		}
		return $out;
	}

	/** @var array<string, true> refus déjà journalisés dans cette requête */
	private static array $loggedRefusals = [];

	/**
	 * Journal d'un refus dû au contrôle d'accès par fiche (une entrée par
	 * table et champ et par requête). Les refus de Q-L2-1 ne sont pas journalisés.
	 * @param array<string, mixed> $def
	 */
	private static function logAclRefusal(string $msg, string $table, string $key, array $def): void
	{
		if (!str_starts_with($msg, FieldCatalog::ACL_REFUSAL_PREFIX) || isset(self::$loggedRefusals[$table . '/' . $key])) {
			return;
		}
		self::$loggedRefusals[$table . '/' . $key] = true;
		EventLog::sys('acl.cross_table_refused', sprintf('Champ « %s » (%s) refusé : lecture d\'une autre table avec le contrôle d\'accès par fiche actif', $key, $table), [
			'table' => $table, 'key' => $key, 'tables' => FieldCatalog::foreignTables($table, (string)($def['template'] ?? '')),
		]);
	}

	/** @param list<int> $ids @return array<int, string> */
	private static function processTemplate(string $tpl, string $table, array $ids, string $delimiter, bool $convert): array
	{
		// Une <unit relativeTo="<même table>"> (gabarits labelMaker) est évaluée par
		// caProcessTemplateForIDs sur l'ensemble des fiches demandées : avec
		// returnAsArray et indexWithIDs, le résultat revient vide ou fusionné.
		// Évaluation fiche par fiche, comme getWithTemplate() dans labelMaker.
		if (preg_match('/relativeTo\s*=\s*["\']' . preg_quote($table, '/') . '["\']/', $tpl)) {
			$out = [];
			foreach ($ids as $id) {
				$out[$id] = (string)caProcessTemplateForIDs($tpl, $table, [$id], ['delimiter' => $delimiter, 'convertCodesToDisplayText' => $convert]);
			}
			return $out;
		}
		$res = caProcessTemplateForIDs($tpl, $table, $ids, [
			'returnAsArray' => true, 'includeBlankValuesInArray' => true, 'indexWithIDs' => true,
			'delimiter' => $delimiter, 'convertCodesToDisplayText' => $convert,
		]);
		return is_array($res) ? $res : [];
	}

	/**
	 * Évaluation contrôlée des champs qui lisent d'autres fiches. Rend null si
	 * le champ n'en relève pas (évaluation ordinaire).
	 * @param list<int> $ids
	 * @return array<int, list<string>>|null
	 */
	private static function secureLists(\ca_users $user, string $table, string $key, array $def, array $ids): ?array
	{
		// éléments « autorité » (la valeur désigne une fiche d'une autre table)
		if ($def['kind'] === 'bundle') {
			$parts = explode('.', (string)$def['bundle']);
			if (count($parts) >= 2 && count($parts) <= 3) {
				$code = $parts[count($parts) - 1];
				$info = FieldCatalog::elementInfo($code);
				if ($info && isset(FieldCatalog::AUTHORITY_DATATYPES[$info['datatype']])) {
					return self::authorityValues($user, $table, $info['element_id'], FieldCatalog::AUTHORITY_DATATYPES[$info['datatype']], $ids);
				}
			}
			return null;
		}
		$entry = FieldCatalog::defaultEntry($table, $key, $def);
		if ($entry === null) {
			return null; // gabarit libre (droit configure) : évaluation ordinaire
		}
		if (preg_match('/^t_(ca_[a-z_]+)_(preferred_labels|idno)$/', $key, $m)) {
			$map = self::relatedIds($table, $m[1], $ids);
			return self::describeRelated($user, $m[1], $map, $m[2]);
		}
		if ($key === 't_parent_preferred_labels' || $key === 't_parent_idno') {
			$t = \Datamodel::getInstanceByTableName($table, true);
			$fld = (string)$t->getProperty('HIERARCHY_PARENT_ID_FLD');
			$map = [];
			$res = Schema::db()->query('SELECT ' . $t->primaryKey() . ' AS id, ' . $fld . ' AS p FROM ' . $table . ' WHERE ' . $t->primaryKey() . ' IN (' . implode(',', $ids) . ')');
			while ($res && $res->nextRow()) {
				if ($res->get('p')) {
					$map[(int)$res->get('id')] = [(int)$res->get('p')];
				}
			}
			return self::describeRelated($user, $table, $map, $key === 't_parent_idno' ? 'idno' : 'preferred_labels');
		}
		if ($key === 't_emplacement') {
			$map = self::relatedIds($table, 'ca_storage_locations', $ids);
			return self::locationPaths($user, $map);
		}
		return null;
	}

	/**
	 * Fiches liées de $related pour chaque fiche, dans l'ordre des relations.
	 * @param list<int> $ids
	 * @return array<int, list<int>>
	 */
	public static function relatedIds(string $table, string $related, array $ids): array
	{
		$path = array_keys((array)\Datamodel::getPath($table, $related));
		$t = \Datamodel::getInstanceByTableName($table, true);
		$pk = $t->primaryKey();
		$db = Schema::db();
		$map = [];
		$in = implode(',', array_map('intval', $ids));
		if (count($path) === 2) {
			$rel = \Datamodel::getRelationships($table, $related);
			[$colT, $colR] = $rel[$table][$related][0];
			$rt = \Datamodel::getInstanceByTableName($related, true);
			if ($colT !== $pk) {
				// clé étrangère dans la table de la fiche (ex. ca_objects.lot_id)
				$res = $db->query('SELECT ' . $pk . ' AS id, ' . $colT . ' AS r FROM ' . $table . ' WHERE ' . $pk . ' IN (' . $in . ') AND ' . $colT . ' IS NOT NULL');
			} else {
				// clé étrangère dans la table liée (ex. objets d'un lot)
				$res = $db->query('SELECT ' . $colR . ' AS id, ' . $rt->primaryKey() . ' AS r FROM ' . $related . ' WHERE ' . $colR . ' IN (' . $in . ')'
					. ($rt->hasField('deleted') ? ' AND deleted = 0' : '') . ' ORDER BY ' . $rt->primaryKey());
			}
		} elseif (count($path) === 3) {
			$link = $path[1];
			$r1 = \Datamodel::getRelationships($table, $link);
			$r2 = \Datamodel::getRelationships($link, $related);
			$colLinkT = $r1[$link][$table][0][0];
			$colLinkR = $r2[$link][$related][0][0];
			$lt = \Datamodel::getInstanceByTableName($link, true);
			$order = $lt->hasField('rank') ? '`rank`, ' . $lt->primaryKey() : $lt->primaryKey();
			$res = $db->query('SELECT ' . $colLinkT . ' AS id, ' . $colLinkR . ' AS r FROM ' . $link . ' WHERE ' . $colLinkT . ' IN (' . $in . ') ORDER BY ' . $order);
		} else {
			return [];
		}
		while ($res && $res->nextRow()) {
			$id = (int)$res->get('id');
			$r = (int)$res->get('r');
			if ($r > 0 && (!isset($map[$id]) || !in_array($r, $map[$id], true))) {
				$map[$id][] = $r;
			}
		}
		return $map;
	}

	/**
	 * Libellés ou numéros des fiches liées lisibles par l'utilisateur.
	 * @param array<int, list<int>> $map
	 * @return array<int, list<string>>
	 */
	private static function describeRelated(\ca_users $user, string $related, array $map, string $what): array
	{
		$all = [];
		foreach ($map as $list) {
			foreach ($list as $r) {
				$all[$r] = true;
			}
		}
		if (!$all) {
			return [];
		}
		[$readable] = Access::filterReadable($user, $related, array_keys($all));
		$ok = array_flip($readable);
		if (!$readable) {
			return [];
		}
		$idno = FieldCatalog::idnoField($related) ?? 'idno';
		$tpl = $what === 'idno' ? '^' . $related . '.' . $idno : '^' . FieldCatalog::labelBundle($related);
		$texts = self::processTemplate($tpl, $related, $readable, self::DEFAULT_DELIMITER, true);
		$out = [];
		foreach ($map as $id => $list) {
			foreach ($list as $r) {
				if (isset($ok[$r]) && isset($texts[$r]) && trim((string)$texts[$r]) !== '') {
					$out[$id][] = (string)$texts[$r];
				}
			}
		}
		return $out;
	}

	/**
	 * Valeurs d'un élément « autorité » : fiches désignées, filtrées par droits.
	 * @param list<int> $ids
	 * @return array<int, list<string>>
	 */
	private static function authorityValues(\ca_users $user, string $table, int $elementId, string $related, array $ids): array
	{
		$res = Schema::db()->query(
			'SELECT a.row_id, v.value_integer1 FROM ca_attributes a INNER JOIN ca_attribute_values v ON v.attribute_id = a.attribute_id
			 WHERE a.table_num = ? AND a.row_id IN (' . implode(',', array_map('intval', $ids)) . ') AND v.element_id = ?
			 ORDER BY a.attribute_id, v.value_id',
			[(int)\Datamodel::getTableNum($table), $elementId]
		);
		$map = [];
		while ($res && $res->nextRow()) {
			$r = (int)$res->get('value_integer1');
			if ($r > 0) {
				$map[(int)$res->get('row_id')][] = $r;
			}
		}
		return self::describeRelated($user, $related, $map, 'preferred_labels');
	}

	/**
	 * Chemin des emplacements liés (racine exclue), sans les emplacements
	 * illisibles (ni l'emplacement, ni ses ancêtres illisibles).
	 * @param array<int, list<int>> $map
	 * @return array<int, list<string>>
	 */
	private static function locationPaths(\ca_users $user, array $map): array
	{
		$all = [];
		foreach ($map as $list) {
			foreach ($list as $r) {
				$all[$r] = true;
			}
		}
		if (!$all) {
			return [];
		}
		$db = Schema::db();
		// ancêtres par remontée de parent_id (au plus 30 niveaux)
		$parents = [];
		$todo = array_keys($all);
		for ($depth = 0; $todo && $depth < 30; $depth++) {
			$res = $db->query('SELECT location_id, parent_id FROM ca_storage_locations WHERE location_id IN (' . implode(',', array_map('intval', $todo)) . ')');
			$todo = [];
			while ($res && $res->nextRow()) {
				$id = (int)$res->get('location_id');
				$p = $res->get('parent_id') !== null ? (int)$res->get('parent_id') : null;
				$parents[$id] = $p;
				if ($p !== null && !array_key_exists($p, $parents)) {
					$todo[] = $p;
				}
			}
		}
		$roots = [];
		foreach ($parents as $id => $p) {
			if ($p === null) {
				$roots[$id] = true;
			}
		}
		$nodes = array_values(array_filter(array_keys($parents), static fn (int $i): bool => !isset($roots[$i])));
		[$readable] = Access::filterReadable($user, 'ca_storage_locations', $nodes);
		$ok = array_flip($readable);
		$names = $readable ? self::processTemplate('^ca_storage_locations.preferred_labels.name', 'ca_storage_locations', $readable, self::DEFAULT_DELIMITER, true) : [];
		$out = [];
		foreach ($map as $id => $list) {
			foreach ($list as $loc) {
				if (!isset($ok[$loc])) {
					continue;
				}
				$chain = [];
				$cur = $loc;
				for ($i = 0; $cur !== null && $i < 30; $i++) {
					if (isset($roots[$cur])) {
						break;
					}
					if (isset($ok[$cur]) && trim((string)($names[$cur] ?? '')) !== '') {
						array_unshift($chain, (string)$names[$cur]);
					}
					$cur = $parents[$cur] ?? null;
				}
				if ($chain) {
					$out[$id][] = implode(' › ', $chain);
				}
			}
		}
		return $out;
	}

	/**
	 * Texte brut : <br> en saut de ligne, balises retirées, entités décodées,
	 * espaces superflus retirés, maxValues appliqué (§ e.7).
	 */
	public static function clean(string $v, ?string $delimiter, ?int $max): string
	{
		$v = (string)preg_replace('#<br\s*/?>#i', "\n", $v);
		$v = strip_tags($v);
		$v = html_entity_decode($v, ENT_QUOTES | ENT_HTML5, 'UTF-8');
		$v = str_replace("\u{00A0}", ' ', $v);
		$lines = array_map(static fn (string $l): string => trim((string)preg_replace('/[ \t]+/u', ' ', $l)), preg_split('/\r\n|\r|\n/', $v) ?: []);
		$v = trim(implode("\n", $lines));
		if ($max !== null && $delimiter !== null && $delimiter !== '') {
			$parts = explode($delimiter, $v);
			if (count($parts) > $max) {
				$v = implode($delimiter, array_slice($parts, 0, $max));
			}
		}
		return $v;
	}
}
