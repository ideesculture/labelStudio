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
/*
 * Unit tests of the controllers (security plan, 1.1 and 1.4), on the command
 * line, without Providence:
 *   php tests/controllers-unit.php
 * The Providence classes and functions the controllers call are replaced by
 * minimal stand-ins below (tests/fixtures/plugin-stubs.php for the plugin
 * classes that need a database or wkhtmltopdf). The CSRF store follows
 * caValidateCSRFToken of Providence since 2025-08: a token accepted once,
 * then refused (null). The request stand-in fails the test whenever the
 * getParameter() of the core is called: it ends the request with die() on a
 * parameter of the wrong type.
 * Witness files are written in a temporary directory (Plugin::$dirOverride),
 * never in the plugin directory: the tests run on a read-only tree.
 * The expected headers are written out here, not computed by the plugin.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}

define('__CollectiveAccess__', '2.0.8');
define('pString', 3);
define('pInteger', 1);

// ------------------------------------------------------------------ stand-ins of Providence
final class StubView
{
	public array $vars = [];

	public function setVar($name, $value): void
	{
		$this->vars[$name] = $value;
	}
}

class ActionController
{
	protected $request;
	protected $response;
	protected $view;
	public array $rendered = [];

	public function __construct($request, $response)
	{
		$this->request = $request;
		$this->response = $response;
		$this->view = new StubView();
	}

	public function render($name): void
	{
		$this->rendered[] = $name;
	}
}

/** Same header store as ResponseHTTP (addHeader with replace, clearHeader, getHeaders). */
final class StubResponse
{
	public array $headers = [];
	public int $code = 200;
	public string $content = '';

	public function __construct()
	{
		// headers set by index.php of Providence for every request
		$core = "script-src 'self' 'unsafe-inline' 'unsafe-eval';";
		foreach (['Cache-Control' => 'no-cache, no-store, must-revalidate', 'Expires' => 'Mon, 26 Jul 1997 05:00:00 GMT', 'X-XSS-Protection' => '1; mode=block',
			'X-Frame-Options' => 'SAMEORIGIN', 'X-Content-Type-Options' => 'nosniff', 'Content-Security-Policy' => $core, 'X-Content-Security-Policy' => $core] as $n => $v) {
			$this->addHeader($n, $v);
		}
	}

	public function addHeader($name, $value, $replace = false): void
	{
		if (!isset($this->headers[$name]) || $replace) {
			$this->headers[$name] = [];
		}
		$this->headers[$name][] = $value;
	}

	public function clearHeader($name): void
	{
		unset($this->headers[$name]);
	}

	public function getHeaders($name = null)
	{
		return $name ? $this->headers[$name] : $this->headers;
	}

	/** Last value sent for a header (ResponseHTTP::sendHeaders: header() replaces the previous one), or null. */
	public function header(string $name): ?string
	{
		$values = $this->headers[$name] ?? [];
		return $values ? (string)end($values) : null;
	}

	public function setHTTPResponseCode($code, $message): void
	{
		$this->code = (int)$code;
	}

	public function addContent($content, $segment = 'default'): void
	{
		$this->content .= $content;
	}

	public function json(): array
	{
		return (array)json_decode($this->content, true);
	}
}

/** Type of the core request, required by some signatures of the plugin. */
class RequestHTTP
{
}

/** Request: parameter sets of the core (GET, POST, PATH), read through getParameters() only. */
final class StubRequest extends RequestHTTP
{
	public $user;
	public static int $getParameterCalls = 0;
	public array $sets;

	public function __construct(public string $method = 'POST', array $get = [], array $post = [], array $path = [])
	{
		$this->user = new ca_users();
		$this->sets = ['GET' => $get, 'POST' => $post, 'PATH' => $path];
	}

	public function isDownload($value = null)
	{
		return true;
	}

	public function getRequestMethod(): string
	{
		return $this->method;
	}

	public function getParameters($methods = null): array
	{
		$out = [];
		foreach ((array)$methods as $m) {
			$out = array_merge($out, $this->sets[$m] ?? []);
		}
		return $out;
	}

	/** The core version ends the request with die() on a wrong type: never to be called by the plugin. */
	public function getParameter($name, $type = null)
	{
		self::$getParameterCalls++;
		return '';
	}
}

class ca_users
{
	public function getPrimaryKey()
	{
		return 7;
	}

	public function get($field)
	{
		return 'essai';
	}

	public function canDoAction($action)
	{
		return true;
	}

	public function getUserGroups()
	{
		return [];
	}
}

class Configuration
{
	public static function load($file = null): self
	{
		return new self();
	}

	public function get($key)
	{
		return null;
	}
}

$CSRF = ['tokens' => [], 'used' => []];

function caGenerateCSRFToken($request = null)
{
	global $CSRF;
	$token = bin2hex(random_bytes(32));
	$CSRF['tokens'][$token] = time();
	return $token;
}

function caValidateCSRFToken($request, ?string $token = null, ?array $options = null): ?bool
{
	global $CSRF;
	if (isset($CSRF['used'][$token])) {
		return null;
	}
	if (isset($CSRF['tokens'][$token])) {
		$CSRF['used'][$token] = time();
		return true;
	}
	return false;
}

require_once __DIR__ . '/fixtures/plugin-stubs.php';
require_once dirname(__DIR__) . '/lib/Autoload.php';
require_once dirname(__DIR__) . '/controllers/LsApiController.php';
require_once dirname(__DIR__) . '/controllers/LsHostController.php';
require_once dirname(__DIR__) . '/controllers/LsAssetsController.php';
require_once dirname(__DIR__) . '/controllers/LsWidgetController.php';

use LabelStudio\Http;
use LabelStudio\Jobs;
use LabelStudio\Plugin;
use LabelStudio\Schema;
use LabelStudio\Print\Engine;

$fails = 0;
$count = 0;
function check(string $name, bool $ok, string $extra = ''): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'FAIL  ') . $name . ($ok || $extra === '' ? '' : ' -- ' . mb_substr($extra, 0, 400)) . "\n";
}

// ------------------------------------------------------------------ expected headers, written out (oracle)
const CSP_PAGE = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'";
const CSP_DATA = "default-src 'none'; frame-ancestors 'self'";
const CSP_PDF = "default-src 'none'; object-src 'self'; frame-ancestors 'self'";
const CSP_INSTALL = "script-src 'self' 'unsafe-inline' 'unsafe-eval'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'";
const COMMON = [
	'X-Content-Type-Options' => 'nosniff',
	'X-Frame-Options' => 'SAMEORIGIN',
	'Referrer-Policy' => 'same-origin',
	'Permissions-Policy' => 'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), xr-spatial-tracking=()',
	'X-XSS-Protection' => '0',
	'Cross-Origin-Resource-Policy' => 'same-origin',
];

/** Exactly one value per security header, the given policy, no legacy policy; opener policy as asked. */
function hasHeaders(StubResponse $r, string $csp, bool $isolate = true): bool
{
	foreach (COMMON + ['Content-Security-Policy' => $csp] as $name => $value) {
		if (($r->headers[$name] ?? null) !== [$value]) {
			return false;
		}
	}
	$coop = $r->headers['Cross-Origin-Opener-Policy'] ?? null;
	return !isset($r->headers['X-Content-Security-Policy']) && ($isolate ? $coop === ['same-origin'] : $coop === null);
}

/** Calls an action of the API; returns the response. */
function api(string $action, string $method = 'POST', ?string $token = null, array $get = []): StubResponse
{
	$_SERVER['HTTP_X_CSRF_TOKEN'] = $token ?? '';
	unset($_SERVER['HTTP_ORIGIN']);
	Http::$lastRaw = null;
	$resp = new StubResponse();
	(new LsApiController(new StubRequest($method, $get), $resp))->{$action}();
	return $resp;
}

// ------------------------------------------------------------------ CSRF token renewed (plan 1.1)
$t1 = caGenerateCSRFToken();
$r = api('EngineCheck', 'POST', $t1);
$t2 = $r->header('X-CSRF-Token');
check('POST success: 200', $r->code === 200 && ($r->json()['ok'] ?? false) === true, $r->content);
check('POST success: new token in X-CSRF-Token', is_string($t2) && preg_match('/^[0-9a-f]{64}$/', $t2) === 1 && $t2 !== $t1);
check('POST success: same token in meta.csrfToken', ($r->json()['meta']['csrfToken'] ?? null) === $t2);
check('POST success: JSON headers of the plugin', hasHeaders($r, CSP_DATA) && $r->header('Content-Type') === 'application/json; charset=utf-8', json_encode($r->headers));

$r = api('EngineCheck', 'POST', $t1);
check('replayed token: 403 CSRF_INVALID', $r->code === 403 && ($r->json()['error']['code'] ?? '') === 'CSRF_INVALID');
check('replayed token: no new token', $r->header('X-CSRF-Token') === null && !isset($r->json()['meta']));
check('replayed token: body not read', Http::$lastRaw === null);
check('replayed token: JSON headers of the plugin', hasHeaders($r, CSP_DATA));

$r = api('Migrate', 'POST', $t2);
$t3 = $r->header('X-CSRF-Token');
check('second POST with the renewed token, error after validation: 400 BAD_REQUEST', $r->code === 400 && ($r->json()['error']['code'] ?? '') === 'BAD_REQUEST', $r->content);
check('POST error: new token in X-CSRF-Token and meta.csrfToken', is_string($t3) && $t3 !== $t2 && ($r->json()['meta']['csrfToken'] ?? null) === $t3);
check('POST error: body read after the token check', Http::$lastRaw === '');

Engine::$fail = true;
$r = api('EngineCheck', 'POST', (string)$t3);
Engine::$fail = false;
$t4 = $r->header('X-CSRF-Token');
check('unexpected exception: 500 INTERNAL_ERROR with a new token', $r->code === 500 && ($r->json()['error']['code'] ?? '') === 'INTERNAL_ERROR'
	&& is_string($t4) && $t4 !== $t3 && ($r->json()['meta']['csrfToken'] ?? null) === $t4 && hasHeaders($r, CSP_DATA), $r->content);

$r = api('EngineCheck', 'POST', (string)$t4);
check('POST with the token of an exception: 200', $r->code === 200 && is_string($r->header('X-CSRF-Token')));

$r = api('EngineCheck', 'POST', 'f00');
check('unknown token: 403, no new token, body not read', $r->code === 403 && $r->header('X-CSRF-Token') === null && Http::$lastRaw === null);
$_SERVER['HTTP_ORIGIN'] = 'https://evil.example';
$_SERVER['HTTP_X_CSRF_TOKEN'] = $t5 = caGenerateCSRFToken();
Http::$lastRaw = null;
$resp = new StubResponse();
(new LsApiController(new StubRequest('POST'), $resp))->EngineCheck();
check('foreign origin: 403 CSRF_INVALID, token not spent', $resp->code === 403 && ($resp->json()['error']['code'] ?? '') === 'CSRF_INVALID' && !isset($CSRF['used'][$t5]));
unset($_SERVER['HTTP_ORIGIN']);

$r = api('EngineCheck', 'GET');
check('GET on a POST action: 405 JSON, no token', $r->code === 405 && $r->header('X-CSRF-Token') === null && hasHeaders($r, CSP_DATA));
$r = api('Inconnue', 'GET');
check('unknown action: 404 JSON with the headers of the plugin', $r->code === 404 && ($r->json()['error']['code'] ?? '') === 'NOT_FOUND' && hasHeaders($r, CSP_DATA));
$req = new StubRequest('POST');
$req->user = null;
$_SERVER['HTTP_X_CSRF_TOKEN'] = '';
$resp = new StubResponse();
(new LsApiController($req, $resp))->EngineCheck();
check('no user: 403 JSON (never HTML, never a redirection)', $resp->code === 403 && ($resp->json()['error']['code'] ?? '') === 'FORBIDDEN'
	&& $resp->header('Content-Type') === 'application/json; charset=utf-8' && !isset($resp->headers['Location']));

// ------------------------------------------------------------------ PDF of a job (plan 1.4)
$pdf = tempnam(sys_get_temp_dir(), 'lspdf');
file_put_contents($pdf, "%PDF-1.4\n%essai\n");
Jobs::$rows['k1'] = ['status' => 'done', 'file_path' => $pdf, 'user_id' => 7, 'expires_on' => null, 'file_name' => 'etiquettes.pdf'];
$r = api('JobFile', 'GET', null, ['id' => 'k1', 'disposition' => 'inline']);
check('PDF: 200 application/pdf, shown inline', $r->code === 200 && $r->header('Content-Type') === 'application/pdf' && $r->header('Content-Disposition') === 'inline; filename="etiquettes.pdf"', json_encode($r->headers));
check('PDF: headers of the plugin, policy of PDF files, no token', hasHeaders($r, CSP_PDF) && $r->header('X-CSRF-Token') === null && str_starts_with($r->content, '%PDF-'));
@unlink($pdf);

// ------------------------------------------------------------------ parameters of the wrong type (die() of the core avoided)
foreach ([
	'Fields?table[]=' => ['Fields', ['table' => ['x']]],
	'Fields?mode[]=' => ['Fields', ['table' => 'ca_objects', 'mode' => ['config']]],
	'Templates?q[]=' => ['Templates', ['q' => ['x']]],
	'Job?id[]=' => ['Job', ['id' => ['x']]],
	'Selection?search[]= (read by ResultContext of the core)' => ['Selection', ['search' => ['x']]],
] as $label => [$action, $get]) {
	$r = api($action, 'GET', null, $get);
	check('API GET ' . $label . ': 400 BAD_REQUEST JSON with the headers', $r->code === 400 && ($r->json()['error']['code'] ?? '') === 'BAD_REQUEST' && hasHeaders($r, CSP_DATA), $r->content);
}
$r = api('Templates', 'GET', null, ['q' => str_repeat('x', Http::PARAM_MAX + 1)]);
check('API GET with a value too long: 400 JSON', $r->code === 400 && hasHeaders($r, CSP_DATA));

$host = static function (string $action, array $get = [], array $post = [], array $path = [], string $method = 'GET'): array {
	$resp = new StubResponse();
	$c = new LsHostController(new StubRequest($method, $get, $post, $path), $resp);
	$c->{$action}();
	return [$resp, $c];
};
foreach (['embed=abc' => ['embed' => 'abc'], 'id=x' => ['id' => 'x'], 'set_id=x' => ['set_id' => 'x'], 'route[]=' => ['route' => ['imprimer']],
	'id=-1' => ['id' => '-1']] as $label => $get) {
	[$r] = $host('Index', $get);
	check('LsHost Index ?' . $label . ': 400 message page with the headers', $r->code === 400 && str_contains($r->content, 'id="labelstudio-message"') && hasHeaders($r, CSP_PAGE, false), $r->code . ' ' . $r->content);
}
$asset = static function (array $get = [], array $path = []): StubResponse {
	$resp = new StubResponse();
	(new LsAssetsController(new StubRequest('GET', $get, [], $path), $resp))->Get();
	return $resp;
};
$r = $asset(['v' => ['1']], ['print' => 'render.js']);
check('LsAssets ?v[]=1: 404 with the headers', $r->code === 404 && hasHeaders($r, CSP_DATA));
$r = $asset(['host' => ['x']]);
check('LsAssets ?host[]=: 404 with the headers', $r->code === 404 && hasHeaders($r, CSP_DATA));
[$r] = $host('Open', [], ['csrfToken' => ['x']], [], 'POST');
check('LsHost Open csrfToken[]=: 403 message page', $r->code === 403 && hasHeaders($r, CSP_PAGE, false));

// ------------------------------------------------------------------ host page (plan 1.4)
$noInline = static function (string $html): bool {
	// every <script> is a JSON data element or has a src; nothing styled or scripted inline
	preg_match_all('/<script\b[^>]*>/i', $html, $m);
	foreach ($m[0] as $tag) {
		if (!str_contains($tag, ' src="') && !str_contains($tag, 'type="application/json"')) {
			return false;
		}
	}
	return !preg_match('/<style\b|\sstyle\s*=|\son[a-z]+\s*=/i', $html);
};
[$r] = $host('Index', [], [], ['route' => 'imprimer']);
if (is_file(Plugin::path('ui/dist/.vite/manifest.json'))) {
	$html = $r->content;
	check('Vue page: 200, strict policy, no opener policy', $r->code === 200 && hasHeaders($r, CSP_PAGE, false), $r->code . ' ' . json_encode($r->headers));
	check('Vue page: one start-up element, first in <head> after the charset', substr_count($html, 'id="labelstudio-boot"') === 1
		&& (bool)preg_match('#^<!doctype html><html lang="en"><head><meta charset="utf-8"><script type="application/json" id="labelstudio-boot">#', $html));
	preg_match('#<script type="application/json" id="labelstudio-boot">(.*?)</script>#s', $html, $m);
	$data = json_decode($m[1] ?? '', true);
	check('Vue page: start-up data readable, relative addresses, route of the path', is_array($data) && ($data['apiBase'] ?? '') === '/index.php/labelStudio/LsApi'
		&& ($data['route'] ?? '') === 'imprimer' && is_string($data['csrfToken'] ?? null));
	check('Vue page: no inline script or style', $noInline($html), $html);
} else {
	echo "(ui/dist missing: Vue page tests skipped)\n";
}
// start-up data with values that try to close the element
$hostCtl = new LsHostController(new StubRequest('GET'), new StubResponse());
$call = static function (string $method, array $args) use ($hostCtl) {
	$m = new ReflectionMethod(LsHostController::class, $method);
	$m->setAccessible(true);
	return $m->invokeArgs($hostCtl, $args);
};
$boot = [
	'csrfToken' => 'abc', 'apiBase' => '/index.php/labelStudio/LsApi', 'returnUrl' => "/x?a=1&b='</script><script>alert(1)</script>",
	'schema' => ['state' => 'ok', 'version' => 1, 'latest' => 1, 'pending' => [], 'missingTables' => []],
	'rights' => ['configure' => true], 'engine' => ['state' => 'failing', 'version' => '0.12.6', 'path' => '/usr/local/bin/wkhtmltopdf'],
];
$manifest = Plugin::path('ui/dist/.vite/manifest.json');
if (is_file($manifest)) {
	$html = (string)$call('vuePage', [$boot, $manifest]);
	preg_match('#<script type="application/json" id="labelstudio-boot">(.*?)</script>#s', $html, $m);
	check('Vue page: hostile values read back as they are, element not closed', json_decode($m[1] ?? '', true) === $boot && substr_count($html, '</script>') === substr_count($html, '<script'));
}
$html = (string)$call('fallbackPage', [$boot]);
check('fallback page: no inline script or style', $noInline($html), $html);
check('fallback page: settings element and host/install.js', str_contains($html, '<script type="application/json" id="labelstudio-install-conf">') && str_contains($html, '/LsAssets/Get/host/install.js?v='));
check('fallback page: result element present without installation (failure of a new check shown)', str_contains($html, '<pre id="labelstudio-result" hidden></pre>') && str_contains($html, 'id="labelstudio-recheck"') && !str_contains($html, 'id="labelstudio-migrate"'));
$html = (string)$call('simplePage', ['<b>message</b>']);
check('message page: no inline script or style, message escaped', $noInline($html) && str_contains($html, '&lt;b&gt;message&lt;/b&gt;'));
$resp = new StubResponse();
(new LsHostController(new StubRequest('GET'), $resp))->__call('Inconnue', []);
check('LsHost 404: page policy, no opener policy', $resp->code === 404 && hasHeaders($resp, CSP_PAGE, false), json_encode($resp->headers));

// installation screen: Providence page, policy of the core completed
Schema::$state = ['state' => 'absent', 'version' => 0, 'latest' => 1, 'pending' => [['version' => 1, 'name' => 'initial', 'appliedOn' => null]],
	'missingTables' => ['labelstudio_templates'], 'applied' => [], 'warnings' => []];
[$r, $c] = $host('Index');
check('installation screen: Providence view rendered', $c->rendered === ['installation_html.php'], json_encode($c->rendered));
check('installation screen: policy of the core completed, no opener policy', hasHeaders($r, CSP_INSTALL, false), json_encode($r->headers));

// ------------------------------------------------------------------ LsHost/Open: CSRF token of the form
$tok = caGenerateCSRFToken();
[$r] = $host('Open', [], ['csrfToken' => $tok, 'table' => 'ca_objects', 'ids' => '1,2'], [], 'POST');
check('Open with a valid token: 303 (tables to install), headers of the plugin', $r->code === 303 && str_contains((string)$r->header('Location'), 'route=installation')
	&& hasHeaders($r, CSP_DATA, false), $r->code . ' ' . json_encode($r->headers));
[$r] = $host('Open', [], ['csrfToken' => $tok, 'table' => 'ca_objects', 'ids' => '1,2'], [], 'POST');
check('Open with a replayed token: 403 message page', $r->code === 403 && $r->header('Location') === null && hasHeaders($r, CSP_PAGE, false));
[$r] = $host('Open', [], ['table' => 'ca_objects', 'ids' => '1,2'], [], 'POST');
check('Open without a token: 403 message page', $r->code === 403 && hasHeaders($r, CSP_PAGE, false));
$_SERVER['HTTP_ORIGIN'] = 'https://evil.example';
$tok = caGenerateCSRFToken();
[$r] = $host('Open', [], ['csrfToken' => $tok, 'table' => 'ca_objects', 'ids' => '1'], [], 'POST');
check('Open from another origin: 403, token not spent', $r->code === 403 && !isset($CSRF['used'][$tok]));
unset($_SERVER['HTTP_ORIGIN']);
[$r] = $host('Open', [], [], [], 'GET');
check('Open with GET: 405 message page', $r->code === 405 && hasHeaders($r, CSP_PAGE, false));
Schema::$state['state'] = 'ok';

// ------------------------------------------------------------------ static files (plan 1.4, 2.6)
$r = $asset([], ['host' => 'launcher.js']);
check('LsAssets host/launcher.js (path parameter): 200, private, revalidated', $r->code === 200 && $r->header('Cache-Control') === 'private, no-cache' && hasHeaders($r, CSP_DATA));
check('LsAssets: no Pragma, no Expires of the core', !isset($r->headers['Pragma']) && !isset($r->headers['Expires']));
$r = $asset(['v' => Plugin::fileVersion(Plugin::path('host/launcher.js'))], ['host' => 'launcher.js']);
check('LsAssets host/launcher.js?v=<version>: private, kept a year', $r->header('Cache-Control') === 'private, max-age=31536000, immutable');
$r = $asset(['v' => '000000000000'], ['host' => 'launcher.js']);
check('LsAssets other version: revalidated', $r->header('Cache-Control') === 'private, no-cache');
$etag = (string)$r->header('ETag');
$_SERVER['HTTP_IF_NONE_MATCH'] = $etag;
$r = $asset([], ['host' => 'launcher.js']);
unset($_SERVER['HTTP_IF_NONE_MATCH']);
check('LsAssets 304: headers of the plugin, no content, no Expires', $etag !== '' && $r->code === 304 && $r->content === '' && hasHeaders($r, CSP_DATA) && !isset($r->headers['Expires']));

// witness files: present on disk, but outside the closed list (host/) or of a refused extension (.map). They are
// written in a temporary copy of the tree (Plugin::$dirOverride), never in the plugin directory.
$root = sys_get_temp_dir() . '/labelstudio-witness-' . bin2hex(random_bytes(4));
$files = ['host/launcher.js' => '/* listed */', 'host/temoin.js' => '/* witness */', 'ui/dist/assets/temoin-AbCdEf12.js' => '/* witness */',
	'ui/dist/assets/temoin-AbCdEf12.js.map' => '{}'];
$written = true;
foreach ($files as $relative => $text) {
	$written = $written && (is_dir(dirname($root . '/' . $relative)) || mkdir(dirname($root . '/' . $relative), 0700, true))
		&& file_put_contents($root . '/' . $relative, $text) !== false;
}
check('witness files written in a temporary directory', $written);
Plugin::$dirOverride = $root;
try {
	$r = $asset([], ['host' => 'launcher.js']);
	check('LsAssets in the temporary tree, listed file (control): 200', $r->code === 200 && $r->content === '/* listed */');
	$r = $asset([], ['host' => 'temoin.js']);
	check('LsAssets host/temoin.js (file present, not in the list): 404', $r->code === 404 && hasHeaders($r, CSP_DATA));
	$r = $asset([], ['assets' => 'temoin-AbCdEf12.js']);
	check('LsAssets witness asset .js (control): 200', $r->code === 200 && $r->content === '/* witness */');
	$r = $asset([], ['assets' => 'temoin-AbCdEf12.js.map']);
	check('LsAssets witness source map (file present): 404', $r->code === 404 && hasHeaders($r, CSP_DATA));
} finally {
	Plugin::$dirOverride = null;
	foreach (array_keys($files) as $relative) {
		@unlink($root . '/' . $relative);
	}
	foreach (['ui/dist/assets', 'ui/dist', 'ui', 'host', ''] as $dir) {
		@rmdir($root . '/' . $dir);
	}
}
check('witness files removed', !file_exists($root));

// ------------------------------------------------------------------ launcher in the Providence pages (plan 1.4)
$done = new ReflectionProperty(LabelStudio\Launcher::class, 'scriptDone');
$done->setAccessible(true);
$html = LabelStudio\Launcher::resultsBlock('ca_objects', 3, 'basic_search', '/index.php/find/SearchObjects/Index', 'tok');
check('launcher: no inline script or style', $noInline($html), $html);
check('launcher: style sheet and script of host/, settings element', str_contains($html, '/LsAssets/Get/host/launcher.css?v=') && str_contains($html, '/LsAssets/Get/host/launcher.js?v=')
	&& str_contains($html, '<script type="application/json" id="labelstudio-launcher-conf">') && !str_contains($html, 'LABELSTUDIO_LAUNCHER_CONF'));
check('launcher: checked records link hidden by the hidden attribute', str_contains($html, '<div class="labelstudio-checked" hidden>'));
preg_match('#id="labelstudio-launcher-conf">(.*?)</script>#s', $html, $m);
$conf = json_decode($m[1] ?? '', true);
check('launcher: settings readable, relative addresses', is_array($conf) && ($conf['statusUrl'] ?? '') === '/index.php/labelStudio/LsApi/Status'
	&& ($conf['openUrl'] ?? '') === '/index.php/labelStudio/LsHost/Open' && ($conf['hostUrl'] ?? '') === '/index.php/labelStudio/LsHost/Index');
check('launcher: script inserted once per page', LabelStudio\Launcher::script() === '' && $done->getValue() === true);

// ------------------------------------------------------------------ widget called through a URL
$resp = new StubResponse();
(new LsWidgetController(new StubRequest('GET'), $resp))->Block();
check('LsWidget direct call: 404 with the headers of the plugin', $resp->code === 404 && hasHeaders($resp, CSP_DATA));

// ------------------------------------------------------------------ source and priority of the parameters
// query string before path parameters, as the core: a query value hides the one of the path
[$r] = $host('Index', ['route' => 'editeur'], [], ['route' => 'imprimer']);
preg_match('#id="labelstudio-boot">(.*?)</script>#s', $r->content, $m);
check('Index: query parameter before the path parameter', $r->code === 200 && (json_decode($m[1] ?? '', true)['route'] ?? '') === 'editeur', $r->content);
$r = $asset(['host' => 'absent.js'], ['host' => 'launcher.js']);
check('LsAssets: query parameter before the path parameter', $r->code === 404);
// path and query values decoded once more, as getParameter() of the core did
$r = $asset([], ['host' => 'launcher%2Ejs']);
check('LsAssets: path parameter decoded', $r->code === 200);
[$r] = $host('Index', ['route' => 'imprimer', 'return' => '%2Findex.php%2Ffind']);
preg_match('#id="labelstudio-boot">(.*?)</script>#s', $r->content, $m);
check('Index: query value decoded (return)', (json_decode($m[1] ?? '', true)['returnUrl'] ?? '') === '/index.php/find');
// an invalid return address is taken as missing: Referer, then the default; the application opens
$_SERVER['HTTP_REFERER'] = 'http://ca.example/index.php/find/SearchObjects/Index';
$_SERVER['HTTP_HOST'] = 'ca.example';
foreach (['too long' => '/' . str_repeat('x', Http::PARAM_MAX + 1), 'control character' => "/index.php\n/x", 'array' => ['/index.php']] as $label => $value) {
	[$r] = $host('Index', ['route' => 'imprimer', 'return' => $value]);
	preg_match('#id="labelstudio-boot">(.*?)</script>#s', $r->content, $m);
	check('Index: invalid return (' . $label . ') taken as missing, Referer used', $r->code === 200 && (json_decode($m[1] ?? '', true)['returnUrl'] ?? '') === '/index.php/find/SearchObjects/Index', $r->code . ' ' . substr($r->content, 0, 200));
}
unset($_SERVER['HTTP_REFERER']);
[$r] = $host('Index', ['route' => 'imprimer', 'return' => ['/index.php']]);
preg_match('#id="labelstudio-boot">(.*?)</script>#s', $r->content, $m);
check('Index: invalid return without Referer: default (null)', $r->code === 200 && array_key_exists('returnUrl', (array)json_decode($m[1] ?? '', true)) && json_decode($m[1], true)['returnUrl'] === null);
// Open reads the form (POST) only, values taken as they are
Schema::$state['state'] = 'absent';
$tok = caGenerateCSRFToken();
[$r] = $host('Open', ['csrfToken' => $tok], ['table' => 'ca_objects', 'ids' => '1'], [], 'POST');
check('Open: token in the URL ignored (403)', $r->code === 403 && !isset($CSRF['used'][$tok]));
[$r] = $host('Open', [], ['table' => 'ca_objects', 'ids' => '1'], ['csrfToken' => $tok], 'POST');
check('Open: token in the path ignored (403)', $r->code === 403 && !isset($CSRF['used'][$tok]));
[$r] = $host('Open', [], ['csrfToken' => $tok, 'table' => 'ca_objects', 'ids' => '1', 'return' => '/index.php/find/x%20y'], [], 'POST');
check('Open: return of the form not decoded, kept', $r->code === 303 && str_contains((string)$r->header('Location'), 'return=%2Findex.php%2Ffind%2Fx%2520y'), (string)$r->header('Location'));
Schema::$state['state'] = 'ok';
$tok = caGenerateCSRFToken();
[$r] = $host('Open', ['table' => 'ca_objects', 'ids' => '1'], ['csrfToken' => $tok], [], 'POST');
check('Open: table and ids of the URL ignored (400, form without ids)', $r->code === 400 && hasHeaders($r, CSP_PAGE, false), $r->code . ' ' . $r->content);

// guard of the whole file: the getParameter() of the core was never called by the controllers
check('getParameter() of the core never called, in any test', StubRequest::$getParameterCalls === 0, (string)StubRequest::$getParameterCalls);

echo "\n$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
