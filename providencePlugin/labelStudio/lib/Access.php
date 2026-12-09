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
 * Droits (CONTRAT.md § f) : print pour tout utilisateur connecté (D1),
 * puis trois actions de rôle refusées par défaut.
 */
final class Access
{
	public const ACTION_EDIT = 'can_edit_labelstudio_templates';
	public const ACTION_SHARED = 'can_manage_shared_labelstudio_templates';
	public const ACTION_CONFIGURE = 'can_configure_labelstudio';

	/** Correspondance droit de l'API -> action de rôle. */
	public const RIGHT_ACTIONS = [
		'editTemplates' => self::ACTION_EDIT,
		'manageShared' => self::ACTION_SHARED,
		'configure' => self::ACTION_CONFIGURE,
	];

	/** Liste des actions de rôle (getRoleActionList). @return array<string, array{label: string, description: string}> */
	public static function roleActionList(): array
	{
		return [
			self::ACTION_EDIT => ['label' => I18n::t('role.edit.label'), 'description' => I18n::t('role.edit.description')],
			self::ACTION_SHARED => ['label' => I18n::t('role.shared.label'), 'description' => I18n::t('role.shared.description')],
			self::ACTION_CONFIGURE => ['label' => I18n::t('role.configure.label'), 'description' => I18n::t('role.configure.description')],
		];
	}

	/**
	 * Parade du cache des actions de rôle (§ f.2) : si l'entrée
	 * role_action_list de CompositeCache ne connaît pas les actions du
	 * plugin, on la supprime pour qu'elle soit recalculée.
	 */
	public static function purgeStaleRoleActionCache(): void
	{
		try {
			if (!class_exists('\CompositeCache')) {
				return;
			}
			$list = \CompositeCache::fetch('role_action_list', 'ApplicationPluginManager');
			if (is_array($list) && !isset($list[self::ACTION_CONFIGURE])) {
				\CompositeCache::delete('role_action_list', 'ApplicationPluginManager');
				if (class_exists('\ca_user_roles')) {
					// liste déjà chargée dans la requête : à recalculer
					$prop = new \ReflectionProperty('\ca_user_roles', 's_action_list');
					if ($prop->isStatic()) {
						$prop->setAccessible(true);
						$prop->setValue(null, null);
					}
				}
			}
		} catch (\Throwable $e) {
			// sans effet : le cache sera recalculé à son expiration
		}
	}

	public static function isAdministrator(?\ca_users $user): bool
	{
		if (!$user || !$user->getPrimaryKey()) {
			return false;
		}
		$config = \Configuration::load();
		if ((int)$user->getPrimaryKey() === (int)$config->get('administrator_user_id')) {
			return true;
		}
		return (bool)$user->canDoAction('is_administrator');
	}

	public static function can(?\ca_users $user, string $right): bool
	{
		if (!$user || !$user->getPrimaryKey()) {
			return false;
		}
		if ($right === 'print') {
			return true;
		}
		$action = self::RIGHT_ACTIONS[$right] ?? null;
		if ($action === null) {
			return false;
		}
		if (self::isAdministrator($user)) {
			return true;
		}
		return $user->canDoAction($action) === true;
	}

	/** Rights d'openapi.yaml. @return array<string, bool> */
	public static function rights(?\ca_users $user): array
	{
		return [
			'print' => self::can($user, 'print'),
			'editTemplates' => self::can($user, 'editTemplates'),
			'manageShared' => self::can($user, 'manageShared'),
			'configure' => self::can($user, 'configure'),
			'administrator' => self::isAdministrator($user),
		];
	}

	/** User d'openapi.yaml. @return array<string, mixed> */
	public static function userInfo(?\ca_users $user): array
	{
		if (!$user || !$user->getPrimaryKey()) {
			return ['id' => 0, 'userName' => '', 'fullName' => '', 'groups' => []];
		}
		$groups = [];
		$list = $user->getUserGroups();
		if (is_array($list)) {
			foreach ($list as $id => $g) {
				$groups[] = [
					'id' => (int)($g['group_id'] ?? $id),
					'code' => (string)($g['code'] ?? ''),
					'name' => (string)($g['name'] ?? ''),
					'member' => true,
				];
			}
		}
		return [
			'id' => (int)$user->getPrimaryKey(),
			'userName' => (string)$user->get('user_name'),
			'fullName' => trim((string)$user->get('fname') . ' ' . (string)$user->get('lname')),
			'groups' => $groups,
		];
	}

	// ------------------------------------------------------------------ accès aux fiches (lot L2)

	/**
	 * Vrai si le contrôle d'accès par fiche (ACL, app.conf
	 * perform_item_level_access_checking) est actif. Réglable pour les essais.
	 */
	public static function itemCheckingEnabled(): bool
	{
		if (self::$itemCheckingOverride !== null) {
			return self::$itemCheckingOverride;
		}
		return (bool)\Configuration::load()->get('perform_item_level_access_checking');
	}

	/** Essais seulement : force la valeur de itemCheckingEnabled() (null : app.conf). */
	public static ?bool $itemCheckingOverride = null;

	/** Vrai si le contrôle d'accès par type est actif (app.conf). */
	public static function typeCheckingEnabled(): bool
	{
		return (bool)\Configuration::load()->get('perform_type_access_checking');
	}

	/**
	 * Identifiants de types de la table lisibles par l'utilisateur, ou null
	 * s'il n'y a aucune restriction (ni contrôle par type, ni
	 * <table>_restrict_to_types). Équivalent de caGetTypeRestrictionsForUser,
	 * sans dépendre de la requête globale (file de travaux, ligne de commande).
	 * @return list<int>|null
	 */
	public static function readableTypeIds(\ca_users $user, string $table): ?array
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		if (!$t || !method_exists($t, 'getTypeListCode') || !$t->getTypeListCode()) {
			return null;
		}
		$config = \Configuration::load();
		$ids = null;
		if (self::typeCheckingEnabled()) {
			$ids = [];
			foreach (FieldCatalog::typeRows($table) as $row) {
				if ((int)$user->getTypeAccessLevel($table, (int)$row['item_id']) >= __CA_BUNDLE_ACCESS_READONLY__) {
					$ids[] = (int)$row['item_id'];
				}
			}
		}
		$restrict = $config->getList($table . '_restrict_to_types');
		if (is_array($restrict) && $restrict && function_exists('caMakeTypeIDList')) {
			$cfg = caMakeTypeIDList($table, $restrict, ['dont_include_subtypes_in_type_restriction' => (bool)$config->get($table . '_restrict_to_types_dont_include_subtypes')]);
			if (is_array($cfg)) {
				$cfg = array_map('intval', $cfg);
				$ids = ($ids === null) ? $cfg : array_values(array_intersect($ids, $cfg));
			}
		}
		return $ids;
	}

	/**
	 * Fiches lisibles parmi $ids, dans l'ordre reçu : fiches existantes, non
	 * supprimées, autorisées par caCanRead (restrictions de type et contrôle
	 * d'accès par fiche). Rend [lisibles, refusées, absentes].
	 * @param list<int> $ids
	 * @return array{0: list<int>, 1: list<int>, 2: list<int>}
	 */
	public static function filterReadable(\ca_users $user, string $table, array $ids): array
	{
		$ids = array_values(array_unique(array_filter(array_map('intval', $ids), static fn (int $i): bool => $i > 0)));
		if (!$ids) {
			return [[], [], []];
		}
		$t = \Datamodel::getInstanceByTableName($table, true);
		$pk = $t->primaryKey();
		$existing = [];
		$db = Schema::db();
		foreach (array_chunk($ids, 1000) as $chunk) {
			$sql = 'SELECT ' . $pk . ' AS id' . ($t->hasField('deleted') ? ', deleted' : ', 0 AS deleted')
				. ' FROM ' . $table . ' WHERE ' . $pk . ' IN (' . implode(',', $chunk) . ')';
			$res = $db->query($sql);
			while ($res && $res->nextRow()) {
				if (!(int)$res->get('deleted')) {
					$existing[(int)$res->get('id')] = true;
				}
			}
		}
		$missing = array_values(array_filter($ids, static fn (int $i): bool => !isset($existing[$i])));
		$present = array_values(array_filter($ids, static fn (int $i): bool => isset($existing[$i])));
		$readable = [];
		if ($present) {
			$ok = self::withActingUser($user, static fn () => caCanRead((int)$user->getPrimaryKey(), $table, $present, null, ['returnAsArray' => true]));
			foreach ((array)$ok as $id) {
				$readable[(int)$id] = true;
			}
			// garde-fou : sans contrôle actif, caCanRead rend toutes les fiches ;
			// la restriction de types par configuration est appliquée en plus
			$typeIds = self::readableTypeIds($user, $table);
			if ($typeIds !== null && $t->hasField('type_id')) {
				$byType = FieldCatalog::typeIdsOf($table, array_keys($readable));
				foreach ($byType as $id => $typeId) {
					if ($typeId !== null && !in_array($typeId, $typeIds, true)) {
						unset($readable[$id]);
					}
				}
			}
		}
		$allowed = array_values(array_filter($present, static fn (int $i): bool => isset($readable[$i])));
		$denied = array_values(array_filter($present, static fn (int $i): bool => !isset($readable[$i])));
		return [$allowed, $denied, $missing];
	}

	/** Vrai si l'utilisateur peut lire le bundle (table.bundle ou code d'élément). */
	public static function bundleReadable(\ca_users $user, string $table, string $bundle): bool
	{
		$level = $user->getBundleAccessLevel($table, $bundle);
		if ($level === true) {
			return true;
		}
		return (int)$level >= __CA_BUNDLE_ACCESS_READONLY__;
	}

	/**
	 * Exécute $fn avec $AUTH_CURRENT_USER_ID égal à l'utilisateur donné :
	 * Providence s'en sert pour filtrer les résultats par contrôle d'accès
	 * par fiche (caMakeSearchResult). Indispensable dans la file de travaux,
	 * où un même processus peut traiter les travaux de plusieurs utilisateurs.
	 */
	public static function withActingUser(\ca_users $user, callable $fn): mixed
	{
		$had = array_key_exists('AUTH_CURRENT_USER_ID', $GLOBALS);
		$previous = $GLOBALS['AUTH_CURRENT_USER_ID'] ?? null;
		$GLOBALS['AUTH_CURRENT_USER_ID'] = (int)$user->getPrimaryKey();
		try {
			return $fn();
		} finally {
			if ($had) {
				$GLOBALS['AUTH_CURRENT_USER_ID'] = $previous;
			} else {
				unset($GLOBALS['AUTH_CURRENT_USER_ID']);
			}
		}
	}

	/** Identifiants des groupes dont l'utilisateur est membre. @return list<int> */
	public static function groupIds(\ca_users $user): array
	{
		$list = $user->getUserGroups();
		return is_array($list) ? array_values(array_map('intval', array_keys($list))) : [];
	}
}
