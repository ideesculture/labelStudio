<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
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
 * Host pages of the Vue application. The installation screen is a Providence view;
 * without ui/dist, the other screens show a fallback page.
 */
class LsHostController extends ActionController
{
	private const ROUTES = ['imprimer', 'editeur', 'configuration', 'installation'];

	/** Same value as BOOT_ELEMENT_ID in src/lib/hostBoot.js. */
	private const BOOT_ELEMENT_ID = 'labelstudio-boot';

	public function Index(): void
	{
		$this->request->isDownload(true);
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		if (!Plugin::isEnabled()) {
			$this->page(404, $this->simplePage(I18n::t('error.PLUGIN_DISABLED')));
			return;
		}
		// Not getParameter() of the core, which dies on a wrong type. An invalid return address
		// counts as missing; any other invalid value gives a 400 page.
		$p = [];
		foreach (['route' => 50, 'ctx' => 50, 'sel' => 50, 'table' => 100, 'find_type' => 100, 'return' => Http::PARAM_MAX] as $name => $max) {
			$p[$name] = Http::param($this->request, $name, $max);
		}
		foreach (['embed', 'id', 'set_id'] as $name) {
			$p[$name] = Http::intParam($this->request, $name);
		}
		$p['return'] ??= '';
		// Invalid values: null for strings, false for integers (null when missing).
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
			'locale' => I18n::locale(),
			// Cast so that an empty list is encoded as {}.
			'scopeLabels' => (object)Plugin::scopeLabels(),
		];
		// Installation, requested or imposed by the schema state. Standalone page in the iframe (embed).
		$schemaReady = in_array($boot['schema']['state'] ?? '', ['ok', 'newer'], true);
		if (!$boot['embed'] && ($route === 'installation' || !$schemaReady)) {
			$this->request->isDownload(false);
			$this->response->addHeader('Cache-Control', 'no-store', true);
			// Providence page with its own inline scripts: extend the policy of the core, do not replace it.
			$headers = $this->response->getHeaders();
			$core = is_array($headers['Content-Security-Policy'] ?? null) ? end($headers['Content-Security-Policy']) : null;
			Http::applySecurityHeaders($this->response, Http::extendCorePolicy(is_string($core) ? $core : null), false);
			if (class_exists('\MetaTagManager')) {
				\MetaTagManager::setWindowTitle(I18n::t('host.install_title'));
			}
			if (!empty($boot['rights']['configure'])) {
				// Last result, or a check when there is none.
				$boot['exposure'] = Exposure::state(true);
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

	/** Freezes the checked records as a selection, then redirects to the host page. */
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

	/** @param array<string, string|int> $params */
	private function redirect303(array $params): void
	{
		$url = Plugin::hostUrl() . '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
		$this->response->setHTTPResponseCode(303, Http::reason(303));
		$this->response->addHeader('Location', $url, true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		// No Cross-Origin-Opener-Policy: see page().
		Http::applySecurityHeaders($this->response, Http::CSP_DATA, false);
	}

	public function __call($method, $args)
	{
		$this->request->isDownload(true);
		$this->page(404, $this->simplePage(I18n::t('error.NOT_FOUND')));
	}

	/** Same-origin Providence page the user comes from, used as the default return address. */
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
	 * No Cross-Origin-Opener-Policy: same-origin would cut the link to the launcher page
	 * that opened this tab, and closeApp could no longer close it.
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

	/** Built from the Vite manifest. */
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
		// Boot data before any script, but after meta charset, which must be in the first 1024 bytes.
		return '<!doctype html><html lang="' . self::lang() . '"><head><meta charset="utf-8">'
			. Http::jsonScript(self::BOOT_ELEMENT_ID, $boot) . "\n"
			. '<meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>' . "\n" . $head
			. '<script type="module" src="' . self::e($assets . '/' . $name((string)$entry['file'])) . '"></script>' . "\n"
			. '</head><body><div id="app"></div></body></html>';
	}

	/** Shown when the interface is not built. */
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
		$body .= '<pre id="labelstudio-result" hidden></pre>';
		// Buttons handled by host/install.js: no inline script.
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
