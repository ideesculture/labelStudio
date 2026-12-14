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
require_once __DIR__ . '/LsApiController.php';

use LabelStudio\Access;
use LabelStudio\ApiException;
use LabelStudio\EventLog;
use LabelStudio\Exposure;
use LabelStudio\FieldCatalog;
use LabelStudio\Http;
use LabelStudio\I18n;
use LabelStudio\Plugin;
use LabelStudio\Print\Engine;
use LabelStudio\Schema;
use LabelStudio\Selection;

/**
 * Host page of the Vue application (CONTRAT.md § g.4) and opening through
 * a form (Open, batch L2/L3: selections).
 *
 * The interface is written in Vue (D6), except for the installation screen,
 * rendered by the classic Providence view views/installation_html.php (menu
 * and header kept). Without ui/dist, the other screens show a fallback screen.
 */
class LsHostController extends ActionController
{
	private const ROUTES = ['imprimer', 'editeur', 'configuration', 'installation'];

	/** Id of the JSON element of the start-up data (src/lib/hostBoot.js, BOOT_ELEMENT_ID). */
	private const BOOT_ELEMENT_ID = 'labelstudio-boot';

	public function Index(): void
	{
		$this->request->isDownload(true);
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		if (!Plugin::isEnabled()) {
			$this->page(404, $this->simplePage(I18n::t('error.PLUGIN_DISABLED')));
			return;
		}
		// parameters read without the getParameter() of the core (die() on a wrong type, see Http::param):
		// a value of the wrong type or length gives the message page of the plugin, except the return address:
		// an invalid one is taken as missing (Referer, then the default), the application still opens
		$p = [];
		foreach (['route' => 50, 'ctx' => 50, 'sel' => 50, 'table' => 100, 'find_type' => 100, 'return' => Http::PARAM_MAX] as $name => $max) {
			$p[$name] = Http::param($this->request, $name, $max);
		}
		foreach (['embed', 'id', 'set_id'] as $name) {
			$p[$name] = Http::intParam($this->request, $name);
		}
		$p['return'] ??= '';
		// strings: null when invalid; whole numbers: false when invalid (null when missing)
		if (in_array(null, array_intersect_key($p, array_flip(['route', 'ctx', 'sel', 'table', 'find_type'])), true) || in_array(false, $p, true)) {
			$this->page(400, $this->simplePage(I18n::t('error.BAD_REQUEST')));
			return;
		}
		$user = $this->request->user ?? null;
		$rights = Access::rights($user);
		$engine = Engine::state();
		if ($engine['state'] !== 'ok' && !$rights['configure']) {
			$this->page(503, $this->simplePage(I18n::t('host.unavailable')));
			return;
		}
		$route = (string)$p['route'];
		if (!in_array($route, self::ROUTES, true)) {
			$route = 'imprimer';
		}
		if ($engine['state'] !== 'ok') {
			$route = 'installation';
		}
		$ctx = (string)$p['ctx'];
		$sel = (string)$p['sel'];
		$table = (string)$p['table'];
		$boot = LsApiController::statusData($this->request, $user);
		$boot += [
			'apiBase' => Plugin::apiBase(),
			'assetsBase' => Plugin::assetsBase('assets'),
			'printBase' => Plugin::assetsBase('print'),
			'fontsBase' => Plugin::assetsBase('fonts'),
			'caUrlRoot' => Plugin::urlRoot(),
			'embed' => $p['embed'] === 1,
			'returnUrl' => Http::safeReturnPath((string)$p['return']) ?? self::refererPath(),
			'context' => [
				'sel' => preg_match('/^[0-9a-f]{32}$/', $sel) ? $sel : null,
				'ctx' => in_array($ctx, ['record', 'set', 'find', 'none'], true) ? $ctx : 'none',
				'table' => in_array($table, Plugin::TABLES, true) ? $table : null,
				'id' => ($p['id'] ?? 0) > 0 ? $p['id'] : null,
				'setId' => ($p['set_id'] ?? 0) > 0 ? $p['set_id'] : null,
				'findType' => ($ft = (string)$p['find_type']) !== '' && preg_match('/^[a-z_]{1,50}$/', $ft) ? $ft : null,
			],
			'route' => $route,
			// UI language of the interface (Providence locale of the user)
			'locale' => I18n::locale(),
			// vocabulary of the shared scopes (conf/labelstudio.conf); empty object: default labels
			'scopeLabels' => (object)Plugin::scopeLabels(),
		];
		// Installation (requested, or imposed by the state of the tables or of the engine): classic
		// Providence view, with menu and header. In the iframe (embed), the page stays standalone.
		$schemaReady = in_array($boot['schema']['state'] ?? '', ['ok', 'newer'], true);
		if (!$boot['embed'] && ($route === 'installation' || !$schemaReady)) {
			$this->request->isDownload(false);
			$this->response->addHeader('Cache-Control', 'no-store', true);
			// page of Providence (menu, header, its own inline scripts): the policy of the core is kept, completed
			$headers = $this->response->getHeaders();
			$core = is_array($headers['Content-Security-Policy'] ?? null) ? end($headers['Content-Security-Policy']) : null;
			Http::applySecurityHeaders($this->response, Http::extendCorePolicy(is_string($core) ? $core : null), false);
			if (class_exists('\MetaTagManager')) {
				\MetaTagManager::setWindowTitle(I18n::t('host.install_title'));
			}
			if (!empty($boot['rights']['configure'])) {
				// direct exposure of the files (plan 1.5): last result, or a check when there is none
				$boot['exposure'] = Exposure::state(true);
				// fields that item-level access control makes unusable (related, parent, other tables…), with the reason
				if ($schemaReady) {
					$boot['aclRefusedFields'] = FieldCatalog::aclRefusedFields();
				}
			}
			$this->view->setVar('boot', $boot);
			$this->render('installation_html.php');
			return;
		}
		$manifest = Plugin::path('ui/dist/.vite/manifest.json');
		$html = is_file($manifest) ? $this->vuePage($boot, $manifest) : $this->fallbackPage($boot);
		$this->page(200, $html);
	}

	/** Open: frozen selection, then 303 (batch L2, selections). */
	public function Open(): void
	{
		$this->request->isDownload(true);
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		if (!Plugin::isEnabled()) {
			$this->page(404, $this->simplePage(I18n::t('error.PLUGIN_DISABLED')));
			return;
		}
		if (strtoupper((string)$this->request->getRequestMethod()) !== 'POST') {
			$this->page(405, $this->simplePage(I18n::t('error.METHOD_NOT_ALLOWED')));
			return;
		}
		if (!isset($this->request->user) || !$this->request->user || !$this->request->user->getPrimaryKey()) {
			$this->page(403, $this->simplePage(I18n::t('error.FORBIDDEN')));
			return;
		}
		// form fields read without the getParameter() of the core (see Http::param)
		$form = fn (string $name, int $max): ?string => Http::param($this->request, $name, $max, ['POST']);
		$token = (string)$form('csrfToken', 200);
		if ($token === '' || !Http::originAllowed() || caValidateCSRFToken($this->request, $token) !== true) {
			$this->page(403, $this->simplePage(I18n::t('error.CSRF_INVALID')));
			return;
		}
		if (!Engine::isOk()) {
			$this->page(503, $this->simplePage(I18n::t('host.unavailable')));
			return;
		}
		$embed = $form('embed', 10) === '1' ? 1 : 0;
		$return = Http::safeReturnPath($form('return', Http::PARAM_MAX));
		$params = ['embed' => $embed];
		if ($return !== null) {
			$params['return'] = $return;
		}
		$schema = Schema::state();
		if (!in_array($schema['state'] ?? '', ['ok', 'newer'], true)) {
			// tables missing or to be upgraded: the host page shows the installation
			$this->redirect303($params + ['route' => 'installation']);
			return;
		}
		$table = (string)$form('table', 100);
		$raw = trim((string)$form('ids', 1000000));
		if ($raw === '' || !preg_match('/^[0-9]+(,[0-9]+)*$/', $raw)) {
			$this->page(400, $this->simplePage(I18n::t('error.BAD_REQUEST')));
			return;
		}
		$ids = array_map('intval', explode(',', $raw));
		try {
			$user = $this->request->user;
			EventLog::setActor((int)$user->getPrimaryKey(), (string)$user->get('user_name'));
			$sel = Selection::create($user, ['kind' => 'ids', 'table' => $table, 'ids' => $ids, 'returnUrl' => $return], $this->request);
		} catch (ApiException $e) {
			$status = Http::STATUS[$e->apiCode] ?? 400;
			$this->page($status, $this->simplePage($e->apiMessage() ?? I18n::t('error.' . $e->apiCode)));
			return;
		}
		$this->redirect303(['sel' => (string)$sel['sel']] + $params + ['route' => 'imprimer']);
	}

	/** 303 redirect to the host page (§ openapi, LsHost/Open). @param array<string, string|int> $params */
	private function redirect303(array $params): void
	{
		$url = Plugin::hostUrl() . '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
		$this->response->setHTTPResponseCode(303, Http::reason(303));
		$this->response->addHeader('Location', $url, true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		// no Cross-Origin-Opener-Policy: the redirection leads to the page opened by the launcher (see page())
		Http::applySecurityHeaders($this->response, Http::CSP_DATA, false);
	}

	public function __call($method, $args)
	{
		$this->request->isDownload(true);
		$this->page(404, $this->simplePage(I18n::t('error.NOT_FOUND')));
	}

	/**
	 * Default return address: the Providence page the user comes from (the
	 * Manage menu, for instance), if it has the same origin and is not a page
	 * of the plugin. Null otherwise: the application then goes back to the
	 * Providence home page.
	 */
	private static function refererPath(): ?string
	{
		$referer = (string)($_SERVER['HTTP_REFERER'] ?? '');
		$host = (string)($_SERVER['HTTP_HOST'] ?? '');
		if ($referer === '' || $host === '') {
			return null;
		}
		$parts = parse_url($referer);
		if (!is_array($parts) || empty($parts['host']) || empty($parts['path'])) {
			return null;
		}
		$from = strtolower((string)$parts['host']) . (isset($parts['port']) ? ':' . (int)$parts['port'] : '');
		if ($from !== strtolower($host) || stripos((string)$parts['path'], '/labelStudio/') !== false) {
			return null;
		}
		return Http::safeReturnPath((string)$parts['path'] . (isset($parts['query']) && $parts['query'] !== '' ? '?' . $parts['query'] : ''));
	}

	/**
	 * HTML page of the plugin, under its strict policy (plan 1.4). Without
	 * Cross-Origin-Opener-Policy: the launcher opens these pages in a tab with
	 * rel="opener", from Providence pages that send no such policy; same-origin
	 * would cut the link to the opener (closeApp could no longer close the tab).
	 */
	private function page(int $status, string $html): void
	{
		$this->response->setHTTPResponseCode($status, Http::reason($status));
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		Http::applySecurityHeaders($this->response, Http::CSP_PAGE, false);
		$this->response->addContent($html);
	}

	private static function e(string $s): string
	{
		return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
	}

	/** Language code of the page (lang attribute), from the interface language. */
	private static function lang(): string
	{
		return I18n::locale() === 'fr_FR' ? 'fr' : 'en';
	}

	private function simplePage(string $message): string
	{
		return '<!doctype html><html lang="' . self::lang() . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>'
			. '<link rel="stylesheet" href="' . self::e(Plugin::hostAsset('page.css')) . '"></head><body class="labelstudio-page">'
			. '<p id="labelstudio-message">' . self::e($message) . '</p></body></html>';
	}

	/** Page of the Vue application, built from the Vite manifest (§ a). */
	private function vuePage(array $boot, string $manifestFile): string
	{
		$manifest = json_decode((string)file_get_contents($manifestFile), true);
		$entry = null;
		foreach (is_array($manifest) ? $manifest : [] as $item) {
			if (is_array($item) && !empty($item['isEntry'])) {
				$entry = $item;
				break;
			}
		}
		if (!$entry) {
			return $this->fallbackPage($boot);
		}
		$assets = Plugin::assetsBase('assets');
		$name = static fn (string $f): string => basename($f);
		$head = '';
		foreach ((array)($entry['css'] ?? []) as $css) {
			$head .= '<link rel="stylesheet" href="' . self::e($assets . '/' . $name((string)$css)) . '">' . "\n";
		}
		$print = Plugin::assetsBase('print');
		$head .= '<link rel="stylesheet" href="' . self::e($print . '/print.css') . '">' . "\n";
		$head .= '<script src="' . self::e($print . '/qrcode.js') . '"></script>' . "\n";
		$head .= '<script src="' . self::e($print . '/render.js') . '"></script>' . "\n";
		// start-up data: single JSON data element, before any script (src/lib/hostBoot.js); meta charset stays
		// first, within the first 1,024 bytes of the page
		return '<!doctype html><html lang="' . self::lang() . '"><head><meta charset="utf-8">'
			. Http::jsonScript(self::BOOT_ELEMENT_ID, $boot) . "\n"
			. '<meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>' . "\n" . $head
			. '<script type="module" src="' . self::e($assets . '/' . $name((string)$entry['file'])) . '"></script>' . "\n"
			. '</head><body><div id="app"></div></body></html>';
	}

	/**
	 * Fallback screen without the compiled interface: state, installation of
	 * the tables (configure right) or "not installed yet" message.
	 */
	private function fallbackPage(array $boot): string
	{
		$schema = $boot['schema'];
		$rights = $boot['rights'];
		$engine = $boot['engine'];
		$needsInstall = in_array($schema['state'], ['absent', 'error', 'outdated'], true);
		$body = '<h1>labelStudio</h1><p><em>' . self::e(I18n::t('host.ui_missing')) . '</em></p>';
		if ($needsInstall) {
			if ($rights['configure']) {
				$title = $schema['state'] === 'outdated' ? I18n::t('host.upgrade_title') : I18n::t('host.install_title');
				$btn = $schema['state'] === 'outdated' ? I18n::t('host.upgrade_button') : I18n::t('host.install_button');
				$items = '';
				foreach ((array)($schema['pending'] ?? []) as $m) {
					$items .= '<li>' . sprintf('%03d', (int)$m['version']) . ' ' . self::e((string)$m['name']) . '</li>';
				}
				foreach ((array)($schema['missingTables'] ?? []) as $t) {
					$items .= '<li>' . self::e((string)$t) . '</li>';
				}
				$body .= '<h2 id="labelstudio-install">' . self::e($title) . '</h2><ul>' . $items . '</ul>'
					. '<button type="button" id="labelstudio-migrate">' . self::e($btn) . '</button>';
			} else {
				$body .= '<p id="labelstudio-not-installed">' . self::e(I18n::t('host.not_installed')) . '</p>';
			}
		} elseif ($rights['configure']) {
			// the schema version is given to the configure right only (security plan 2.1)
			$body .= '<p id="labelstudio-schema-ok">' . self::e(I18n::t('host.schema_ok', ['version' => (int)($schema['version'] ?? 0)])) . '</p>';
		}
		if ($rights['configure']) {
			$body .= '<h2>' . self::e(I18n::t('host.engine')) . '</h2><p id="labelstudio-engine" data-state="' . self::e((string)$engine['state']) . '">'
				. self::e((string)$engine['state']) . ' ' . self::e((string)($engine['version'] ?? '')) . ' ' . self::e((string)($engine['path'] ?? ''))
				. ' ' . self::e((string)($engine['reason'] ?? '')) . '</p>';
			if ($engine['state'] !== 'ok') {
				$body .= '<p>' . self::e(I18n::t('host.engine_message')) . '</p>';
			}
			$body .= '<button type="button" id="labelstudio-recheck">' . self::e(I18n::t('host.recheck_button')) . '</button>';
		}
		// outcome of the buttons (installation and new check alike): every failure is shown there
		$body .= '<pre id="labelstudio-result" hidden></pre>';
		// buttons: host/install.js, as on the installation screen (renewed CSRF token, no inline script)
		$conf = [
			'apiBase' => (string)$boot['apiBase'],
			'csrfToken' => (string)($boot['csrfToken'] ?? ''),
			'target' => (int)($schema['latest'] ?? 0),
		];
		return '<!doctype html><html lang="' . self::lang() . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>'
			. '<link rel="stylesheet" href="' . self::e(Plugin::hostAsset('page.css')) . '">'
			. '</head><body class="labelstudio-page">' . $body
			. Http::jsonScript('labelstudio-install-conf', $conf)
			. '<script src="' . self::e(Plugin::hostAsset('install.js')) . '"></script></body></html>';
	}
}
