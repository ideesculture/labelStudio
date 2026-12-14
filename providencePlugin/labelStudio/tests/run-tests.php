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

if (PHP_SAPI !== 'cli') {
	exit(1);
}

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
function check(string $name, bool $ok, string $extra = ''): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'FAIL  ') . $name . ($ok || $extra === '' ? '' : ' -- ' . $extra) . "\n";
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
check('settings: wkhtmltopdfPath no longer a setting (plan 1.2), even a system path', (bool)Settings::validate('wkhtmltopdfPath', '/usr/bin/wkhtmltopdf') && !array_key_exists('wkhtmltopdfPath', Settings::defaults()));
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
	// the first ended status is kept: the call that reaps the child is the only one that reads its signal (PHP 8.3+)
	$status = new ReflectionMethod(Wkhtmltopdf::class, 'status');
	$proc = proc_open(['/bin/sh', '-c', 'kill -SEGV $$'], [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pp);
	usleep(300000);
	$final = null;
	$args = [$proc, &$final];
	$first = $status->invokeArgs(null, $args);
	$again = $status->invokeArgs(null, $args);
	proc_close($proc);
	check('signal: status of a process ended before the first reading, kept for the later readings',
		!$first['running'] && $first['termsig'] === 11 && $again['signaled'] === true && $again['termsig'] === 11, json_encode([$first, $again]));
	for ($i = 0, $lost = 0; $i < 50; $i++) {
		$lost += Wkhtmltopdf::run(['/bin/sh', '-c', 'kill -SEGV $$'], sys_get_temp_dir(), 5)['signal'] === 11 ? 0 : 1;
	}
	check('signal: SIGSEGV read on 50 runs in a row (' . $lost . ' lost)', $lost === 0);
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

// ------------------------------------------------------------------ security plan, lot B (1.2, 1.3, 1.5)
// event log of the tests: without the Eventlog class of Providence, EventLog falls back to caLogEvent()
$LOGGED = [];
function caLogEvent($code, $message, $source)
{
	$GLOBALS['LOGGED'][] = $code . ' ' . $message;
	return true;
}
// external_applications.conf of Providence, as caGetExternalApplicationPath() reads it (value given by the test)
$EXT_APP = null;
function caGetExternalApplicationPath($name, $options = null)
{
	return $GLOBALS['EXT_APP'];
}
$loggedHas = static fn (string $needle): bool => (bool)array_filter($GLOBALS['LOGGED'], static fn (string $m): bool => str_contains($m, $needle));
$scratch = sys_get_temp_dir() . '/labelstudio-lotb-' . bin2hex(random_bytes(4));
$sys = $scratch . '/sys';
$other = $scratch . '/other';
mkdir($sys, 0755, true);
mkdir($other, 0755, true);
$program = static function (string $file, int $mode = 0755): string {
	file_put_contents($file, "#!/bin/sh\necho 'wkhtmltopdf 0.12.6.1 (with patched qt)'\n");
	chmod($file, $mode);
	return $file;
};
$asRoot = function_exists('posix_geteuid') && posix_geteuid() === 0;
// configuration file whose rights are checked before wkhtmltopdf_path and sandbox_command are read (its values: confOverride)
mkdir($scratch . '/conf', 0755);
file_put_contents($scratch . '/conf/labelstudio.conf', "# test\n");
chmod($scratch . '/conf/labelstudio.conf', 0644);
Plugin::$confFileOverride = $scratch . '/conf/labelstudio.conf';
Engine::$systemDirsOverride = [$sys];
try {
	$good = $program($sys . '/wkhtmltopdf');
	check('candidate: executable of the accepted directory accepted', Engine::refusal($good) === null, (string)Engine::refusal($good));
	check('candidate: wkhtmltopdf-amd64 accepted', Engine::refusal($program($sys . '/wkhtmltopdf-amd64')) === null);
	check('candidate: other name refused, even in the directory', Engine::refusal($program($sys . '/evil')) === 'unexpected program name');
	check('candidate: same name outside the accepted directories refused', Engine::refusal($program($other . '/wkhtmltopdf')) === 'outside the accepted directories');
	symlink($other . '/wkhtmltopdf', $sys . '/wkhtmltopdf-link');
	check('candidate: link of the directory to a program outside refused (realpath)', Engine::refusal($sys . '/wkhtmltopdf-link') === 'outside the accepted directories');
	symlink($sys . '/evil', $sys . '/wkhtmltopdf-evil');
	check('candidate: link with the expected name to another program refused', Engine::refusal($sys . '/wkhtmltopdf-evil') === 'unexpected program name once resolved');
	check('candidate: file not executable refused', Engine::refusal($program($sys . '/wkhtmltopdf-noexec', 0644)) === 'not executable');
	check('candidate: file writable by everyone refused', Engine::refusal($program($sys . '/wkhtmltopdf-ow', 0757)) === 'file writable by everyone');
	check('candidate: relative path, control character refused', Engine::refusal('wkhtmltopdf') !== null && Engine::refusal($sys . "/wkhtmltopdf\n") !== null);
	chmod($sys, 0777);
	check('candidate: directory writable by everyone refused', Engine::refusal($good) === 'directory writable by everyone');
	chmod($sys, 0755);
	if ($asRoot) {
		$foreign = $program($sys . '/wkhtmltopdf-nobody');
		chown($foreign, 65534);
		check('candidate: program not owned by root refused (web server as root)', Engine::refusal($foreign) === 'file not owned by root');
	} elseif (function_exists('posix_geteuid')) {
		check('candidate: program of the web server user refused (writable by it)', Engine::refusal($good) === 'writable by the web server user');
	}
	Engine::$systemDirsOverride = null;
	check('candidate: default directories, program of the system accepted only if named wkhtmltopdf', Engine::refusal('/bin/sh') !== null && Engine::refusal('/usr/bin/cat') === 'unexpected program name');
	Engine::$systemDirsOverride = [$sys];

	// lookup: configuration file, then system directories; never the table, never the PATH
	if ($asRoot) {
		Plugin::$confOverride = [];
		$loc = Engine::locate();
		check('lookup: program of the accepted directory found (source path)', $loc['state'] === null && $loc['source'] === 'path' && $loc['path'] === $sys . '/wkhtmltopdf', json_encode($loc));
		Plugin::$confOverride = ['wkhtmltopdf_path' => $sys . '/wkhtmltopdf-amd64'];
		$loc = Engine::locate();
		check('lookup: wkhtmltopdf_path of conf/labelstudio.conf first (source conf)', $loc['state'] === null && $loc['source'] === 'conf' && $loc['path'] === $sys . '/wkhtmltopdf-amd64');
		$GLOBALS['LOGGED'] = [];
		Plugin::$confOverride = ['wkhtmltopdf_path' => $other . '/wkhtmltopdf'];
		$loc = Engine::locate();
		check('lookup: refused wkhtmltopdf_path, no fallback (misconfigured)', $loc['state'] === 'misconfigured' && $loc['source'] === 'conf');
		check('lookup: refusal written to the event log (engine.path_refused)', $loggedHas('[engine.path_refused]') && $loggedHas('outside the accepted directories'));
		Plugin::$confOverride = ['wkhtmltopdf_path' => [$good]];
		check('lookup: wkhtmltopdf_path as a list refused', Engine::locate()['state'] === 'misconfigured');
		// the resolved path is run, never the link (a link changed after the check is not followed)
		symlink($sys . '/wkhtmltopdf', $sys . '/wkhtmltopdf-current');
		Plugin::$confOverride = ['wkhtmltopdf_path' => $sys . '/wkhtmltopdf-current'];
		$loc = Engine::locate();
		check('lookup: the resolved path is kept, not the link', $loc['state'] === null && $loc['path'] === realpath($sys . '/wkhtmltopdf'), json_encode($loc));
		// the configuration file that names programs must be safe
		$confFile = $scratch . '/conf/labelstudio.conf';
		foreach (['file writable by everyone' => [$confFile, 0666, 0644], 'directory writable by everyone' => [$scratch . '/conf', 0777, 0755]] as $label => [$p, $bad, $ok]) {
			chmod($p, $bad);
			$loc = Engine::locate();
			check('configuration ' . $label . ': wkhtmltopdf_path refused', $loc['state'] === 'misconfigured' && str_contains((string)$loc['reason'], 'writable by everyone'), json_encode($loc));
			chmod($p, $ok);
		}
		chown($confFile, 65534);
		check('configuration file not owned by root (PHP as root): refused', Engine::locate()['state'] === 'misconfigured');
		Plugin::$confOverride = ['sandbox_command' => [$sys . '/bwrap-none']];
		check('configuration file not owned by root: sandbox_command refused', str_contains((string)Engine::sandbox()['error'], 'owned by the user of the web server'));
		chown($confFile, 0);
		// external_applications.conf of Providence: the same rule, for itself and its overrides (local configuration)
		define('__CA_CONF_DIR__', $scratch . '/caconf');
		define('__CA_LOCAL_CONFIG_DIRECTORY__', $scratch . '/caconf/local');
		mkdir($scratch . '/caconf/local', 0755, true);
		file_put_contents($scratch . '/caconf/external_applications.conf', "wkhtmltopdf_app = x\n");
		chmod($scratch . '/caconf/external_applications.conf', 0644);
		$EXT_APP = $sys . '/wkhtmltopdf-amd64';
		Plugin::$confOverride = [];
		$loc = Engine::locate();
		check('lookup: path of external_applications.conf (safe file) accepted', $loc['source'] === 'providence' && $loc['path'] === $sys . '/wkhtmltopdf-amd64', json_encode($loc));
		$GLOBALS['LOGGED'] = [];
		chmod($scratch . '/caconf/external_applications.conf', 0666);
		$loc = Engine::locate();
		check('lookup: external_applications.conf writable by everyone: its path ignored, system directories only', $loc['source'] === 'path' && $loc['path'] === $sys . '/wkhtmltopdf'
			&& $loggedHas('writable by everyone'), json_encode($loc));
		chmod($scratch . '/caconf/external_applications.conf', 0644);
		file_put_contents($scratch . '/caconf/local/external_applications.conf', "wkhtmltopdf_app = y\n");
		chmod($scratch . '/caconf/local/external_applications.conf', 0646);
		check('lookup: override of external_applications.conf in the local configuration checked too', Engine::locate()['source'] === 'path');
		unlink($scratch . '/caconf/local/external_applications.conf');
		file_put_contents($scratch . '/caconf/local/labelstudio.conf', "wkhtmltopdf_path = /tmp/x\n");
		chmod($scratch . '/caconf/local/labelstudio.conf', 0666);
		Plugin::$confOverride = ['wkhtmltopdf_path' => $sys . '/wkhtmltopdf'];
		check('lookup: override of labelstudio.conf in the local configuration checked too', Engine::locate()['state'] === 'misconfigured');
		unlink($scratch . '/caconf/local/labelstudio.conf');
		$EXT_APP = null;
		Plugin::$confOverride = [];
	}
	// a path left in the table by an earlier version is ignored, never run
	$settingsCache = new ReflectionProperty(Settings::class, 'cache');
	$settingsLegacy = new ReflectionProperty(Settings::class, 'legacyEnginePath');
	$settingsCache->setValue(null, Settings::defaults());
	$settingsLegacy->setValue(null, $good);
	Engine::$systemDirsOverride = [$other . '/none'];
	Plugin::$confOverride = [];
	$loc = Engine::locate();
	check('legacy setting in the table: ignored by the lookup (missing), reported', $loc['state'] === 'missing' && $loc['path'] === null && Settings::legacyEnginePath() === $good, json_encode($loc));
	check('legacy setting: shown to the configure right only', Engine::publicView(['state' => 'missing'], true)['ignoredSetting'] === $good && Engine::publicView(['state' => 'missing'], false)['ignoredSetting'] === null);
	Plugin::$confOverride = ['wkhtmltopdf_path' => '/usr/local/bin/wkhtmltopdf'];
	check('legacy setting: no longer shown once wkhtmltopdf_path is set in the configuration file', Engine::publicView(['state' => 'ok'], true)['ignoredSetting'] === null);
	Plugin::$confOverride = [];
	Settings::reset();
	Engine::$systemDirsOverride = [$sys];

	// sandbox prefix (plan 1.3): list from the configuration file, program checked like the engine
	$bwrap = $sys . '/bwrap';
	file_put_contents($bwrap, "#!/bin/sh\nexec \"$@\"\n");
	chmod($bwrap, 0755);
	Plugin::$confOverride = [];
	check('sandbox: none by default', Engine::sandbox() === ['command' => [], 'error' => null]);
	Plugin::$confOverride = ['sandbox_command' => [$bwrap, '--unshare-net', '--die-with-parent']];
	if ($asRoot) {
		check('sandbox: list with an accepted program', Engine::sandbox() === ['command' => [$bwrap, '--unshare-net', '--die-with-parent'], 'error' => null]);
		// the resolved program is run: a link of another accepted directory gives the path of its target
		mkdir($scratch . '/sys2', 0755);
		symlink($bwrap, $scratch . '/sys2/bwrap');
		Engine::$systemDirsOverride = [$sys, $scratch . '/sys2'];
		Plugin::$confOverride = ['sandbox_command' => [$scratch . '/sys2/bwrap', '--unshare-net']];
		check('sandbox: the resolved program is run, not the link', Engine::sandbox()['command'] === [realpath($bwrap), '--unshare-net'], json_encode(Engine::sandbox()));
		Engine::$systemDirsOverride = [$sys];
	}
	Plugin::$confOverride = ['sandbox_command' => $bwrap . ' --unshare-net'];
	check('sandbox: a string is refused (never split, never a shell)', Engine::sandbox()['error'] !== null);
	Plugin::$confOverride = ['sandbox_command' => ['/bin/sh', '-c']];
	check('sandbox: program outside the list refused', Engine::sandbox()['error'] !== null && Engine::sandbox()['command'] === []);
	Plugin::$confOverride = ['sandbox_command' => [$bwrap, "--x\n"]];
	check('sandbox: argument with a control character refused', Engine::sandbox()['error'] !== null);
	if ($asRoot) {
		Plugin::$confOverride = ['sandbox_command' => ['/bin/sh', '-c'], 'wkhtmltopdf_path' => $good];
		$loc = Engine::locate();
		check('sandbox refused: engine misconfigured, never run without it', $loc['state'] === 'misconfigured' && str_contains((string)$loc['reason'], 'sandbox_command'));
	}
	$dir = $scratch . '/job';
	mkdir($dir, 0700);
	$r = Wkhtmltopdf::render($good, $dir, 30, 20, 'x', 5);
	check('sandbox refused: render() starts no process (ENGINE_FAILED)', !$r['ok'] && $r['errorCode'] === 'ENGINE_FAILED' && $r['pid'] === 0 && $r['exitCode'] === -1);

	// command line: prlimit (open files, address space, processor time), then the sandbox, then wkhtmltopdf
	$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');
	Plugin::$confOverride = [];
	$limits = Wkhtmltopdf::limits('1024M', 300);
	check('limits: address space 4 × jobMemoryLimit, processor time 2 × timeout + 30', $limits === ['as' => 4 * 1024 ** 3, 'cpuSoft' => 630, 'cpuHard' => 660]);
	check('limits: at least 4 GiB of address space (JIT of QtWebKit)', Wkhtmltopdf::limits('128M', 30)['as'] === 4 * 1024 ** 3 && Wkhtmltopdf::limits('512M', 30)['as'] === 4 * 1024 ** 3);
	Wkhtmltopdf::$prlimitOverride = '/usr/bin/prlimit';
	Wkhtmltopdf::$rlimitOverride = ['soft openfiles' => 1024, 'hard openfiles' => 4096, 'hard totalmem' => 'unlimited', 'hard cpu' => 'unlimited'];
	$cmd = Wkhtmltopdf::command($args, ['/usr/bin/bwrap', '--unshare-net'], $limits);
	check('command: prlimit --nofile --as --cpu --, sandbox, then the arguments unchanged', $cmd === array_merge(
		['/usr/bin/prlimit', '--nofile=4096:', '--as=4294967296:4294967296', '--cpu=630:660', '--', '/usr/bin/bwrap', '--unshare-net'], $args), json_encode(array_slice($cmd, 0, 8)));
	Wkhtmltopdf::$rlimitOverride = ['soft openfiles' => 65536, 'hard openfiles' => 65536, 'hard totalmem' => 2147483648, 'hard cpu' => 100];
	$cmd = Wkhtmltopdf::command($args, [], $limits);
	check('command: limits capped by the hard limits of the account', array_slice($cmd, 0, 4) === ['/usr/bin/prlimit', '--as=2147483648:2147483648', '--cpu=100:100', '--']);
	Wkhtmltopdf::$prlimitOverride = false;
	check('command: without prlimit, sandbox and arguments only', Wkhtmltopdf::command($args, ['/usr/bin/bwrap'], $limits) === array_merge(['/usr/bin/bwrap'], $args));
	Wkhtmltopdf::$prlimitOverride = null;
	Wkhtmltopdf::$rlimitOverride = null;
	Plugin::$confOverride = ['engine_limits' => '0'];
	check('limits: engine_limits = 0 turns them off', Wkhtmltopdf::limits('1024M', 300) === ['as' => null, 'cpuSoft' => null, 'cpuHard' => null]);
	Plugin::$confOverride = [];
	if (is_executable('/usr/bin/prlimit') && is_executable('/bin/sh')) {
		// the limits really reach the child process (ulimit -v in KiB, -t in seconds)
		$r = Wkhtmltopdf::run(Wkhtmltopdf::command(['/bin/sh', '-c', 'ulimit -v; ulimit -t'], [], $limits), sys_get_temp_dir(), 10);
		check('limits applied to the process: ' . trim(str_replace("\n", ' ', $r['stdout'])), $r['exitCode'] === 0 && preg_split('/\s+/', trim($r['stdout'])) === ['4194304', '630']);
	}
	check('signal: SIGXCPU named', Wkhtmltopdf::signalName(24) === 'SIGXCPU');

	// network seen from the sandbox
	check('network: loopback only -> isolated', Engine::parseNetDev("Inter-|   Receive\n face |bytes\n    lo: 0 0 0\n") === true);
	check('network: another interface -> not isolated', Engine::parseNetDev("Inter-|\n face |\n    lo: 0\n  eth0: 12 3\n") === false);
	check('network: unreadable -> unknown', Engine::parseNetDev('') === null);
	$plain = Engine::networkIsolated([]);
	echo '     (network of this process, without sandbox: ' . var_export($plain, true) . ")\n";
	check('network: probe readable without a sandbox', is_bool($plain));
	if ($plain === false && is_executable('/usr/bin/unshare')) {
		$ns = Engine::networkIsolated(['/usr/bin/unshare', '-r', '-n']);
		if ($ns === null) {
			echo "(unshare -r -n not allowed here: sandbox probe skipped)\n";
		} else {
			check('network: unshare -r -n cuts the network', $ns === true);
		}
	}

	// full check of the engine with a stand-in of wkhtmltopdf and of bwrap: version read under prlimit, rendering in the
	// sandbox, network seen from the sandbox; a sandbox that leaves the network open makes the engine misconfigured
	if ($asRoot && is_executable('/usr/bin/prlimit')) {
		$fake = $sys . '/wkhtmltopdf';
		file_put_contents($fake, <<<'SH'
#!/bin/sh
if [ "$1" = "--version" ]; then echo "wkhtmltopdf 0.12.6.1 (with patched qt) as=$(ulimit -v)"; exit 0; fi
for a; do last="$a"; done
printf '%%PDF-1.4\n1 0 obj << /Type /Page >> endobj\n' > "$last"
echo 'LSOK:1:1' >&2
SH);
		chmod($fake, 0755);
		Plugin::$tempOverride = $scratch . '/app/tmp/labelstudio';
		Plugin::$confOverride = [];
		$v = Wkhtmltopdf::version($fake);
		check('version: read under the limits of prlimit (' . $v['raw'] . ')', $v['version'] === '0.12.6.1' && str_contains($v['raw'], 'as=4194304'));
		$open = Engine::networkIsolated([]) === false;
		Plugin::$confOverride = ['sandbox_command' => [$bwrap]];
		Engine::reset();
		$state = Engine::check(false);
		if ($open) {
			check('engine check: sandbox that leaves the network open -> misconfigured', $state['state'] === 'misconfigured' && ($state['sandbox']['networkIsolated'] ?? null) === false
				&& str_contains((string)$state['reason'], 'sandbox_command'), json_encode($state));
		} else {
			check('engine check: rendering in the sandbox, network cut -> ok', $state['state'] === 'ok' && ($state['sandbox']['networkIsolated'] ?? null) === true, json_encode($state));
		}
		Plugin::$confOverride = [];
		Engine::reset();
		$state = Engine::check(false);
		check('engine check without sandbox: ok, path resolved', $state['state'] === 'ok' && $state['sandbox'] === null && $state['path'] === realpath($fake), json_encode($state));
		Engine::reset();
	}

	// temporary directory: refusal .htaccess (Apache 2.4 and 2.2) and empty index.html written at creation (plan 1.5)
	Plugin::$tempOverride = $scratch . '/app/tmp/labelstudio';
	$tmp = Plugin::tempDir();
	$ht = (string)@file_get_contents($tmp . '/.htaccess');
	check('temporary directory: created 0700', is_dir($tmp) && (fileperms($tmp) & 0777) === 0700);
	check('temporary directory: .htaccess with Require all denied and Deny from all', str_contains($ht, "<IfModule mod_authz_core.c>\n\tRequire all denied\n</IfModule>")
		&& str_contains($ht, "<IfModule !mod_authz_core.c>\n\tOrder allow,deny\n\tDeny from all\n</IfModule>") && !str_contains($ht, 'Options'));
	check('temporary directory: empty index.html', is_file($tmp . '/index.html') && filesize($tmp . '/index.html') === 0);
	unlink($tmp . '/.htaccess');
	Plugin::tempDir();
	check('temporary directory: .htaccess written again when missing', is_file($tmp . '/.htaccess'));
	file_put_contents($tmp . '/.htaccess', '# local rules');
	Plugin::tempDir();
	check('temporary directory: existing .htaccess kept', file_get_contents($tmp . '/.htaccess') === '# local rules');
} finally {
	Engine::$systemDirsOverride = null;
	Plugin::$confOverride = null;
	Plugin::$tempOverride = null;
	Plugin::$confFileOverride = null;
	Settings::reset();
	Engine::removeDir($scratch);
}
check('scratch files removed', !file_exists($scratch));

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
