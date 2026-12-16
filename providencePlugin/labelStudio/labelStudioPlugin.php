<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */

require_once __DIR__ . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Launcher;
use LabelStudio\Plugin;
use LabelStudio\WidgetWrapper;
use LabelStudio\Print\Engine;

/** Plugin entry point. The constructor runs on every page: no SQL query there. */
class labelStudioPlugin extends BaseApplicationPlugin
{
	public const VERSION = Plugin::VERSION;

	public function __construct($plugin_path = null)
	{
		$this->description = I18n::t('plugin.description');
		parent::__construct();
		Access::purgeStaleRoleActionCache();
	}

	/** Missing tables or wkhtmltopdf do not disable the plugin: it must still offer its installation. */
	public function checkStatus()
	{
		$enabled = Plugin::isEnabled();
		return [
			'description' => $this->getDescription(),
			'errors' => $enabled ? [] : [Plugin::disabledReason()],
			'warnings' => [],
			'available' => $enabled,
		];
	}

	/** Called by ApplicationPluginManager::getPluginRoleActions(). */
	public static function getRoleActionList()
	{
		return Access::roleActionList();
	}

	/** Same list; Providence 2.0 does not call this hook for application plugins. */
	public function hookGetRoleActionList($role_list)
	{
		if (!is_array($role_list)) {
			$role_list = [];
		}
		foreach (Access::roleActionList() as $code => $info) {
			$role_list[$code] = $info;
		}
		return $role_list;
	}

	/** Purges and recovers stuck PDF jobs, if a cron runs the Providence periodic tasks. */
	public function hookPeriodicTask($params = null)
	{
		try {
			if (Plugin::isEnabled() && in_array(\LabelStudio\Schema::state()['state'], ['ok', 'newer'], true)) {
				\LabelStudio\Jobs::housekeeping();
				\LabelStudio\Jobs::runQueue(10);
			}
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Error in hookPeriodicTask', ['hook' => 'hookPeriodicTask', 'error' => $e->getMessage()]);
		}
		return $params;
	}

	/** Print button below the inspector of a record or a set. */
	public function hookAppendToEditorInspector($params)
	{
		try {
			if (!is_array($params) || !isset($params['t_item']) || !is_object($params['t_item'])) {
				return $params;
			}
			$req = $this->getRequest();
			if (!Launcher::allowed($req)) {
				return $params;
			}
			$t_item = $params['t_item'];
			$id = (int)$t_item->getPrimaryKey();
			if ($id <= 0 || !method_exists($t_item, 'tableName')) {
				return $params;
			}
			$table = (string)$t_item->tableName();
			$html = '';
			if ($table === 'ca_sets') {
				$setTable = \Datamodel::getTableName((int)$t_item->get('table_num'));
				$access = $setTable ? (array)$t_item->haveAccessToSets((int)$req->getUserID(), __CA_SET_READ_ACCESS__, [$id]) : [];
				if ($setTable && Launcher::isActiveTable($setTable) && (($access[$id] ?? false) === true)) {
					$html = Launcher::inspectorButton('set', $setTable, $id, Launcher::currentPath());
				}
			} elseif (Launcher::isActiveTable($table)) {
				$html = Launcher::inspectorButton('record', $table, $id, Launcher::currentPath());
			}
			if ($html !== '') {
				$params['caEditorInspectorAppend'] = (string)($params['caEditorInspectorAppend'] ?? '') . $html;
			}
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Error in hookAppendToEditorInspector', ['hook' => 'hookAppendToEditorInspector', 'error' => $e->getMessage()]);
		}
		return $params;
	}

	/** Wraps the left column widget of the results pages (see WidgetWrapper). */
	public function hookRenderWidgets($config)
	{
		try {
			if (!is_array($config)) {
				return $config;
			}
			$req = $this->getRequest();
			if (!$req || !method_exists($req, 'getController')) {
				return $config;
			}
			$module = (string)$req->getModulePath();
			$controller = (string)$req->getController();
			if (WidgetWrapper::tableForFindController($module, $controller) === null || !Launcher::allowed($req)) {
				return $config;
			}
			return WidgetWrapper::wrap($config, $module, $controller);
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Error in hookRenderWidgets', ['hook' => 'hookRenderWidgets', 'error' => $e->getMessage()]);
		}
		return $config;
	}

	/** Manage menu: templates and configuration, or only the installation when the plugin is not ready. */
	public function hookRenderMenuBar($menu_bar)
	{
		try {
			if (!Plugin::isEnabled() || !is_array($menu_bar) || !isset($menu_bar['manage'])) {
				return $menu_bar;
			}
			$req = $this->getRequest();
			$user = ($req && isset($req->user)) ? $req->user : null;
			if (!$user || !$user->getPrimaryKey()) {
				return $menu_bar;
			}
			$rights = Access::rights($user);
			$entries = [];
			$item = static fn (string $label, string $route, array $requires): array => [
				'displayName' => $label,
				'default' => ['module' => 'labelStudio', 'controller' => 'LsHost', 'action' => 'Index/route/' . $route],
				'requires' => $requires,
			];
			$cfg = ['action:' . Access::ACTION_CONFIGURE => 'OR'];
			if (!Launcher::ready()) {
				if ($rights['configure']) {
					$entries['labelstudio_install'] = $item(I18n::t('menu.install_required'), 'installation', $cfg);
				}
			} else {
				if ($rights['editTemplates'] || $rights['manageShared']) {
					$entries['labelstudio_templates'] = $item(I18n::t('menu.templates'), 'editeur', [
						'action:' . Access::ACTION_EDIT => 'OR', 'action:' . Access::ACTION_SHARED => 'OR',
					]);
				}
				if ($rights['configure']) {
					$entries['labelstudio_configuration'] = $item(I18n::t('menu.configuration'), 'configuration', $cfg);
				}
			}
			// Providence caches the menu in the session for ten minutes and then skips this hook:
			// clear that cache when our entries change.
			Launcher::syncMenuCache(implode(',', array_keys($entries)));
			if (!$entries) {
				return $menu_bar;
			}
			if (!isset($menu_bar['manage']['navigation']) || !is_array($menu_bar['manage']['navigation'])) {
				$menu_bar['manage']['navigation'] = [];
			}
			foreach ($entries as $k => $v) {
				$menu_bar['manage']['navigation'][$k] = $v;
			}
			// Keep the Manage menu visible for users who only have these rights.
			if (!isset($menu_bar['manage']['requires']) || !is_array($menu_bar['manage']['requires'])) {
				$menu_bar['manage']['requires'] = [];
			}
			if ($menu_bar['manage']['requires']) {
				foreach ([Access::ACTION_EDIT, Access::ACTION_SHARED, Access::ACTION_CONFIGURE] as $a) {
					$menu_bar['manage']['requires']['action:' . $a] = 'OR';
				}
			}
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Error in hookRenderMenuBar', ['hook' => 'hookRenderMenuBar', 'error' => $e->getMessage()]);
		}
		return $menu_bar;
	}
}
