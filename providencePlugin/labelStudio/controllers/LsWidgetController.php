<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\EventLog;
use LabelStudio\Http;
use LabelStudio\Launcher;
use LabelStudio\WidgetWrapper;

/**
 * "Labels" block of the results pages, rendered below the original widget by
 * AppNavigation::getHTMLWidgets(). Not a page: direct calls get a 404.
 */
class LsWidgetController extends ActionController
{
	public function Block($params = null)
	{
		if (!WidgetWrapper::isActive()) {
			// Direct call through the URL.
			$this->notFound();
			return '';
		}
		// Called as a widget: the response headers belong to the core.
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
	 * Same steps as AppNavigation::getHTMLWidgets().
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
