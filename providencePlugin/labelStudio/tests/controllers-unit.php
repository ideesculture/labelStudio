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

	/** Headers as they were when ResponseHTTP::sendHeaders() was called (streamed answers), or null. */
	public ?array $sentHeaders = null;

	public function sendHeaders(): void
	{
		$this->sentHeaders = $this->headers;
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

/** Another account (id 8), for the counters per user. */
class OtherUser extends ca_users
{
	public function getPrimaryKey()
	{
		return 8;
	}
}

/** Cache of Providence (fetch/save of CompositeCache), in memory. */
final class CompositeCache
{
	public static array $data = [];

	public static function fetch($key, $namespace = 'default')
	{
		return self::$data[$namespace][$key] ?? false;
	}

	public static function save($key, $data, $namespace = 'default', $ttl = null): bool
	{
		self::$data[$namespace][$key] = $data;
		return true;
	}
}

/** Data model of Providence: the tables of the plugin exist. */
final class Datamodel
{
	public static function tableExists($table): bool
	{
		return true;
	}

	public static function getTableNum($table): int
	{
		return 57;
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

/**
 * Calls an action of the API; returns the response. $body: JSON body of a POST; $user: another account;
 * $contentType: Content-Type of the request, as the interface sends it unless given (null: none).
 */
function api(string $action, string $method = 'POST', ?string $token = null, array $get = [], ?string $body = null, ?ca_users $user = null, ?string $contentType = 'application/json'): StubResponse
{
	$_SERVER['HTTP_X_CSRF_TOKEN'] = $token ?? '';
	unset($_SERVER['HTTP_ORIGIN']);
	if ($contentType === null) {
		unset($_SERVER['CONTENT_TYPE']);
	} else {
		$_SERVER['CONTENT_TYPE'] = $contentType;
	}
	Http::$lastRaw = null;
	Http::$inputOverride = $body;
	$resp = new StubResponse();
	$req = new StubRequest($method, $get);
	if ($user !== null) {
		$req->user = $user;
	}
	(new LsApiController($req, $resp))->{$action}();
	Http::$inputOverride = null;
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
$_SERVER['CONTENT_TYPE'] = 'application/json';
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

// ------------------------------------------------------------------ PDF of a job (plan 1.4, 2.2)
// the PDF lives in the temporary directory of the plugin (Plugin::$tempOverride here); it is sent in pieces
// after the headers (ResponseHTTP::sendHeaders), never put into the content of the response
$pdfDir = sys_get_temp_dir() . '/labelstudio-pdf-' . bin2hex(random_bytes(4));
mkdir($pdfDir, 0700, true);
Plugin::$tempOverride = $pdfDir;
$pdfBody = "%PDF-1.4\n%essai\n" . str_repeat('x', 200000);
$pdf = $pdfDir . '/' . str_repeat('a', 32) . '.pdf';
file_put_contents($pdf, $pdfBody);
$outside = tempnam(sys_get_temp_dir(), 'lspdf');
file_put_contents($outside, "%PDF-1.4\n%outside\n");
symlink($outside, $pdfDir . '/link.pdf');
$jobFile = static function (string $path): array {
	Jobs::$rows['k1'] = ['job_key' => 'k1', 'status' => 'done', 'file_path' => $path, 'user_id' => 7, 'expires_on' => null, 'file_name' => 'etiquettes.pdf'];
	ob_start();
	$r = api('JobFile', 'GET', null, ['id' => 'k1', 'disposition' => 'inline']);
	return [$r, (string)ob_get_clean()];
};
try {
	[$r, $out] = $jobFile($pdf);
	check('PDF: 200 application/pdf, shown inline', $r->code === 200 && $r->header('Content-Type') === 'application/pdf' && $r->header('Content-Disposition') === 'inline; filename="etiquettes.pdf"', json_encode($r->headers));
	check('PDF: headers of the plugin, policy of PDF files, no token', hasHeaders($r, CSP_PDF) && $r->header('X-CSRF-Token') === null);
	check('PDF: Content-Length of the file', $r->header('Content-Length') === (string)strlen($pdfBody));
	$sent = new StubResponse();
	$sent->headers = (array)$r->sentHeaders;
	check('PDF: every header set before sendHeaders(), then the file streamed', $r->sentHeaders !== null && hasHeaders($sent, CSP_PDF)
		&& ($r->sentHeaders['Content-Length'] ?? null) === [(string)strlen($pdfBody)] && ($r->sentHeaders['Content-Type'] ?? null) === ['application/pdf']);
	check('PDF: file sent as it is, nothing kept in the content of the response', $out === $pdfBody && $r->content === '');
	[$r, $out] = $jobFile($outside);
	check('PDF: file_path outside the temporary directory: 404, nothing sent', $r->code === 404 && $out === '' && ($r->json()['error']['code'] ?? '') === 'NOT_FOUND', $r->content);
	[$r, $out] = $jobFile($pdfDir . '/link.pdf');
	check('PDF: link of the temporary directory to a file outside: 404 (realpath)', $r->code === 404 && $out === '');
	[$r, $out] = $jobFile($pdfDir . '/../' . basename($pdfDir) . '/../' . basename($outside));
	check('PDF: path climbing out of the temporary directory: 404', $r->code === 404 && $out === '');
	// file removed between the check and the opening (purge running in another process)
	$gone = $pdfDir . '/' . str_repeat('b', 32) . '.pdf';
	file_put_contents($gone, $pdfBody);
	Http::$beforeOpen = static function (string $p): void {
		@unlink($p);
	};
	try {
		[$r, $out] = $jobFile($gone);
	} finally {
		Http::$beforeOpen = null;
	}
	check('PDF removed before its opening: 410 JOB_EXPIRED in JSON, nothing sent, no header of the PDF', $r->code === 410 && ($r->json()['error']['code'] ?? '') === 'JOB_EXPIRED'
		&& $out === '' && $r->sentHeaders === null && $r->header('Content-Length') === null && $r->header('Content-Disposition') === null
		&& $r->header('Content-Type') === 'application/json; charset=utf-8' && hasHeaders($r, CSP_DATA), $r->code . ' ' . $r->content . json_encode($r->headers));
} finally {
	Plugin::$tempOverride = null;
	exec('rm -rf ' . escapeshellarg($pdfDir));
	@unlink($outside);
}
check('PDF: witness files removed', !file_exists($pdfDir) && !file_exists($outside));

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

// ------------------------------------------------------------------ security plan, lot B
use LabelStudio\Exposure;
use LabelStudio\RateLimit;
use LabelStudio\Settings;
use LabelStudio\TemplateStore;

/** Follows the token chain of the answers: the token for the next POST. */
$next = static fn (StubResponse $r): string => (string)$r->header('X-CSRF-Token');
/** 429 RATE_LIMITED with Retry-After equal to details.retryAfter, new token in the header and in meta. */
$limited = static function (StubResponse $r, string $sent): bool {
	$j = $r->json();
	$wait = $j['error']['details']['retryAfter'] ?? null;
	return $r->code === 429 && ($j['error']['code'] ?? '') === 'RATE_LIMITED' && is_int($wait) && $wait >= 1
		&& $r->header('Retry-After') === (string)$wait && is_string($r->header('X-CSRF-Token')) && $r->header('X-CSRF-Token') !== $sent
		&& ($j['meta']['csrfToken'] ?? null) === $r->header('X-CSRF-Token') && hasHeaders($r, CSP_DATA);
};
RateLimit::$now = 1_800_000_000; // start of a minute: the window does not change during the tests

// 1.2: the path of wkhtmltopdf is no longer a setting; a value left in the table is ignored and reported
$tok = caGenerateCSRFToken();
$r = api('SettingsSave', 'POST', $tok, [], json_encode(['wkhtmltopdfPath' => '/usr/bin/wkhtmltopdf']));
$errs = $r->json()['error']['details']['errors'] ?? [];
check('SettingsSave wkhtmltopdfPath: 422, refused (configuration file only)', $r->code === 422 && ($errs[0]['path'] ?? '') === '/wkhtmltopdfPath', $r->content);
$r = api('Settings', 'GET');
check('Settings: no wkhtmltopdfPath', $r->code === 200 && !array_key_exists('wkhtmltopdfPath', (array)($r->json()['data'] ?? [])), $r->content);
Schema::$tables = ['labelstudio_settings'];
$GLOBALS['SQL'] = [];
Schema::$db = new class {
	public function query($sql, $params = [])
	{
		$GLOBALS['SQL'][] = $sql . ' ' . json_encode($params);
		return new class {
			private array $rows = [['setting_key' => 'wkhtmltopdfPath', 'value' => '"/var/www/upload/wkhtmltopdf"'], ['setting_key' => 'openMode', 'value' => '"tab"']];
			private ?array $row = null;
			public function nextRow(): bool
			{
				$this->row = array_shift($this->rows);
				return $this->row !== null;
			}
			public function get($k)
			{
				return $this->row[$k] ?? null;
			}
		};
	}
};
Settings::reset();
check('legacy setting in the table: read as ignored, other settings kept', Settings::legacyEnginePath() === '/var/www/upload/wkhtmltopdf'
	&& Settings::get('openMode') === 'tab' && !array_key_exists('wkhtmltopdfPath', Settings::all()));
$r = api('Settings', 'GET');
$GLOBALS['SQL'] = [];
$r = api('SettingsSave', 'POST', caGenerateCSRFToken(), [], json_encode(['openMode' => 'iframe']));
check('legacy setting: removed by the next saving of an administrator (point 7)', $r->code === 200
	&& (bool)array_filter($GLOBALS['SQL'], static fn (string $q): bool => str_starts_with($q, 'DELETE FROM labelstudio_settings WHERE setting_key = ?') && str_contains($q, 'wkhtmltopdfPath')), $r->content . json_encode($GLOBALS['SQL']));
Schema::$tables = [];
Schema::$db = null;
Settings::reset();

// 1.6: read actions limited per user and per minute, after the CSRF check, with the new token
Plugin::$confOverride = ['max_reads_per_minute' => '10'];
$tok = caGenerateCSRFToken();
$codes = [];
for ($i = 0; $i < 10; $i++) {
	$r = api('Records', 'POST', $tok);
	$codes[] = $r->code;
	$tok = $next($r);
}
check('Records: 10 calls in the minute pass the limit (400: empty body)', array_unique($codes) === [400], json_encode($codes));
$sent = $tok;
$r = api('Records', 'POST', $sent);
check('Records 11th call: 429 RATE_LIMITED, Retry-After, new token', $limited($r, $sent), $r->code . ' ' . $r->content . ' ' . json_encode($r->headers));
$r2 = api('Records', 'POST', $sent);
check('Records, replayed token while limited: 403 CSRF_INVALID first, no new token', $r2->code === 403 && ($r2->json()['error']['code'] ?? '') === 'CSRF_INVALID' && $r2->header('X-CSRF-Token') === null);
$r = api('Records', 'POST', $next($r), [], null, new OtherUser());
check('Records, another user: own counter (400, not 429)', $r->code === 400, $r->content);
$r = api('Selection', 'POST', $next($r));
check('Selection: own counter per action (not 429)', $r->code !== 429, $r->content);
for ($i = 0, $tok = $next($r); $i < 11; $i++) {
	$r = api('FieldPreview', 'POST', $tok);
	$tok = $next($r);
}
check('FieldPreview limited too', $limited($r, ''), $r->content);
Plugin::$confOverride = ['max_reads_per_minute' => '5'];
$r = api('Selection', 'POST', $tok);
check('limit below the minimum of 10: default bounds kept (not 429)', $r->code !== 429);
Plugin::$confOverride = null;

// 1.6: PDF jobs, quota of jobs queued or running, creations per minute, synchronous mode limited to its own job
TemplateStore::$row = ['template_id' => 5, 'revision' => 1, 'name' => 'Essai', 'table_num' => 57,
	'json' => json_encode(LabelStudio\Print\Document::selftestDocument()['template'])];
$job = json_encode(['table' => 'ca_objects', 'ids' => [1, 2], 'templateId' => 5, 'purpose' => 'print']);
$tok = $next($r);
Jobs::$active = 3;
Jobs::$calls = [];
$sent = $tok;
$r = api('Jobs', 'POST', $sent, [], $job);
check('Jobs with 3 jobs queued or running: 429, Retry-After, new token, nothing created', $limited($r, $sent) && Jobs::$calls === []
	&& str_contains((string)($r->json()['error']['message'] ?? ''), '3'), $r->content);
Jobs::$active = 0;
$r = api('Jobs', 'POST', $next($r), [], $job);
check('Jobs: job created and processed in the request (synchronous, small)', $r->code === 200 && Jobs::$calls === ['create', 'runOwn:' . array_key_last(Jobs::$rows)], $r->code . ' ' . $r->content . ' ' . json_encode(Jobs::$calls));
check('Jobs synchronous: only its own job, never the queue of the others', !in_array('runQueue', Jobs::$calls, true));
Plugin::$confOverride = ['max_jobs_per_minute' => '2'];
$r = api('Jobs', 'POST', $next($r), [], $job);
check('Jobs: second creation of the minute accepted', $r->code === 200, $r->content);
$sent = $next($r);
$r = api('Jobs', 'POST', $sent, [], $job);
check('Jobs: third creation of the minute (limit 2): 429 with the new token', $limited($r, $sent) && count(array_keys(Jobs::$calls, 'create', true)) === 2, $r->content);
$r = api('Jobs', 'POST', $next($r), [], $job, new OtherUser());
check('Jobs: another user is not limited by these creations', $r->code === 200, $r->content);
Plugin::$confOverride = null;

// 1.6, no cron: three previews at once with maxConcurrentJobs = 2 (A and B rendering in other processes, C waits)
$preview = json_encode(['table' => 'ca_objects', 'ids' => [1], 'templateId' => 5, 'purpose' => 'preview']);
$lastKey = static fn (): string => (string)array_key_last(Jobs::$rows);
foreach ([false => 'mod_php', true => 'PHP-FPM'] as $fastcgi => $mode) {
	Jobs::$fastcgi = (bool)$fastcgi;
	Jobs::$busy = 2;
	Jobs::$calls = [];
	$r = api('Jobs', 'POST', caGenerateCSRFToken(), [], $preview);
	$c = $lastKey();
	check("$mode: preview C while A and B render: 200, C queued, nothing else rendered in the request", $r->code === 200 && Jobs::$rows[$c]['status'] === 'queued'
		&& !in_array('runQueue', Jobs::$calls, true), $r->content . ' ' . json_encode(Jobs::$calls));
	check("$mode: the queue of C is taken after the answer (PHP-FPM) or by its owner's follow-up (mod_php)",
		$fastcgi ? in_array('continueAfterResponse', Jobs::$calls, true) : !in_array('continueAfterResponse', Jobs::$calls, true));
	// A and B are done; D (another user) prints: only D is rendered before its answer, never C
	Jobs::$busy = 0;
	Jobs::$calls = [];
	$r = api('Jobs', 'POST', caGenerateCSRFToken(), [], $preview, new OtherUser());
	$d = $lastKey();
	check("$mode: D (another user) rendered, C not rendered in the request of D", $r->code === 200 && Jobs::$rows[$d]['status'] === 'done' && Jobs::$rows[$c]['status'] === 'queued'
		&& !in_array('runOwn:' . $c, Jobs::$calls, true));
	check("$mode: queue not empty after D: continued after the answer of D only with PHP-FPM", (bool)$fastcgi === in_array('continueAfterResponse', Jobs::$calls, true));
	// follow-up of C by another user: 404, C not touched
	Jobs::$calls = [];
	$r = api('Job', 'GET', null, ['id' => $c], null, new OtherUser());
	check("$mode: follow-up of C by another user: 404, nothing run", $r->code === 404 && Jobs::$calls === []);
	// follow-up of C by its owner
	$r = api('Job', 'GET', null, ['id' => $c]);
	if ($fastcgi) {
		check("$mode: follow-up of C: still queued in the answer, queue processed after it", $r->code === 200 && ($r->json()['data']['status'] ?? '') === 'queued'
			&& Jobs::$calls === ['continueAfterResponse']);
		Jobs::$rows[$c]['status'] = 'done';
	} else {
		check("$mode: follow-up of C by its owner renders C, without cron", $r->code === 200 && ($r->json()['data']['status'] ?? '') === 'done' && Jobs::$calls === ['runOwn:' . $c], $r->content);
	}
}
Jobs::$fastcgi = false;

// wkhtmltopdf removed (or refused) since the last check: POST Jobs answers 503 ENGINE_MISSING, with the new token,
// before the quotas and without creating anything; neither the path nor the reason reach the user
Jobs::$calls = [];
Engine::$missingCalls = [];
Engine::$missing = 'missing or not a regular file';
$sent = caGenerateCSRFToken();
$r = api('Jobs', 'POST', $sent, [], $job);
$newToken = $r->header('X-CSRF-Token');
check('engine removed: POST Jobs answers 503 ENGINE_MISSING', $r->code === 503 && ($r->json()['error']['code'] ?? '') === 'ENGINE_MISSING' && Engine::$missingCalls === ['create'], $r->code . ' ' . $r->content);
check('engine removed: new CSRF token in the error answer', is_string($newToken) && $newToken !== $sent && ($r->json()['meta']['csrfToken'] ?? null) === $newToken);
check('engine removed: nothing created, nothing rendered', Jobs::$calls === [], json_encode(Jobs::$calls));
check('engine removed: message for the user, without path or reason', ($r->json()['error']['message'] ?? '') === LabelStudio\I18n::t('error.ENGINE_MISSING')
	&& !str_contains($r->content, '/usr/') && !str_contains($r->content, 'wkhtmltopdf_path') && !str_contains($r->content, 'regular file') && !isset($r->json()['error']['details']), $r->content);
Engine::$missing = null;
$r = api('Jobs', 'POST', (string)$newToken, [], $job);
check('engine back: POST Jobs accepted again with the renewed token', $r->code === 200, $r->content);
TemplateStore::$row = null;

// 1.5: direct exposure of the files, with a simulated HTTP client
$I18nWarm = LabelStudio\I18n::t('exposure.reason.exposed');
$base = sys_get_temp_dir() . '/labelstudio-exposure-' . bin2hex(random_bytes(4));
$outsideTmp = $base . '-outside/tmp';
mkdir($base . '/app/plugins/labelStudio/fonts', 0700, true);
mkdir($outsideTmp, 0700, true);
file_put_contents($base . '/app/plugins/labelStudio/fonts/fonts.json', '{}');
// app/tmp: a link to a directory outside the web root, which the web server may still serve (FollowSymLinks, nginx)
symlink($outsideTmp, $base . '/app/tmp');
define('__CA_BASE_DIR__', $base);
$asked = [];
$answers = [];
Exposure::$client = static function (string $url, string $host, float $timeout) use (&$asked, &$answers): ?int {
	$witness = glob($GLOBALS['EXPO_TMP'] . '/exposure-*.pdf') ?: [];
	$asked[] = ['url' => $url, 'host' => $host, 'timeout' => $timeout, 'witness' => count($witness)];
	if (str_ends_with($url, '/index.php')) {
		return $answers['positive'] ?? 302;
	}
	return str_contains($url, '/app/tmp/') ? $answers['temp'] : $answers['plugin'];
};
$GLOBALS['EXPO_TMP'] = $base . '/app/tmp/labelstudio';
$_SERVER['SERVER_ADDR'] = '10.1.2.3';
$_SERVER['SERVER_PORT'] = '80';
$_SERVER['HTTP_HOST'] = 'ca.example';
Plugin::$dirOverride = $base . '/app/plugins/labelStudio';
Plugin::$tempOverride = $base . '/app/tmp/labelstudio';
try {
	$answers = ['plugin' => 403, 'temp' => 404];
	$x = Exposure::check();
	check('exposure 403/404 with the positive witness answering: protected', $x['state'] === 'protected' && $x['reason'] === null, json_encode($x));
	check('exposure: positive witness first, own address, port 80, Host of the site, short delay', ($asked[0]['url'] ?? '') === 'http://10.1.2.3:80/index.php'
		&& ($asked[1]['url'] ?? '') === 'http://10.1.2.3:80/app/plugins/labelStudio/fonts/fonts.json'
		&& $asked[1]['host'] === 'ca.example' && $asked[1]['timeout'] <= 5 && (bool)preg_match('#^http://10\.1\.2\.3:80/app/tmp/labelstudio/exposure-[0-9a-f]{16}\.pdf$#', $asked[2]['url'] ?? ''), json_encode($asked));
	check('exposure: temporary directory linked out of the web root still asked through its address', count($asked) === 3 && str_contains($asked[2]['url'] ?? '', '/app/tmp/labelstudio/'));
	check('exposure: witness present during the request, removed after', ($asked[2]['witness'] ?? 0) === 1 && !glob($outsideTmp . '/labelstudio/exposure-*'));
	check('exposure: addresses to check from outside given (curl)', ($x['paths'] ?? []) === ['plugin' => '/app/plugins/labelStudio/fonts/fonts.json', 'temp' => '/app/tmp/labelstudio/index.html']);
	check('exposure: temporary directory protected by its .htaccess', is_file($base . '/app/tmp/labelstudio/.htaccess'));
	foreach ([404 => 'the page of Providence missing (404)', null => 'no answer from the page of Providence', 500 => 'server error on the page of Providence'] as $status => $label) {
		$answers = ['positive' => $status === 0 ? null : $status, 'plugin' => 404, 'temp' => 404];
		$x = Exposure::check();
		check('exposure: 404 everywhere but ' . $label . ': unverified, never protected', $x['state'] === 'unverified', json_encode($x));
	}
	$answers = ['positive' => null, 'plugin' => 200, 'temp' => 404];
	check('exposure: a file served is exposed even without the positive witness', Exposure::check()['state'] === 'exposed');
	$answers = ['plugin' => 200, 'temp' => 404];
	check('exposure: a file of the plugin served (200): exposed', Exposure::check()['state'] === 'exposed');
	$answers = ['plugin' => 404, 'temp' => 200];
	check('exposure: a witness of the temporary directory served (200): exposed', Exposure::check()['state'] === 'exposed');
	$answers = ['plugin' => 404, 'temp' => 302];
	check('exposure: redirection not followed: unverified', Exposure::check()['state'] === 'unverified');
	$answers = ['plugin' => null, 'temp' => 404];
	check('exposure: no answer: unverified (never protected)', Exposure::check()['state'] === 'unverified');
	$answers = ['plugin' => 500, 'temp' => 404];
	check('exposure: server error: unverified', Exposure::check()['state'] === 'unverified');
	check('exposure: last result kept in the cache (state without check)', Exposure::state(false)['state'] === 'unverified');
	$asked = [];
	$_SERVER['HTTP_HOST'] = 'attacker.internal:22';
	$_SERVER['SERVER_PORT'] = '80';
	$answers = ['plugin' => 404, 'temp' => 404];
	Exposure::check();
	check('exposure: a forged Host never changes the address or the port asked (no request forgery)', $asked && !array_filter($asked, static fn ($a) => !str_starts_with($a['url'], 'http://10.1.2.3:80/')));
	// port: SERVER_PORT may come from the Host header (Apache, UseCanonicalName Off): never a port of the request
	foreach (['8080' => 'other port', '22' => 'port of another service'] as $port => $label) {
		$asked = [];
		$_SERVER['SERVER_PORT'] = $port;
		$x = Exposure::check();
		check('exposure: SERVER_PORT ' . $port . ' (' . $label . '): unverified, no request', $x['state'] === 'unverified' && $asked === [], json_encode($asked));
	}
	$asked = [];
	$_SERVER['SERVER_PORT'] = '443';
	$_SERVER['HTTPS'] = 'on';
	$_SERVER['HTTP_HOST'] = 'ca.example';
	Exposure::check();
	check('exposure: HTTPS on port 443', str_starts_with($asked[0]['url'] ?? '', 'https://10.1.2.3:443/'));
	unset($_SERVER['HTTPS']);
	$_SERVER['SERVER_PORT'] = '80';
	foreach (["ca.example\n" => 'final line break (D modifier)', 'evil.example/x?' => 'path', 'a b' => 'space'] as $host => $label) {
		$asked = [];
		$_SERVER['HTTP_HOST'] = $host;
		$x = Exposure::check();
		check('exposure: invalid Host (' . $label . '): unverified, no request', $x['state'] === 'unverified' && $asked === []);
	}
	$_SERVER['HTTP_HOST'] = 'ca.example';
	unset($_SERVER['SERVER_ADDR']);
	$x = Exposure::check();
	check('exposure: address of the server unknown (command line): unverified, no request', $x['state'] === 'unverified' && $asked === []);
	$_SERVER['SERVER_ADDR'] = 'evil.example';
	Exposure::check();
	check('exposure: SERVER_ADDR not an IP address: no request', $asked === []);
	foreach ([401 => 'protected', 410 => 'protected', 204 => 'exposed', 301 => 'unverified', 503 => 'unverified'] as $status => $state) {
		check("exposure: HTTP $status -> $state", Exposure::classify($status) === $state);
	}
	// EngineCheck: engine checked again and exposure checked again, in the same answer
	$_SERVER['SERVER_ADDR'] = '10.1.2.3';
	$answers = ['plugin' => 200, 'temp' => 403];
	$r = api('EngineCheck', 'POST', caGenerateCSRFToken());
	check('EngineCheck: exposure in the answer (exposed)', $r->code === 200 && ($r->json()['data']['exposure']['state'] ?? '') === 'exposed', $r->content);
	$r = api('Status', 'GET');
	check('Status (configure): last exposure, without a request', ($r->json()['data']['exposure']['state'] ?? '') === 'exposed');
} finally {
	Plugin::$dirOverride = null;
	Plugin::$tempOverride = null;
	Exposure::$client = null;
	unset($_SERVER['SERVER_ADDR'], $_SERVER['SERVER_PORT'], $_SERVER['HTTP_HOST'], $_SERVER['HTTPS']);
	exec('rm -rf ' . escapeshellarg($base) . ' ' . escapeshellarg($base . '-outside'));
}
check('exposure: witness files removed', !file_exists($base) && !file_exists($base . '-outside'));


// ------------------------------------------------------------------ security plan, lot C
/** Account without any role action of the plugin (print right only). */
class PrintOnlyUser extends ca_users
{
	public function getPrimaryKey()
	{
		return 9;
	}

	public function canDoAction($action)
	{
		return false;
	}
}

/** POST of the API as a browser sends it, with the headers given; returns the response. */
$direct = static function (string $action, string $token, array $server, ?string $body = null): StubResponse {
	foreach (['HTTP_ORIGIN', 'HTTP_SEC_FETCH_SITE', 'HTTP_X_FORWARDED_PROTO', 'REMOTE_ADDR', 'HTTP_HOST', 'HTTPS'] as $k) {
		unset($_SERVER[$k]);
	}
	$_SERVER['CONTENT_TYPE'] = 'application/json';
	$_SERVER['HTTP_X_CSRF_TOKEN'] = $token;
	foreach ($server as $k => $v) {
		if ($v === null) {
			unset($_SERVER[$k]);
		} else {
			$_SERVER[$k] = $v;
		}
	}
	Http::$lastRaw = null;
	Http::$inputOverride = $body;
	$resp = new StubResponse();
	(new LsApiController(new StubRequest('POST'), $resp))->{$action}();
	Http::$inputOverride = null;
	foreach (['HTTP_ORIGIN', 'HTTP_SEC_FETCH_SITE', 'HTTP_X_FORWARDED_PROTO', 'REMOTE_ADDR', 'HTTP_HOST', 'HTTPS'] as $k) {
		unset($_SERVER[$k]);
	}
	return $resp;
};
$codeOf = static fn (StubResponse $r): string => (string)($r->json()['error']['code'] ?? '');

// 2.5: Content-Type: application/json required, checked before the token (a refused request never spends it)
foreach (['no Content-Type' => null, 'text/plain' => 'text/plain', 'form' => 'application/x-www-form-urlencoded', 'multipart' => 'multipart/form-data; boundary=x'] as $label => $type) {
	$tok = caGenerateCSRFToken();
	$r = api('EngineCheck', 'POST', $tok, [], '{}', null, $type);
	check('2.5 POST with ' . $label . ': 415 UNSUPPORTED_MEDIA_TYPE, JSON headers, no new token', $r->code === 415 && $codeOf($r) === 'UNSUPPORTED_MEDIA_TYPE'
		&& hasHeaders($r, CSP_DATA) && $r->header('X-CSRF-Token') === null && !isset($r->json()['meta']), $r->code . ' ' . $r->content);
	check('2.5 POST with ' . $label . ': token not spent, body not read', !isset($CSRF['used'][$tok]) && Http::$lastRaw === null);
	$r = api('EngineCheck', 'POST', $tok);
	check('2.5 the same token sent again as JSON: accepted (200)', $r->code === 200, $r->content);
}
$r = api('EngineCheck', 'POST', caGenerateCSRFToken(), [], null, null, 'application/json; charset=utf-8');
check('2.5 application/json; charset=utf-8 accepted', $r->code === 200);
$spent = caGenerateCSRFToken();
api('EngineCheck', 'POST', $spent);
$r = api('EngineCheck', 'POST', $spent, [], null, null, 'text/plain');
check('2.5 order: the type is checked first (415 even with a spent token)', $r->code === 415);
// 2.5: Sec-Fetch-Site
$tok = caGenerateCSRFToken();
$r = $direct('EngineCheck', $tok, ['HTTP_SEC_FETCH_SITE' => 'cross-site']);
check('2.5 Sec-Fetch-Site: cross-site: 403 CSRF_INVALID, token not spent', $r->code === 403 && $codeOf($r) === 'CSRF_INVALID' && !isset($CSRF['used'][$tok]) && $r->header('X-CSRF-Token') === null);
$r = $direct('EngineCheck', $tok, ['HTTP_SEC_FETCH_SITE' => 'same-origin']);
check('2.5 Sec-Fetch-Site: same-origin accepted', $r->code === 200, $r->content);
$r = $direct('EngineCheck', caGenerateCSRFToken(), []);
check('2.5 no Sec-Fetch-Site (older browser, curl): accepted', $r->code === 200);
// 2.5: X-Forwarded-Proto trusted behind a declared proxy only
$behind = ['HTTP_HOST' => 'ca.example', 'HTTP_ORIGIN' => 'https://ca.example', 'HTTP_X_FORWARDED_PROTO' => 'https', 'REMOTE_ADDR' => '10.0.0.9'];
Plugin::$confOverride = [];
// event log of these tests: without the Eventlog class of Providence, EventLog falls back to caLogEvent()
if (!function_exists('caLogEvent')) {
	function caLogEvent($code, $message, $source)
	{
		$GLOBALS['CU_LOG'][] = $code . ' ' . $message;
		return true;
	}
}
$GLOBALS['CU_LOG'] = [];
$proxyLogs = static fn (): int => count(array_filter($GLOBALS['CU_LOG'], static fn (string $m): bool => str_contains($m, '[proxy.undeclared]')));
Http::$proxyNoted = false;
CompositeCache::$data = [];
// undeclared proxy ending HTTPS: Origin https://<same host> accepted for the comparison of origins only
$r = $direct('EngineCheck', caGenerateCSRFToken(), $behind);
check('2.5 Origin https://same host behind an undeclared proxy: accepted (200)', $r->code === 200, $r->content);
check('2.5 undeclared proxy: written once to the event log', $proxyLogs() === 1, json_encode($GLOBALS['CU_LOG']));
$r = $direct('EngineCheck', caGenerateCSRFToken(), $behind);
check('2.5 undeclared proxy: not written again', $r->code === 200 && $proxyLogs() === 1);
$tok = caGenerateCSRFToken();
$r = $direct('EngineCheck', $tok, ['HTTP_ORIGIN' => 'https://evil.example'] + $behind);
check('2.5 undeclared proxy, Origin of another site: 403 CSRF_INVALID, token not spent', $r->code === 403 && $codeOf($r) === 'CSRF_INVALID' && !isset($CSRF['used'][$tok]));
$r = $direct('EngineCheck', caGenerateCSRFToken(), ['HTTP_ORIGIN' => 'https://ca.example.evil.example'] + $behind);
check('2.5 undeclared proxy, Origin of a longer host: 403', $r->code === 403);
$r = $direct('EngineCheck', caGenerateCSRFToken(), ['HTTP_HOST' => 'evil.example/x'] + ['HTTP_ORIGIN' => 'https://evil.example/x'] + $behind);
check('2.5 invalid Host header: the https://Host origin is not accepted', $r->code === 403);
check('2.5 siteOrigin still ignores X-Forwarded-Proto of an undeclared address', (static function (): bool {
	$_SERVER['HTTP_HOST'] = 'ca.example';
	$_SERVER['HTTP_X_FORWARDED_PROTO'] = 'https';
	$_SERVER['REMOTE_ADDR'] = '10.0.0.9';
	$ok = Http::siteOrigin() === 'http://ca.example';
	unset($_SERVER['HTTP_HOST'], $_SERVER['HTTP_X_FORWARDED_PROTO'], $_SERVER['REMOTE_ADDR']);
	return $ok;
})());
Plugin::$confOverride = ['trusted_proxies' => '10.0.0.9'];
$r = $direct('EngineCheck', caGenerateCSRFToken(), $behind);
check('2.5 Origin https behind the proxy of trusted_proxies: 200', $r->code === 200, $r->content);
$r = $direct('EngineCheck', caGenerateCSRFToken(), ['HTTP_ORIGIN' => 'https://evil.example', 'REMOTE_ADDR' => '203.0.113.7'] + $behind);
check('2.5 declared proxy, Origin of another site: 403', $r->code === 403);
Plugin::$confOverride = null;

// 2.1: Status and start-up data: versions, migrations and warnings for the configure right only
Schema::$state = ['state' => 'ok', 'version' => 1, 'latest' => 1, 'pending' => [], 'missingTables' => [],
	'applied' => [['version' => 1, 'name' => 'initial', 'appliedOn' => '2026-12-01T10:00:00+01:00']], 'warnings' => ['Migration 001 modified after application']];
$r = api('Status', 'GET', null, [], null, new PrintOnlyUser());
$data = (array)($r->json()['data'] ?? []);
check('2.1 Status without configure: no Providence or PHP version', $r->code === 200 && !array_key_exists('providence', $data)
	&& !str_contains($r->content, PHP_VERSION) && !str_contains($r->content, '2.0.8'), $r->content);
check('2.1 Status without configure: state of the schema only (no migrations, no warnings), no plugin version', ($data['schema'] ?? null) === ['state' => 'ok']
	&& array_key_exists('pluginVersion', $data) && $data['pluginVersion'] === null && !str_contains($r->content, Plugin::VERSION) && !str_contains($r->content, 'modified after'), $r->content);
check('2.1 Status without configure: rights, settings, limits and token kept', ($data['rights']['configure'] ?? true) === false && isset($data['settings']['dateFormat'], $data['limits'], $data['csrfToken']));
$r = api('Status', 'GET');
$data = (array)($r->json()['data'] ?? []);
check('2.1 Status with configure: versions, migrations and warnings', ($data['providence']['php'] ?? '') === PHP_VERSION && ($data['providence']['version'] ?? '') === '2.0.8'
	&& ($data['pluginVersion'] ?? '') === Plugin::VERSION && ($data['schema']['warnings'] ?? []) === ['Migration 001 modified after application'] && isset($data['schema']['applied']), $r->content);
if (is_file(Plugin::path('ui/dist/.vite/manifest.json'))) {
	$resp = new StubResponse();
	$req = new StubRequest('GET', ['route' => 'imprimer']);
	$req->user = new PrintOnlyUser();
	(new LsHostController($req, $resp))->Index();
	preg_match('#id="labelstudio-boot">(.*?)</script>#s', $resp->content, $m);
	$boot = (array)json_decode($m[1] ?? '', true);
	check('2.1 start-up data of the application without configure: state only, no version', $resp->code === 200 && ($boot['schema'] ?? null) === ['state' => 'ok']
		&& !array_key_exists('providence', $boot) && array_key_exists('pluginVersion', $boot) && $boot['pluginVersion'] === null && !str_contains($resp->content, PHP_VERSION), substr($resp->content, 0, 300));
}
$html = (string)$call('fallbackPage', [['csrfToken' => 'abc', 'apiBase' => '/index.php/labelStudio/LsApi', 'schema' => ['state' => 'ok'], 'rights' => ['configure' => false], 'engine' => ['state' => 'ok']]]);
check('2.1 fallback page without configure: no schema version, no engine', !str_contains($html, 'labelstudio-schema-ok') && !str_contains($html, 'labelstudio-engine') && str_contains($html, 'labelstudio-result'), $html);
Schema::$state = ['state' => 'ok', 'version' => 1, 'latest' => 1, 'pending' => [], 'missingTables' => [], 'applied' => [], 'warnings' => []];

// 2.4: failure of a migration: generic message and request identifier, no message of the database
Schema::$migrateError = "Migration 001_initial: SQLSTATE[42000]: You have an error in your SQL syntax near 'labelstudio_secret' at line 1";
$r = api('Migrate', 'POST', caGenerateCSRFToken(), [], '{"target":1}');
$err = (array)($r->json()['error'] ?? []);
check('2.4 Migrate failed: 500 INTERNAL_ERROR, nothing of the database in the answer', $r->code === 500 && ($err['code'] ?? '') === 'INTERNAL_ERROR'
	&& !str_contains($r->content, 'SQLSTATE') && !str_contains($r->content, 'labelstudio_secret'), $r->content);
check('2.4 Migrate failed: requestId in the error and in the message', is_string($err['requestId'] ?? null) && $err['requestId'] !== '' && str_contains((string)($err['message'] ?? ''), $err['requestId']), $r->content);
Schema::$migrateError = null;

// 2.3: settings out of the bounds refused; a value of the table out of the pattern gives the default
$r = api('SettingsSave', 'POST', caGenerateCSRFToken(), [], json_encode(['jobMemoryLimit' => '4G', 'dateFormat' => '<img src=x>']));
$paths = array_column((array)($r->json()['error']['details']['errors'] ?? []), 'path');
check('2.3 SettingsSave jobMemoryLimit 4G and dateFormat with HTML: 422 for both', $r->code === 422 && in_array('/jobMemoryLimit', $paths, true) && in_array('/dateFormat', $paths, true), $r->content);
Schema::$tables = ['labelstudio_settings'];
Schema::$db = new class {
	public function query($sql, $params = [])
	{
		return new class {
			private array $rows = [['setting_key' => 'jobMemoryLimit', 'value' => '"8G"'], ['setting_key' => 'dateFormat', 'value' => '"<script>alert(1)</script>yyyy"'],
				['setting_key' => 'openMode', 'value' => '"tab"']];
			private ?array $row = null;
			public function nextRow(): bool
			{
				$this->row = array_shift($this->rows);
				return $this->row !== null;
			}
			public function get($k)
			{
				return $this->row[$k] ?? null;
			}
		};
	}
};
Settings::reset();
check('2.3 jobMemoryLimit of the table out of the bounds (8G): default 1024M', Settings::get('jobMemoryLimit') === '1024M' && Settings::get('openMode') === 'tab');
check('2.3 dateFormat of the table out of the pattern: default, date of the day without HTML', Settings::get('dateFormat') === 'dd/MM/yyyy'
	&& LsApiController::formatToday((string)Settings::get('dateFormat')) === date('d/m/Y'));
$r = api('Status', 'GET', null, [], null, new PrintOnlyUser());
check('2.3 Status: dateFormat published to the interface is the default', ($r->json()['data']['settings']['dateFormat'] ?? '') === 'dd/MM/yyyy');
Schema::$tables = [];
Schema::$db = null;
Settings::reset();

// guard of the whole file: the getParameter() of the core was never called by the controllers
check('getParameter() of the core never called, in any test', StubRequest::$getParameterCalls === 0, (string)StubRequest::$getParameterCalls);

echo "\n$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
