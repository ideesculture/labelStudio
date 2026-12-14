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

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\EventLog;
use LabelStudio\Http;
use LabelStudio\Launcher;
use LabelStudio\WidgetWrapper;

/**
 * "Labels" block of the left column of the results (CONTRAT.md § g.2).
 * Called by AppNavigation::getHTMLWidgets() instead of the original handler,
 * which Block() renders first, unchanged. This controller is not a page:
 * when called through a URL, it answers 404.
 */
class LsWidgetController extends ActionController
{
	public function Block($params = null)
	{
		if (!WidgetWrapper::isActive()) {
			// direct call through /index.php/labelStudio/LsWidget/Block
			$this->notFound();
			return '';
		}
		// called as a widget: the response is the Providence page, whose headers are left to the core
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
			EventLog::err('hook.error', 'Error in the results block', ['hook' => 'hookRenderWidgets', 'error' => $e->getMessage()]);
			return $original;
		}
	}

	public function __call($method, $args)
	{
		$this->notFound();
		return '';
	}

	/** Answer to a direct call through a URL: plain 404, with the security headers of the plugin. */
	private function notFound(): void
	{
		$this->request->isDownload(true);
		$this->response->setHTTPResponseCode(404, 'Not Found');
		$this->response->addHeader('Content-Type', 'text/plain; charset=utf-8', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		Http::applySecurityHeaders($this->response, Http::CSP_DATA);
		$this->response->addContent('Not Found');
	}

	/**
	 * Renders the original widget the way AppNavigation::getHTMLWidgets() does:
	 * controller included, instantiated, action called with the same
	 * parameters, controller errors returned as they are.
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
			EventLog::err('hook.error', 'Original widget not found', ['hook' => 'hookRenderWidgets', 'controller' => $classname]);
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
