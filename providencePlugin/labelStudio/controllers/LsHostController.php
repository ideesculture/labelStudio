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

require_once dirname(__DIR__) . '/lib/Autoload.php';
require_once __DIR__ . '/LsApiController.php';

use LabelStudio\Access;
use LabelStudio\ApiException;
use LabelStudio\EventLog;
use LabelStudio\Http;
use LabelStudio\I18n;
use LabelStudio\Plugin;
use LabelStudio\Print\Engine;
use LabelStudio\Schema;
use LabelStudio\Selection;

/**
 * Page hôte de l'application Vue (CONTRAT.md § g.4) et ouverture par
 * formulaire (Open, lot L2/L3 : sélections).
 *
 * L'interface est en Vue (D6), sauf l'écran d'installation, rendu par la vue
 * classique de Providence views/installation_html.php (menu et en-tête
 * conservés). Sans ui/dist, les autres écrans affichent un écran de secours.
 */
class LsHostController extends ActionController
{
	private const ROUTES = ['imprimer', 'editeur', 'configuration', 'installation'];

	public function Index(): void
	{
		$this->request->isDownload(true);
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		if (!Plugin::isEnabled()) {
			$this->page(404, $this->simplePage(I18n::t('error.PLUGIN_DISABLED')));
			return;
		}
		$user = $this->request->user ?? null;
		$rights = Access::rights($user);
		$engine = Engine::state();
		if ($engine['state'] !== 'ok' && !$rights['configure']) {
			$this->page(503, $this->simplePage(I18n::t('host.unavailable')));
			return;
		}
		$route = (string)$this->request->getParameter('route', pString);
		if (!in_array($route, self::ROUTES, true)) {
			$route = 'imprimer';
		}
		if ($engine['state'] !== 'ok') {
			$route = 'installation';
		}
		$ctx = (string)$this->request->getParameter('ctx', pString);
		$sel = (string)$this->request->getParameter('sel', pString);
		$table = (string)$this->request->getParameter('table', pString);
		$boot = LsApiController::statusData($this->request, $user);
		$boot += [
			'apiBase' => Plugin::apiBase(),
			'assetsBase' => Plugin::assetsBase('assets'),
			'printBase' => Plugin::assetsBase('print'),
			'fontsBase' => Plugin::assetsBase('fonts'),
			'caUrlRoot' => Plugin::urlRoot(),
			'embed' => ((int)$this->request->getParameter('embed', pInteger)) === 1,
			'returnUrl' => Http::safeReturnPath((string)$this->request->getParameter('return', pString)) ?? self::refererPath(),
			'context' => [
				'sel' => preg_match('/^[0-9a-f]{32}$/', $sel) ? $sel : null,
				'ctx' => in_array($ctx, ['record', 'set', 'find', 'none'], true) ? $ctx : 'none',
				'table' => in_array($table, Plugin::TABLES, true) ? $table : null,
				'id' => ($id = (int)$this->request->getParameter('id', pInteger)) > 0 ? $id : null,
				'setId' => ($sid = (int)$this->request->getParameter('set_id', pInteger)) > 0 ? $sid : null,
				'findType' => ($ft = (string)$this->request->getParameter('find_type', pString)) !== '' && preg_match('/^[a-z_]{1,50}$/', $ft) ? $ft : null,
			],
			'route' => $route,
			// vocabulaire des portées partagées (conf/labelstudio.conf) ; objet vide : libellés par défaut
			'scopeLabels' => (object)Plugin::scopeLabels(),
		];
		// Installation (demandée, ou imposée par l'état des tables ou du moteur) : vue classique
		// de Providence, avec menu et en-tête. Dans l'iframe (embed), la page reste autonome.
		$schemaReady = in_array($boot['schema']['state'] ?? '', ['ok', 'newer'], true);
		if (!$boot['embed'] && ($route === 'installation' || !$schemaReady)) {
			$this->request->isDownload(false);
			$this->response->addHeader('Cache-Control', 'no-store', true);
			if (class_exists('\MetaTagManager')) {
				\MetaTagManager::setWindowTitle(I18n::t('host.install_title'));
			}
			$this->view->setVar('boot', $boot);
			$this->render('installation_html.php');
			return;
		}
		$manifest = Plugin::path('ui/dist/.vite/manifest.json');
		$html = is_file($manifest) ? $this->vuePage($boot, $manifest) : $this->fallbackPage($boot);
		$this->page(200, $html);
	}

	/** Open : sélection figée puis 303 (lot L2, sélections). */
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
		$token = (string)($_POST['csrfToken'] ?? '');
		if ($token === '' || !Http::originAllowed() || !caValidateCSRFToken($this->request, $token)) {
			$this->page(403, $this->simplePage(I18n::t('error.CSRF_INVALID')));
			return;
		}
		if (!Engine::isOk()) {
			$this->page(503, $this->simplePage(I18n::t('host.unavailable')));
			return;
		}
		$embed = ((string)($_POST['embed'] ?? '0')) === '1' ? 1 : 0;
		$return = Http::safeReturnPath(is_string($_POST['return'] ?? null) ? $_POST['return'] : null);
		$params = ['embed' => $embed];
		if ($return !== null) {
			$params['return'] = $return;
		}
		$schema = Schema::state();
		if (!in_array($schema['state'] ?? '', ['ok', 'newer'], true)) {
			// tables absentes ou à mettre à jour : la page hôte présente l'installation
			$this->redirect303($params + ['route' => 'installation']);
			return;
		}
		$table = is_string($_POST['table'] ?? null) ? $_POST['table'] : '';
		$raw = is_string($_POST['ids'] ?? null) ? trim($_POST['ids']) : '';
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

	/** Redirection 303 vers la page hôte (§ openapi, LsHost/Open). @param array<string, string|int> $params */
	private function redirect303(array $params): void
	{
		$url = Plugin::hostUrl() . '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
		$this->response->setHTTPResponseCode(303, Http::reason(303));
		$this->response->addHeader('Location', $url, true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
	}

	public function __call($method, $args)
	{
		$this->request->isDownload(true);
		$this->page(404, $this->simplePage(I18n::t('error.NOT_FOUND')));
	}

	/**
	 * Adresse de retour par défaut : la page de Providence d'où vient
	 * l'utilisateur (menu Gérer, par exemple), si elle est de la même origine
	 * et n'est pas une page du plugin. Null sinon : l'application revient
	 * alors à l'accueil de Providence.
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

	private function page(int $status, string $html): void
	{
		$this->response->setHTTPResponseCode($status, Http::reason($status));
		$this->response->addHeader('Content-Type', 'text/html; charset=utf-8', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		$this->response->addContent($html);
	}

	private static function e(string $s): string
	{
		return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
	}

	/** JSON pour <script> : aucune valeur ne peut fermer la balise. */
	private static function scriptJson(array $data): string
	{
		return (string)json_encode($data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
	}

	private function simplePage(string $message): string
	{
		return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title></head><body style="font-family:sans-serif;margin:2em">'
			. '<p id="labelstudio-message">' . self::e($message) . '</p></body></html>';
	}

	/** Page de l'application Vue, à partir du manifeste de Vite (§ a). */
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
		return '<!doctype html><html lang="fr"><head><meta charset="utf-8">'
			. '<meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>' . "\n" . $head
			. '<script>window.LABELSTUDIO_BOOT = ' . self::scriptJson($boot) . ';</script>' . "\n"
			. '<script type="module" src="' . self::e($assets . '/' . $name((string)$entry['file'])) . '"></script>' . "\n"
			. '</head><body><div id="app"></div></body></html>';
	}

	/**
	 * Écran de secours sans interface compilée : état, installation des
	 * tables (droit configure) ou message « pas encore installé ».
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
				foreach ($schema['pending'] as $m) {
					$items .= '<li>' . sprintf('%03d', (int)$m['version']) . ' ' . self::e((string)$m['name']) . '</li>';
				}
				foreach ($schema['missingTables'] as $t) {
					$items .= '<li>' . self::e((string)$t) . '</li>';
				}
				$body .= '<h2 id="labelstudio-install">' . self::e($title) . '</h2><ul>' . $items . '</ul>'
					. '<button type="button" id="labelstudio-migrate" data-target="' . (int)$schema['latest'] . '">' . self::e($btn) . '</button>'
					. '<pre id="labelstudio-result"></pre>';
			} else {
				$body .= '<p id="labelstudio-not-installed">' . self::e(I18n::t('host.not_installed')) . '</p>';
			}
		} else {
			$body .= '<p id="labelstudio-schema-ok">' . self::e(I18n::t('host.schema_ok', ['version' => (int)$schema['version']])) . '</p>';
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
		$script = <<<'JS'
(function () {
  var B = window.LABELSTUDIO_BOOT;
  function post(action, body) {
    var x = new XMLHttpRequest();
    x.open('POST', B.apiBase + '/' + action);
    x.setRequestHeader('Content-Type', 'application/json');
    x.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    x.setRequestHeader('X-CSRF-Token', B.csrfToken);
    x.onload = function () { var r = document.getElementById('labelstudio-result'); if (r) { r.textContent = x.responseText; } setTimeout(function () { location.reload(); }, 800); };
    x.send(JSON.stringify(body));
  }
  var m = document.getElementById('labelstudio-migrate');
  if (m) { m.onclick = function () { m.disabled = true; post('Migrate', { target: parseInt(m.getAttribute('data-target'), 10) }); }; }
  var c = document.getElementById('labelstudio-recheck');
  if (c) { c.onclick = function () { c.disabled = true; post('EngineCheck', {}); }; }
}());
JS;
		return '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
			. '<title>' . self::e(I18n::t('host.title')) . '</title>'
			. '<script>window.LABELSTUDIO_BOOT = ' . self::scriptJson($boot) . ';</script>'
			. '</head><body style="font-family:sans-serif;margin:2em">' . $body
			. '<script>' . $script . '</script></body></html>';
	}
}
