<?php
/* ----------------------------------------------------------------------
 * labelstudio, greffon CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\EventLog;
use LabelStudio\Launcher;
use LabelStudio\WidgetWrapper;

/**
 * Bloc « Étiquettes » de la colonne de gauche des résultats (CONTRAT.md
 * § g.2). Appelé par AppNavigation::getHTMLWidgets() à la place du handler
 * d'origine, que Block() rend d'abord, à l'identique. Ce contrôleur n'est
 * pas une page : appelé par une adresse, il répond 404.
 */
class LsWidgetController extends ActionController
{
	public function Block($params = null)
	{
		if (!WidgetWrapper::isActive()) {
			// appel direct par /index.php/labelStudio/LsWidget/Block
			$this->request->isDownload(true);
			$this->response->setHTTPResponseCode(404, 'Not Found');
			$this->response->addHeader('Content-Type', 'text/plain; charset=utf-8', true);
			$this->response->addContent('Not Found');
			return '';
		}
		$original = $this->renderOriginal(WidgetWrapper::currentOriginal(), is_array($params) ? $params : []);
		try {
			$table = (string)WidgetWrapper::currentTable();
			if (!Launcher::allowed($this->request)) {
				return $original;
			}
			$count = 0;
			$findType = null;
			$context = \ResultContext::getResultContextForLastFind($this->request, $table);
			if ($context) {
				$count = (int)$context->getResultCount();
				$ft = (string)$context->findType();
				$findType = preg_match('/^[a-z_]{1,50}$/', $ft) ? $ft : null;
			}
			$token = ($count > 0 && function_exists('caGenerateCSRFToken')) ? (string)caGenerateCSRFToken($this->request) : '';
			return $original . Launcher::resultsBlock($table, $count, $findType, Launcher::currentPath(), $token);
		} catch (\Throwable $e) {
			EventLog::err('hook.error', 'Erreur dans le bloc des résultats', ['hook' => 'hookRenderWidgets', 'error' => $e->getMessage()]);
			return $original;
		}
	}

	public function __call($method, $args)
	{
		$this->request->isDownload(true);
		$this->response->setHTTPResponseCode(404, 'Not Found');
		$this->response->addHeader('Content-Type', 'text/plain; charset=utf-8', true);
		$this->response->addContent('Not Found');
		return '';
	}

	/**
	 * Rend le widget d'origine comme AppNavigation::getHTMLWidgets() :
	 * inclusion du contrôleur, instanciation, appel de l'action avec les
	 * mêmes paramètres, erreurs du contrôleur rendues telles quelles.
	 * @param array<string, mixed>|null $handler @param array<string, mixed> $params
	 */
	private function renderOriginal(?array $handler, array $params): string
	{
		if (!$handler || empty($handler['module']) || empty($handler['controller']) || empty($handler['action'])) {
			return '';
		}
		$classname = ucfirst((string)$handler['controller']) . 'Controller';
		$module = (string)$handler['module'];
		if (!($handler['isplugin'] ?? false)) {
			$file = $this->request->config->get('controllers_directory') . '/' . $module . '/' . $classname . '.php';
		} else {
			$file = \Configuration::load()->get('application_plugins') . '/' . $module . '/controllers/' . $classname . '.php';
		}
		if (!class_exists($classname, false) && !(is_file($file) && include_once($file))) {
			EventLog::err('hook.error', 'Widget d\'origine introuvable', ['hook' => 'hookRenderWidgets', 'controller' => $classname]);
			return '';
		}
		$controller = new $classname($this->request, $this->response, $this->request->config->get('views_directory') . '/' . $module);
		$output = $controller->{$handler['action']}($params);
		if ($controller->numErrors()) {
			return join('; ', $controller->getErrors());
		}
		return (string)$output;
	}
}
