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

require_once __DIR__ . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Launcher;
use LabelStudio\Plugin;
use LabelStudio\WidgetWrapper;
use LabelStudio\Print\Engine;

/**
 * Classe du plugin labelstudio (CONTRAT.md § b, f, g).
 *
 * Le constructeur ne fait aucune requête SQL : il purge seulement, si besoin,
 * le cache des actions de rôle (§ f.2). Les accroches de l'inspecteur, des
 * résultats et du menu ne font rien tant que wkhtmltopdf n'est pas
 * utilisable (§ i.2, D12), sauf l'entrée de menu d'installation.
 */
class labelStudioPlugin extends BaseApplicationPlugin
{
	/** Version du plugin (SemVer). */
	public const VERSION = Plugin::VERSION;

	public function __construct($plugin_path = null)
	{
		$this->description = I18n::t('plugin.description');
		parent::__construct();
		Access::purgeStaleRoleActionCache();
	}

	/**
	 * Disponible si Providence >= 2.0, PHP >= 8.1 et pas de enabled = 0.
	 * L'absence des tables ou de wkhtmltopdf ne désactive pas le plugin.
	 */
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

	/** Actions de rôle (§ f.1), lues par ApplicationPluginManager::getPluginRoleActions(). */
	public static function getRoleActionList()
	{
		return Access::roleActionList();
	}

	/** Même liste (Providence 2.0 n'appelle pas cette accroche pour les plugins d'application). */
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

	/**
	 * Tâches périodiques de Providence (si un cron les lance) : purges et
	 * reprise des travaux PDF bloqués (§ c, i.8). Sans effet si le plugin
	 * est désactivé ou ses tables absentes.
	 */
	public function hookPeriodicTask($params = null)
	{
		try {
			if (Plugin::isEnabled() && in_array(\LabelStudio\Schema::state()['state'], ['ok', 'newer'], true)) {
				\LabelStudio\Jobs::housekeeping();
				\LabelStudio\Jobs::runQueue(10);
			}
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Erreur dans hookPeriodicTask', ['hook' => 'hookPeriodicTask', 'error' => $e->getMessage()]);
		}
		return $params;
	}

	/**
	 * Bouton sous l'inspecteur (éditeur et affichage détaillé, § g.2) :
	 * fiche enregistrée d'une table active (ctx=record), ou ensemble lisible
	 * dont la table est active (ctx=set).
	 */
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
			EventLog::err('hook.error', 'Erreur dans hookAppendToEditorInspector', ['hook' => 'hookAppendToEditorInspector', 'error' => $e->getMessage()]);
		}
		return $params;
	}

	/**
	 * Colonne de gauche des pages de résultats (§ g.2) : enrobage du widget
	 * de la page par LsWidget/Block, qui rend le widget d'origine puis le
	 * bloc « Étiquettes ». Configuration inchangée si le moteur manque.
	 */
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
			EventLog::err('hook.error', 'Erreur dans hookRenderWidgets', ['hook' => 'hookRenderWidgets', 'error' => $e->getMessage()]);
		}
		return $config;
	}

	/**
	 * Menu Gérer (§ g.2, i.2) : « Modèles d'étiquettes » (edit ou shared),
	 * « Configuration des étiquettes » (configure). Moteur indisponible :
	 * seule l'entrée « Installer labelStudio », pour configure (moteur absent ou tables non installées).
	 */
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
			// Providence garde le menu en session pendant dix minutes (do_menu_bar_caching) et ne
			// tient alors pas compte de cette accroche : quand la liste des entrées change
			// (installation faite, tables ou moteur perdus), ce cache est vidé pour que
			// « Installer labelStudio » et « Configuration des étiquettes » ne se croisent jamais.
			$signature = implode(',', array_keys($entries));
			if (class_exists('\Session') && (string)\Session::getVar('labelstudio_menu_entries') !== $signature) {
				\Session::setVar('labelstudio_menu_entries', $signature);
				\Session::setVar('ca_nav_menubar_cache_lasttime', 0);
				\Session::setVar('ca_nav_menubar_cache', null);
				\Session::setVar('ca_nav_menubar_link_cache', null);
			}
			if (!$entries) {
				return $menu_bar;
			}
			if (!isset($menu_bar['manage']['navigation']) || !is_array($menu_bar['manage']['navigation'])) {
				$menu_bar['manage']['navigation'] = [];
			}
			foreach ($entries as $k => $v) {
				$menu_bar['manage']['navigation'][$k] = $v;
			}
			// le menu Gérer doit rester visible pour qui n'a que ces droits
			if (!isset($menu_bar['manage']['requires']) || !is_array($menu_bar['manage']['requires'])) {
				$menu_bar['manage']['requires'] = [];
			}
			if ($menu_bar['manage']['requires']) {
				foreach ([Access::ACTION_EDIT, Access::ACTION_SHARED, Access::ACTION_CONFIGURE] as $a) {
					$menu_bar['manage']['requires']['action:' . $a] = 'OR';
				}
			}
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Erreur dans hookRenderMenuBar', ['hook' => 'hookRenderMenuBar', 'error' => $e->getMessage()]);
		}
		return $menu_bar;
	}
}
