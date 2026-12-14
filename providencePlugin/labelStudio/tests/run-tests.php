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
 * Unit tests of lot L1, on the command line, without Providence:
 *   php tests/run-tests.php [path of wkhtmltopdf]
 * Grid (grid-cases.json), splitting of migrations, event log, settings,
 * return paths, wkhtmltopdf candidates, call options, real rendering
 * with the rendering engine (render.js or stub).
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\EventLog;
use LabelStudio\Http;
use LabelStudio\Plugin;
use LabelStudio\Schema;
use LabelStudio\Settings;
use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

$fails = 0;
$count = 0;
function check(string $name, bool $ok): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'FAIL  ') . $name . "\n";
}

// grid
$cases = json_decode((string)file_get_contents(__DIR__ . '/fixtures/grid-cases.json'), true);
foreach ($cases['cases'] as $c) {
	$l = SheetGrid::layout($c['sheet'], $c['label']);
	$n = SheetGrid::count($c['sheet'], $c['label'], $c['records']);
	$e = $c['expect'];
	check('grid: ' . $c['name'], $l['cols'] === $e['cols'] && $l['rows'] === $e['rows'] && $n['perPage'] === $e['perPage'] && $n['pages'] === $e['pages'] && $n['labels'] === $e['labels']);
}

// migrations
$sql = (string)file_get_contents(Plugin::path('migrations/001_initial.sql'));
$stmts = Schema::splitSql($sql);
check('001_initial.sql: 6 CREATE TABLE statements', count($stmts) === 6 && count(array_filter($stmts, fn ($s) => str_starts_with($s, 'CREATE TABLE IF NOT EXISTS'))) === 6);
check('no foreign key', stripos($sql, 'FOREIGN KEY') === false);
check('migrations numbered from 001', array_column(Schema::migrations(), 'version') === range(1, Schema::latest()));

// event log
$msg = EventLog::format('print.server', 'test <b>&', ['x' => str_repeat('é', 3000), 'a' => '<script>']);
check('event log: 2,000 characters at most', mb_strlen($msg) <= 2000);
check('event log: final JSON extractable and valid', (bool)preg_match('/\{.*\}$/', $msg, $m) && is_array(json_decode($m[0], true)));
check('event log: < > & encoded in the JSON', !str_contains($m[0], '<') && !str_contains($m[0], '>'));
check('event log: [event] prefix', str_starts_with($msg, '[print.server] '));

// settings
check('settings: defaults valid', !array_filter(array_map(fn ($k) => Settings::validate($k, Settings::defaults()[$k]), array_keys(Settings::defaults()))));
check('settings: relative path refused', (bool)Settings::validate('wkhtmltopdfPath', 'bin/wkhtmltopdf'));
check('settings: pdfTimeoutSeconds bound', (bool)Settings::validate('pdfTimeoutSeconds', 5000));
check('settings: unknown key refused', (bool)Settings::validate('inconnu', 1));

// return paths
check('return: local path accepted', Http::safeReturnPath('/index.php/find/SearchObjects/Index') !== null);
check('return: //host refused', Http::safeReturnPath('//evil.example/x') === null);
check('return: https:// refused', Http::safeReturnPath('https://evil.example/') === null);

// wkhtmltopdf candidates
check('candidate: /bin/sh refused', !Engine::isValidCandidate('/bin/sh'));
check('candidate: relative path refused', !Engine::isValidCandidate('wkhtmltopdf'));
check('candidate: missing file refused', !Engine::isValidCandidate('/opt/absent/wkhtmltopdf'));

// call options
$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');
$flat = implode(' ', $args);
check('options: never --enable-local-file-access, --page-size, --orientation', !preg_match('/--enable-local-file-access|--page-size|--orientation/', $flat));
check('options: --disable-local-file-access, proxy closed, dpi 300', str_contains($flat, '--disable-local-file-access') && str_contains($flat, '--proxy http://127.0.0.1:1') && str_contains($flat, '--dpi 300'));
check('options: dimensions in mm', str_contains($flat, '--page-width 70mm --page-height 37mm'));

// open files limit: prlimit prefix without a shell, original arguments kept as they are
$limited = Wkhtmltopdf::withFileLimit($args);
check('file limit: arguments kept at the end', array_slice($limited, -count($args)) === $args);
check('file limit: no prefix, or prlimit --nofile=N: --', $limited === $args
	|| (count($limited) === count($args) + 3 && str_ends_with($limited[0], '/prlimit') && preg_match('/^--nofile=\d+:$/', $limited[1]) && $limited[2] === '--'));
check('signal: SIGSEGV named', Wkhtmltopdf::signalName(11) === 'SIGSEGV' && Wkhtmltopdf::signalName(31) === 'signal 31');
// a process killed by a signal is reported as such (the shell here is only the test victim)
if (is_executable('/bin/sh')) {
	$r = Wkhtmltopdf::run(['/bin/sh', '-c', 'kill -SEGV $$'], sys_get_temp_dir(), 5);
	check('signal: SIGSEGV read from the process status (' . $r['signal'] . ')', $r['signal'] === 11);
	$r = Wkhtmltopdf::run(['/bin/sh', '-c', 'exit 3'], sys_get_temp_dir(), 5);
	check('signal: none on a plain exit', $r['signal'] === 0 && $r['exitCode'] === 3);
}

// document
$doc = Document::selftestDocument();
$doc['records'][0]['values']['ca_objects.idno'] = '</script><script>alert(1)</script>';
$html = Document::html($doc, 'x');
check('document: a value does not close <script>', substr_count(strtolower($html), '</script>') === 3);

// security headers (plan 1.4)
$h = Http::securityHeaders(Http::CSP_PAGE, false);
check('headers: policy of the plugin pages, exact', $h['Content-Security-Policy'] === "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'");
check('headers: no opener policy on the pages opened by the launcher', !isset($h['Cross-Origin-Opener-Policy']));
$h = Http::securityHeaders(Http::CSP_DATA);
check('headers: common set', $h['X-Content-Type-Options'] === 'nosniff' && $h['Referrer-Policy'] === 'same-origin' && $h['X-XSS-Protection'] === '0'
	&& $h['Cross-Origin-Opener-Policy'] === 'same-origin' && $h['Cross-Origin-Resource-Policy'] === 'same-origin' && $h['X-Frame-Options'] === 'SAMEORIGIN'
	&& str_contains($h['Permissions-Policy'], 'camera=()') && !str_contains($h['Permissions-Policy'], '*'));
check('headers: policy of JSON and files', $h['Content-Security-Policy'] === "default-src 'none'; frame-ancestors 'self'");
check('headers: policy of PDF files', Http::CSP_PDF === "default-src 'none'; object-src 'self'; frame-ancestors 'self'");
// response of the core (index.php of Providence), then the headers of the plugin
$resp = new class {
	public array $h = [];
	public function addHeader($name, $value, $replace = false): void
	{
		if ($replace || !isset($this->h[$name])) {
			$this->h[$name] = [];
		}
		$this->h[$name][] = $value;
	}
	public function clearHeader($name): void
	{
		unset($this->h[$name]);
	}
};
$coreCsp = "script-src 'self' maps.googleapis.com  'unsafe-inline' 'unsafe-eval';";
foreach (['X-XSS-Protection' => '1; mode=block', 'X-Frame-Options' => 'SAMEORIGIN', 'X-Content-Type-Options' => 'nosniff', 'Content-Security-Policy' => $coreCsp, 'X-Content-Security-Policy' => $coreCsp] as $n => $v) {
	$resp->addHeader($n, $v);
}
Http::applySecurityHeaders($resp, Http::CSP_DATA);
check('headers: those of the core replaced, one value each', $resp->h['X-XSS-Protection'] === ['0'] && $resp->h['Content-Security-Policy'] === [Http::CSP_DATA] && count($resp->h['X-Frame-Options']) === 1);
check('headers: X-Content-Security-Policy of the core removed', !isset($resp->h['X-Content-Security-Policy']));
Http::applySecurityHeaders($resp, Http::CSP_PAGE, false);
check('headers: opener policy removed when not wanted', !isset($resp->h['Cross-Origin-Opener-Policy']));
$ext = Http::extendCorePolicy($coreCsp);
check('core policy: kept and completed', str_starts_with($ext, "script-src 'self' maps.googleapis.com  'unsafe-inline' 'unsafe-eval'; ") && str_ends_with($ext, "object-src 'none'; base-uri 'self'; frame-ancestors 'self'"));
check('core policy: directives already present left as they are', Http::extendCorePolicy("frame-ancestors 'none'; OBJECT-SRC 'self'") === "frame-ancestors 'none'; OBJECT-SRC 'self'; base-uri 'self'");
check('core policy: none in the core', Http::extendCorePolicy(null) === "object-src 'none'; base-uri 'self'; frame-ancestors 'self'");

// JSON data element (start-up data of the host page, settings of the launcher)
$data = ['a' => "</script><script>alert(1)</script><!-- ' \" &", 'u' => "é\u{2028}", 'bad' => "x\xC3"];
$el = Http::jsonScript('labelstudio-boot', $data);
$inner = (string)preg_replace('#^<script type="application/json" id="labelstudio-boot">(.*)</script>$#s', '$1', $el);
check('JSON element: one element, type application/json', str_starts_with($el, '<script type="application/json" id="labelstudio-boot">') && substr_count(strtolower($el), '</script') === 1);
check('JSON element: no < > & \' in the content (quotes of the values escaped too)', !preg_match('/[<>&\']/', $inner) && str_contains($inner, '\u0022') && str_contains($inner, '\u003C'));
$back = json_decode($inner, true);
check('JSON element: content read back (invalid UTF-8 replaced)', is_array($back) && $back['a'] === $data['a'] && $back['u'] === $data['u'] && $back['bad'] === "x\u{FFFD}");

// renewed CSRF token (plan 1.1)
$p = Http::withCsrfToken(Http::ok(['x' => 1], ['total' => 3]), 'abc');
check('CSRF: token in meta, meta kept', $p['meta'] === ['total' => 3, 'csrfToken' => 'abc'] && $p['ok'] === true);
$p = Http::withCsrfToken(['ok' => false, 'error' => ['code' => 'BAD_REQUEST']], 'abc');
check('CSRF: token in meta of an error', $p['meta'] === ['csrfToken' => 'abc'] && $p['error']['code'] === 'BAD_REQUEST');

// request parameters read without the getParameter() of the core (die() on a wrong type)
$req = new class {
	public array $sets = ['GET' => ['a' => '%2Fx', 'arr' => ['1'], 'n' => '12', 'bad' => '1e3'], 'POST' => ['a' => 'post', 'f' => '/x%20y'], 'PATH' => ['a' => 'path', 'p' => 'b%2Ec']];
	public function getParameters($methods = null): array
	{
		$out = [];
		foreach ((array)$methods as $m) {
			$out = array_merge($out, $this->sets[$m] ?? []);
		}
		return $out;
	}
};
check('param: query string first, decoded like the core', Http::param($req, 'a') === '/x');
check('param: path parameter decoded', Http::param($req, 'p') === 'b.c');
check('param: form value (POST) taken as it is', Http::param($req, 'f', Http::PARAM_MAX, ['POST']) === '/x%20y' && Http::param($req, 'a', Http::PARAM_MAX, ['POST']) === 'post');
check('param: missing, array, too long', Http::param($req, 'none') === '' && Http::param($req, 'arr') === null && Http::param($req, 'a', 1) === null);
check('intParam: digits only', Http::intParam($req, 'n') === 12 && Http::intParam($req, 'bad') === false && Http::intParam($req, 'none') === null && Http::intParam($req, 'arr') === false);
check('array parameter detected', Http::hasArrayParam($req) && !Http::hasArrayParam($req, ['POST', 'PATH']));

// files of the host directory (served by LsAssets, versioned addresses)
foreach (['launcher.js', 'launcher.css', 'install.js', 'page.css'] as $f) {
	check('host/' . $f . ': present, version of 12 characters', is_file(Plugin::path('host/' . $f)) && preg_match('/^[0-9a-f]{12}$/', Plugin::fileVersion(Plugin::path('host/' . $f))) === 1);
}
check('host: versioned address', (bool)preg_match('#/LsAssets/Get/host/launcher\.js\?v=[0-9a-f]{12}$#', Plugin::hostAsset('launcher.js')));
check('host: no version for a missing file', Plugin::fileVersion(Plugin::path('host/absent.js')) === '');

// real rendering
$bin = $argv[1] ?? '/usr/local/bin/wkhtmltopdf';
if (Engine::isValidCandidate($bin)) {
	$v = Wkhtmltopdf::version($bin);
	check('wkhtmltopdf: version read ' . $v['version'] . ($v['patchedQt'] ? ' (patched Qt)' : ''), $v['version'] !== null);
	$dir = sys_get_temp_dir() . '/labelstudio-tests-' . bin2hex(random_bytes(4));
	mkdir($dir, 0700);
	file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'essai'));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'essai', 10);
	check('rendering: test 30 × 20 mm, 1 page, 1 label (' . $r['durationMs'] . ' ms)', $r['ok'] && $r['pages'] === 1 && $r['labels'] === 1);
	// pages 210 mm high (A4 landscape, A5 portrait): one page per sheet (lot L7)
	foreach ([['A4', 'landscape', 297, 210], ['A5', 'portrait', 148, 210]] as [$paper, $orient, $pw, $ph]) {
		$doc = Document::selftestDocument();
		$doc['template']['sheet'] = array_merge($doc['template']['sheet'], ['paper' => $paper, 'orientation' => $orient, 'cols' => 1, 'rows' => 1]);
		$doc['template']['label'] = array_merge($doc['template']['label'], ['width' => $pw, 'height' => $ph]);
		$doc['sheet'] = $doc['template']['sheet'];
		$doc['records'][] = $doc['records'][0];
		$doc['limits']['maxPages'] = 10;
		file_put_contents($dir . '/document.html', Document::html($doc, 'x'));
		$r = Wkhtmltopdf::render($bin, $dir, $pw, $ph, 'x', 20);
		check("rendering: $paper $orient full page, 2 records, 2 pages (" . ($r['errorCode'] ?? $r['pages']) . ')', $r['ok'] && $r['pages'] === 2);
	}
	$bad = Document::selftestDocument();
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="http://example.org/x.jpg">', Document::html($bad, 'x')));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('security: http:// image refused (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok'] && $r['errorCode'] === 'ENGINE_RESOURCE_BLOCKED');
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="file:///etc/hostname">', Document::html($bad, 'x')));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('security: file:///etc/hostname refused (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok']);
	// timeout
	file_put_contents($dir . '/document.html', '<html><body><script>var a=1;</script></body></html>');
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 2);
	check('timeout: without window.status, ENGINE_TIMEOUT (' . $r['durationMs'] . ' ms)', $r['errorCode'] === 'ENGINE_TIMEOUT');
	// error of the rendering engine
	$big = Document::selftestDocument();
	$big['limits']['maxPages'] = 1;
	$big['records'][] = $big['records'][0];
	file_put_contents($dir . '/document.html', Document::html($big, 'x'));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('rendering: LSERR TOO_MANY_PAGES -> ENGINE_RENDER_ERROR', $r['errorCode'] === 'ENGINE_RENDER_ERROR' && $r['renderCode'] === 'TOO_MANY_PAGES');
	Engine::removeDir($dir);
} else {
	echo "(wkhtmltopdf missing: rendering tests skipped)\n";
}

echo "\n$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
