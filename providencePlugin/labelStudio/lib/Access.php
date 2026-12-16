<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Rights: any logged-in user may print; the three role actions are denied by default. */
final class Access
{
	public const ACTION_EDIT = 'can_edit_labelstudio_templates';
	public const ACTION_SHARED = 'can_manage_shared_labelstudio_templates';
	public const ACTION_CONFIGURE = 'can_configure_labelstudio';

	public const RIGHT_ACTIONS = [
		'editTemplates' => self::ACTION_EDIT,
		'manageShared' => self::ACTION_SHARED,
		'configure' => self::ACTION_CONFIGURE,
	];

	/** @return array<string, array{label: string, description: string}> */
	public static function roleActionList(): array
	{
		return [
			self::ACTION_EDIT => ['label' => I18n::t('role.edit.label'), 'description' => I18n::t('role.edit.description')],
			self::ACTION_SHARED => ['label' => I18n::t('role.shared.label'), 'description' => I18n::t('role.shared.description')],
			self::ACTION_CONFIGURE => ['label' => I18n::t('role.configure.label'), 'description' => I18n::t('role.configure.description')],
		];
	}

	/** Providence caches the role actions: drop the list if it was built without ours. */
	public static function purgeStaleRoleActionCache(): void
	{
		try {
			// Core internals: do nothing if one of them has changed.
			if (!class_exists('\CompositeCache') || !method_exists('\CompositeCache', 'fetch') || !method_exists('\CompositeCache', 'delete')) {
				return;
			}
			$list = \CompositeCache::fetch('role_action_list', 'ApplicationPluginManager');
			if (is_array($list) && !isset($list[self::ACTION_CONFIGURE])) {
				\CompositeCache::delete('role_action_list', 'ApplicationPluginManager');
				self::resetLoadedRoleActions(self::$roleClass);
			}
		} catch (\Throwable $e) {
			// Harmless: the cache expires on its own.
		}
	}

	/** Tests only: replaces ca_user_roles. */
	public static ?string $roleClass = null;

	/** Resets the static list already loaded by ca_user_roles. False if the core has changed. */
	public static function resetLoadedRoleActions(?string $class = null): bool
	{
		$class ??= '\ca_user_roles';
		if (!class_exists($class) || !property_exists($class, 's_action_list')) {
			return false;
		}
		$prop = new \ReflectionProperty($class, 's_action_list');
		if (!$prop->isStatic()) {
			return false;
		}
		$prop->setAccessible(true);
		$type = $prop->getType();
		if ($type !== null && !$type->allowsNull()) {
			// Setting null would throw.
			return false;
		}
		$prop->setValue(null, null);
		return true;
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

	/** @return array<string, bool> */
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

	/** @return array<string, mixed> */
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

	public static function itemCheckingEnabled(): bool
	{
		if (self::$itemCheckingOverride !== null) {
			return self::$itemCheckingOverride;
		}
		return (bool)\Configuration::load()->get('perform_item_level_access_checking');
	}

	/** Tests only: overrides app.conf. */
	public static ?bool $itemCheckingOverride = null;

	public static function typeCheckingEnabled(): bool
	{
		return (bool)\Configuration::load()->get('perform_type_access_checking');
	}

	/**
	 * Null means no restriction. Like caGetTypeRestrictionsForUser(), without the global request,
	 * which the job queue does not have.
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
	 * Splits $ids into [readable, denied, missing], in the order received.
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
			// caCanRead() returns every record when no control is enabled: apply the type restriction here.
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

	public static function bundleReadable(\ca_users $user, string $table, string $bundle): bool
	{
		$level = $user->getBundleAccessLevel($table, $bundle);
		if ($level === true) {
			return true;
		}
		return (int)$level >= __CA_BUNDLE_ACCESS_READONLY__;
	}

	/**
	 * Providence filters results by ACL for $AUTH_CURRENT_USER_ID, and the job queue
	 * may handle several users in one process.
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

	/** @return list<int> */
	public static function groupIds(\ca_users $user): array
	{
		$list = $user->getUserGroups();
		return is_array($list) ? array_values(array_map('intval', array_keys($list))) : [];
	}
}
