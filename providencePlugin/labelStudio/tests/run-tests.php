<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
/*
 * Unit tests, without Providence:
 *   php tests/run-tests.php [path of wkhtmltopdf] [path of Chromium]
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\EventLog;
use LabelStudio\FieldCatalog;
use LabelStudio\Http;
use LabelStudio\Jobs;
use LabelStudio\Launcher;
use LabelStudio\Plugin;
use LabelStudio\Schema;
use LabelStudio\Settings;
use LabelStudio\Print\Chromium;
use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\Renderer;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

// stand-ins of Providence
final class Datamodel
{
	public static function tableExists($t): bool
	{
		return in_array($t, ['ca_objects', 'ca_entities', 'ca_places', 'ca_storage_locations', 'ca_objects_x_entities', 'ca_list_items'], true);
	}

	public static function getTableName($num): string
	{
		return 'ca_objects';
	}
}

/** Answers by start of query: rows, null for a failure, or an exception. */
final class Db
{
	public static array $log = [];
	public static array $answers = [];

	public function query($sql, $params = [])
	{
		$sql = preg_replace('/\s+/', ' ', trim((string)$sql));
		self::$log[] = $sql . ' ' . json_encode($params);
		foreach (self::$answers as $start => $answer) {
			if (str_starts_with($sql, $start)) {
				if ($answer instanceof \Throwable) {
					throw $answer;
				}
				return new DbStubResult($answer);
			}
		}
		return false;
	}
}

final class DbStubResult
{
	private ?array $row = null;

	public function __construct(private array $rows)
	{
	}

	public function nextRow(): bool
	{
		$this->row = array_shift($this->rows);
		return $this->row !== null;
	}

	public function get($k)
	{
		return $this->row[$k] ?? null;
	}

	public function getRow()
	{
		return $this->row;
	}
}

/** Unknown user: RecordData::forJob() returns no record. */
class ca_users
{
	/** Called when the data phase of a job loads the user. */
	public static ?Closure $onLoad = null;

	public function __construct($id = null)
	{
		if (self::$onLoad) {
			(self::$onLoad)();
		}
	}

	public function getPrimaryKey()
	{
		return null;
	}
}

// role lists of the core: as today, without the property, with a property refusing null
class LsRolesWithList
{
	public static $s_action_list = ['raw' => []];
}

class LsRolesWithout
{
}

class LsRolesTyped
{
	public static array $s_action_list = ['raw' => []];
}

class LsSession
{
	public static array $vars = ['ca_nav_menubar_cache' => '<menu>', 'ca_nav_menubar_cache_lasttime' => 5];

	public static function getVar($k)
	{
		return self::$vars[$k] ?? null;
	}

	public static function setVar($k, $v)
	{
		self::$vars[$k] = $v;
	}
}

class LsSessionNoSet
{
	public static function getVar($k)
	{
		return null;
	}
}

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
check('settings: wkhtmltopdfPath refused, even a system path', (bool)Settings::validate('wkhtmltopdfPath', '/usr/bin/wkhtmltopdf') && !array_key_exists('wkhtmltopdfPath', Settings::defaults()));
check('settings: pdfTimeoutSeconds bound', (bool)Settings::validate('pdfTimeoutSeconds', 5000));
check('settings: unknown key refused', (bool)Settings::validate('inconnu', 1));

// return paths
check('return: local path accepted', Http::safeReturnPath('/index.php/find/SearchObjects/Index') !== null);
check('return: //host refused', Http::safeReturnPath('//evil.example/x') === null);
check('return: https:// refused', Http::safeReturnPath('https://evil.example/') === null);

// call options
$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');
$flat = implode(' ', $args);
check('options: never --enable-local-file-access, --page-size, --orientation', !preg_match('/--enable-local-file-access|--page-size|--orientation/', $flat));
check('options: --disable-local-file-access, proxy closed, dpi 300', str_contains($flat, '--disable-local-file-access') && str_contains($flat, '--proxy http://127.0.0.1:1') && str_contains($flat, '--dpi 300'));
check('options: dimensions in mm', str_contains($flat, '--page-width 70mm --page-height 37mm'));

Plugin::$confOverride = [];
$args = Chromium::arguments('/usr/bin/chromium', '/tmp/a b');
check('Chromium options: network closed, loopback included', in_array('--proxy-server=http://127.0.0.1:1', $args, true) && in_array('--proxy-bypass-list=<-loopback>', $args, true));
check('Chromium options: own sandbox kept by default', !in_array('--no-sandbox', $args, true));
check('Chromium options: output and encoded address of the document', array_slice($args, -2) === ['--print-to-pdf=/tmp/a b/document.pdf', 'file:///tmp/a%20b/document.html'], json_encode($args));
Plugin::$confOverride = ['chromium_sandbox' => '0'];
check('Chromium options: chromium_sandbox = 0', in_array('--no-sandbox', Chromium::arguments('/usr/bin/chromium', '/tmp/x'), true));
Plugin::$confOverride = null;
check('Chromium version: Debian and Google packages', Chromium::parseVersion("Chromium 156.0.8078.149 built on Debian GNU/Linux 13 (trixie)\n")['version'] === '156.0.8078.149'
	&& Chromium::parseVersion("Google Chrome 156.0.8078.149 \n")['version'] === '156.0.8078.149' && Chromium::parseVersion('error')['version'] === null);
$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');

// open files limit: prlimit prefix, no shell
$limited = Renderer::withLimits($args, null, null, null);
check('file limit: arguments kept at the end', array_slice($limited, -count($args)) === $args);
check('file limit: no prefix, or prlimit --nofile=N: --', $limited === $args
	|| (count($limited) === count($args) + 3 && str_ends_with($limited[0], '/prlimit') && preg_match('/^--nofile=\d+:$/', $limited[1]) && $limited[2] === '--'));
check('signal: SIGSEGV named', Renderer::signalName(11) === 'SIGSEGV' && Renderer::signalName(31) === 'signal 31');
// process killed by a signal
$r = Renderer::run(['/bin/sh', '-c', 'kill -SEGV $$'], sys_get_temp_dir(), 5);
check('signal: SIGSEGV read from the process status (' . $r['signal'] . ')', $r['signal'] === 11);
// PHP 8.3+: only the call that reaps the child reads its signal, so the first ended status is kept
$status = new ReflectionMethod(Renderer::class, 'status');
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
	$lost += Renderer::run(['/bin/sh', '-c', 'kill -SEGV $$'], sys_get_temp_dir(), 5)['signal'] === 11 ? 0 : 1;
}
check('signal: SIGSEGV read on 50 runs in a row (' . $lost . ' lost)', $lost === 0);
$r = Renderer::run(['/bin/sh', '-c', 'exit 3'], sys_get_temp_dir(), 5);
check('signal: none on a plain exit', $r['signal'] === 0 && $r['exitCode'] === 3);

// document
$html = Document::html(Document::selftestDocument(), 'x');
preg_match('/Content-Security-Policy" content="([^"]+)"/', $html, $policy);
preg_match_all('#<script>(.*?)</script>#s', $html, $scripts);
check('document: policy without other sources, hash of each script', str_contains($policy[1] ?? '', "default-src 'none'") && !str_contains($policy[1], 'http') && count($scripts[1]) === 3
	&& array_filter($scripts[1], static fn (string $s): bool => !str_contains($policy[1], base64_encode(hash('sha256', $s, true)))) === []);
check('document: page size of the sheet', str_contains($html, '@page{size:30.000mm 20.000mm}'));
$doc = Document::selftestDocument();
$doc['records'][0]['values']['ca_objects.idno'] = '</script><script>alert(1)</script>';
$html = Document::html($doc, 'x');
check('document: a value does not close <script>', substr_count(strtolower($html), '</script>') === 3);

// security headers
$h = Http::securityHeaders(Http::CSP_PAGE, false);
check('headers: policy of the plugin pages, exact', $h['Content-Security-Policy'] === "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'");
check('headers: no opener policy on the pages opened by the launcher', !isset($h['Cross-Origin-Opener-Policy']));
$h = Http::securityHeaders(Http::CSP_DATA);
check('headers: common set', $h['X-Content-Type-Options'] === 'nosniff' && $h['Referrer-Policy'] === 'same-origin' && $h['X-XSS-Protection'] === '0'
	&& $h['Cross-Origin-Opener-Policy'] === 'same-origin' && $h['Cross-Origin-Resource-Policy'] === 'same-origin' && $h['X-Frame-Options'] === 'SAMEORIGIN'
	&& str_contains($h['Permissions-Policy'], 'camera=()') && !str_contains($h['Permissions-Policy'], '*'));
check('headers: policy of JSON and files', $h['Content-Security-Policy'] === "default-src 'none'; frame-ancestors 'self'");
check('headers: policy of PDF files', Http::CSP_PDF === "default-src 'none'; object-src 'self'; frame-ancestors 'self'");
// core headers, then those of the plugin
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

// JSON data element
$data = ['a' => "</script><script>alert(1)</script><!-- ' \" &", 'u' => "é\u{2028}", 'bad' => "x\xC3"];
$el = Http::jsonScript('labelstudio-boot', $data);
$inner = (string)preg_replace('#^<script type="application/json" id="labelstudio-boot">(.*)</script>$#s', '$1', $el);
check('JSON element: one element, type application/json', str_starts_with($el, '<script type="application/json" id="labelstudio-boot">') && substr_count(strtolower($el), '</script') === 1);
check('JSON element: no < > & \' in the content (quotes of the values escaped too)', !preg_match('/[<>&\']/', $inner) && str_contains($inner, '\u0022') && str_contains($inner, '\u003C'));
$back = json_decode($inner, true);
check('JSON element: content read back (invalid UTF-8 replaced)', is_array($back) && $back['a'] === $data['a'] && $back['u'] === $data['u'] && $back['bad'] === "x\u{FFFD}");

// CSRF token renewed
$p = Http::withCsrfToken(Http::ok(['x' => 1], ['total' => 3]), 'abc');
check('CSRF: token in meta, meta kept', $p['meta'] === ['total' => 3, 'csrfToken' => 'abc'] && $p['ok'] === true);
$p = Http::withCsrfToken(['ok' => false, 'error' => ['code' => 'BAD_REQUEST']], 'abc');
check('CSRF: token in meta of an error', $p['meta'] === ['csrfToken' => 'abc'] && $p['error']['code'] === 'BAD_REQUEST');

// parameters read without getParameter() of the core (die() on a wrong type)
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
$plainReq = clone $req;
unset($plainReq->sets['GET']['arr']);
check('array parameter detected', Http::hasArrayParam($req) && !Http::hasArrayParam($plainReq));

// host files
foreach (['launcher.js', 'launcher.css', 'install.js', 'page.css'] as $f) {
	check('host/' . $f . ': present, version of 12 characters', is_file(Plugin::path('host/' . $f)) && preg_match('/^[0-9a-f]{12}$/', Plugin::fileVersion(Plugin::path('host/' . $f))) === 1);
}
check('host: versioned address', (bool)preg_match('#/LsAssets/Get/host/launcher\.js\?v=[0-9a-f]{12}$#', Plugin::hostAsset('launcher.js')));
check('host: no version for a missing file', Plugin::fileVersion(Plugin::path('host/absent.js')) === '');

// without the Eventlog class, EventLog falls back to caLogEvent()
$LOGGED = [];
function caLogEvent($code, $message, $source)
{
	$GLOBALS['LOGGED'][] = $code . ' ' . $message;
	return true;
}
// as caGetExternalApplicationPath() reads external_applications.conf
$EXT_APP = null;
function caGetExternalApplicationPath($name, $options = null)
{
	return $GLOBALS['EXT_APP'];
}
$loggedHas = static fn (string $needle): bool => (bool)array_filter($GLOBALS['LOGGED'], static fn (string $m): bool => str_contains($m, $needle));
$scratch = sys_get_temp_dir() . '/labelstudio-engine-' . bin2hex(random_bytes(4));
$sys = $scratch . '/sys';
$other = $scratch . '/other';
mkdir($sys, 0755, true);
mkdir($other, 0755, true);
$program = static function (string $file, int $mode = 0755): string {
	file_put_contents($file, "#!/bin/sh\necho 'wkhtmltopdf 0.12.6.1 (with patched qt)'\n");
	chmod($file, $mode);
	return $file;
};
$asRoot = posix_geteuid() === 0;
// its rights are checked before its values (confOverride) are read
mkdir($scratch . '/conf', 0755);
file_put_contents($scratch . '/conf/labelstudio.conf', "# test\n");
chmod($scratch . '/conf/labelstudio.conf', 0644);
Plugin::$confFileOverride = $scratch . '/conf/labelstudio.conf';
Engine::$systemDirsOverride = [$sys];
// absent until a test creates it
Engine::$defaultPathOverride = $sys . '/wkhtmltopdf-default';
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
	check('candidate: missing file refused', Engine::refusal($sys . '/wkhtmltopdf-absent') === 'missing or not a regular file');
	check('candidate: relative path, control character refused', Engine::refusal('wkhtmltopdf') !== null && Engine::refusal($sys . "/wkhtmltopdf\n") !== null);
	chmod($sys, 0777);
	check('candidate: directory writable by everyone refused', Engine::refusal($good) === 'directory writable by everyone');
	chmod($sys, 0755);
	if ($asRoot) {
		$foreign = $program($sys . '/wkhtmltopdf-nobody');
		chown($foreign, 65534);
		check('candidate: program not owned by root refused (web server as root)', Engine::refusal($foreign) === 'file not owned by root');
	} else {
		check('candidate: program of the web server user refused (writable by it)', Engine::refusal($good) === 'writable by the web server user');
	}
	Engine::$systemDirsOverride = null;
	check('candidate: default directories, program of the system accepted only if named wkhtmltopdf', Engine::refusal('/bin/sh') !== null && Engine::refusal('/usr/bin/cat') === 'unexpected program name');
	Engine::$systemDirsOverride = [$sys];

	// lookup: configuration file, then system directories; never the table or the PATH
	if ($asRoot) {
		Plugin::$confOverride = [];
		$loc = Engine::locate();
		check('lookup: program of the accepted directory found (source path)', $loc['state'] === null && $loc['source'] === 'path' && $loc['path'] === $sys . '/wkhtmltopdf', json_encode($loc));
		// default path: after the configuration files, before the system directories
		$default = $program($sys . '/wkhtmltopdf-default');
		$loc = Engine::locate();
		check('lookup: default path taken without any configuration (source default)', $loc['state'] === null && $loc['source'] === 'default' && $loc['path'] === $default, json_encode($loc));
		// wkhtmltopdf_app as shipped with Providence: ignored without a log, even when both programs exist
		Engine::$providenceShippedOverride = [$sys . '/wkhtmltopdf', $sys . '/wkhtmltopdf-default'];
		$EXT_APP = [$sys . '/wkhtmltopdf', $sys . '/wkhtmltopdf-default'];
		$GLOBALS['LOGGED'] = [];
		$loc = Engine::locate();
		check('lookup: shipped list of external_applications.conf ignored without log, default path taken', $loc['source'] === 'default' && $loc['path'] === $default
			&& $GLOBALS['LOGGED'] === [], json_encode($loc) . json_encode($GLOBALS['LOGGED']));
		$EXT_APP = [$sys . '/wkhtmltopdf-absent', $sys . '/wkhtmltopdf-amd64', $sys . '/wkhtmltopdf'];
		$loc = Engine::locate();
		check('lookup: list changed by the administrator respected, first existing path (source providence)', $loc['source'] === 'providence' && $loc['path'] === $sys . '/wkhtmltopdf-amd64', json_encode($loc));
		$EXT_APP = [$sys . '/wkhtmltopdf-default', $sys . '/wkhtmltopdf'];
		$loc = Engine::locate();
		check('lookup: shipped paths in another order: a choice of the administrator (source providence)', $loc['source'] === 'providence' && $loc['path'] === $default, json_encode($loc));
		$EXT_APP = [$sys . '/wkhtmltopdf'];
		check('lookup: single shipped path set by the administrator respected', Engine::locate()['source'] === 'providence');
		$EXT_APP = $sys . '/wkhtmltopdf';
		check('lookup: Providence without returnAsArray answering one of the shipped paths: taken for the shipped list', Engine::locate()['source'] === 'default');
		Engine::$providenceShippedOverride = null;
		$EXT_APP = $sys . '/wkhtmltopdf-amd64';
		$loc = Engine::locate();
		check('lookup: external_applications.conf before the default path', $loc['source'] === 'providence' && $loc['path'] === $sys . '/wkhtmltopdf-amd64', json_encode($loc));
		$EXT_APP = null;
		Plugin::$confOverride = ['wkhtmltopdf_path' => $sys . '/wkhtmltopdf-amd64'];
		check('lookup: wkhtmltopdf_path before the default path', Engine::locate()['source'] === 'conf');
		Plugin::$confOverride = [];
		$GLOBALS['LOGGED'] = [];
		chown($default, 65534);
		$loc = Engine::locate();
		check('lookup: default path not owned by root refused, logged, detection takes over (source path)', $loc['state'] === null && $loc['source'] === 'path'
			&& $loc['path'] === $sys . '/wkhtmltopdf' && $loggedHas('[engine.path_refused]') && $loggedHas('file not owned by root'), json_encode($loc));
		chown($default, 0);
		chmod($default, 0757);
		check('lookup: default path writable by everyone refused, detection takes over', Engine::locate()['source'] === 'path');
		chmod($default, 0755);
		$loc = Engine::locate();
		// removed between two jobs: detected without a process
		$state = ['state' => 'ok', 'path' => $loc['path'], 'source' => $loc['source'], 'version' => '0.12.6.1'];
		check('missing: program still there: null', $loc['source'] === 'default' && Engine::missing($state, 'create') === null);
		unlink($default);
		$GLOBALS['LOGGED'] = [];
		$why = Engine::missing($state, 'create');
		check('missing: program removed since the check: reason, written to the event log with its path (engine.missing)', $why === 'missing or not a regular file'
			&& $loggedHas('[engine.missing]') && $loggedHas('wkhtmltopdf-default') && $loggedHas('create'), (string)$why . ' ' . json_encode($GLOBALS['LOGGED']));
		$GLOBALS['LOGGED'] = [];
		for ($i = 0; $i < 5; $i++) {
			Engine::missing($state, 'create');
		}
		check('missing: repeated requests give the reason but no new entry in the log for the same path and reason', Engine::missing($state, 'create') !== null && $GLOBALS['LOGGED'] === []);
		$program($default);
		chown($default, 65534);
		check('missing: program replaced by one that no longer passes the rules: reason', Engine::missing($state, 'render') === 'file not owned by root');
		unlink($default);
		check('missing: nothing found at all: reason', Engine::missing(['state' => 'missing', 'path' => null, 'source' => null], 'create') !== null);
		check('missing: engine failing for another reason, program there: null (ENGINE_UNAVAILABLE)', Engine::missing(['state' => 'failing', 'path' => $sys . '/wkhtmltopdf'], 'create') === null);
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
		// the resolved path is run: a link changed after the check is not followed
		symlink($sys . '/wkhtmltopdf', $sys . '/wkhtmltopdf-current');
		Plugin::$confOverride = ['wkhtmltopdf_path' => $sys . '/wkhtmltopdf-current'];
		$loc = Engine::locate();
		check('lookup: the resolved path is kept, not the link', $loc['state'] === null && $loc['path'] === realpath($sys . '/wkhtmltopdf'), json_encode($loc));
		// the configuration file must be safe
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
		// same rule for external_applications.conf and its overrides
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
	// path left in the settings table: ignored
	$settingsCache = new ReflectionProperty(Settings::class, 'cache');
	$settingsCache->setValue(null, ['wkhtmltopdfPath' => $good] + Settings::defaults());
	Engine::$systemDirsOverride = [$other . '/none'];
	Plugin::$confOverride = [];
	$loc = Engine::locate();
	check('wkhtmltopdfPath among the settings: no effect on the lookup (missing)', $loc['state'] === 'missing' && $loc['path'] === null, json_encode($loc));
	Settings::reset();
	Engine::$systemDirsOverride = [$sys];

	// pdf_engine = chromium: never wkhtmltopdf, and the reverse
	Engine::$defaultPathOverride = $sys . '/wkhtmltopdf-default';
	Plugin::$confOverride = ['pdf_engine' => 'chromium'];
	check('Chromium: name of wkhtmltopdf refused', Engine::refusal($good) === 'unexpected program name');
	check('Chromium: not found, no fallback on wkhtmltopdf', Engine::locate()['state'] === 'missing');
	$chromium = $program($sys . '/chromium');
	if ($asRoot) {
		$loc = Engine::locate();
		check('Chromium: detected in a system directory', $loc['state'] === null && $loc['source'] === 'path' && $loc['path'] === $chromium, json_encode($loc));
		$chrome = $program($sys . '/google-chrome');
		Plugin::$confOverride = ['pdf_engine' => 'chromium', 'chromium_path' => $chrome, 'wkhtmltopdf_path' => '/none'];
		check('Chromium: chromium_path first, wkhtmltopdf_path ignored', Engine::locate()['path'] === $chrome, json_encode(Engine::locate()));
		Plugin::$confOverride = ['pdf_engine' => 'chromium', 'chromium_sandbox' => '0'];
		check('Chromium: chromium_sandbox = 0 accepted from a safe file', Engine::locate()['state'] === null);
		chmod($scratch . '/conf/labelstudio.conf', 0666);
		check('Chromium: chromium_sandbox = 0 refused from a file writable by everyone', Engine::locate()['state'] === 'misconfigured');
		chmod($scratch . '/conf/labelstudio.conf', 0644);
	}
	Plugin::$confOverride = [];
	check('wkhtmltopdf: name of Chromium refused', Engine::refusal($chromium) === 'unexpected program name');
	foreach (['firefox', 'Chromium', ['chromium']] as $value) {
		Plugin::$confOverride = ['pdf_engine' => $value];
		check('pdf_engine ' . json_encode($value) . ': misconfigured', Engine::locate()['state'] === 'misconfigured');
	}

	// sandbox: program checked like the engine
	$bwrap = $sys . '/bwrap';
	file_put_contents($bwrap, "#!/bin/sh\nexec \"$@\"\n");
	chmod($bwrap, 0755);
	Plugin::$confOverride = [];
	check('sandbox: none by default', Engine::sandbox() === ['command' => [], 'error' => null]);
	Plugin::$confOverride = ['sandbox_command' => [$bwrap, '--unshare-net', '--die-with-parent']];
	if ($asRoot) {
		check('sandbox: list with an accepted program', Engine::sandbox() === ['command' => [$bwrap, '--unshare-net', '--die-with-parent'], 'error' => null]);
		// link from another accepted directory: path of its target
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
	$r = Renderer::render($good, $dir, 30, 20, 'x', 5);
	check('sandbox refused: render() starts no process (ENGINE_FAILED)', !$r['ok'] && $r['errorCode'] === 'ENGINE_FAILED' && $r['exitCode'] === -1);

	// order: prlimit, sandbox, wkhtmltopdf
	$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');
	Plugin::$confOverride = [];
	$limits = Renderer::limits('1024M', 300);
	check('limits: address space 4 × jobMemoryLimit, processor time 2 × timeout + 30', $limits === ['memory' => 4 * 1024 ** 3, 'cpuSoft' => 630, 'cpuHard' => 660]);
	check('limits: at least 4 GiB of address space (JIT of QtWebKit)', Renderer::limits('128M', 30)['memory'] === 4 * 1024 ** 3 && Renderer::limits('512M', 30)['memory'] === 4 * 1024 ** 3);
	Renderer::$prlimitOverride = '/usr/bin/prlimit';
	Renderer::$rlimitOverride = ['soft openfiles' => 1024, 'hard openfiles' => 4096, 'hard totalmem' => 'unlimited', 'hard cpu' => 'unlimited'];
	$cmd = Renderer::command($args, ['/usr/bin/bwrap', '--unshare-net'], $limits);
	check('command: prlimit --nofile --as --cpu --, sandbox, then the arguments unchanged', $cmd === array_merge(
		['/usr/bin/prlimit', '--nofile=4096:', '--as=4294967296:4294967296', '--cpu=630:660', '--', '/usr/bin/bwrap', '--unshare-net'], $args), json_encode(array_slice($cmd, 0, 8)));
	Renderer::$rlimitOverride = ['soft openfiles' => 65536, 'hard openfiles' => 65536, 'hard totalmem' => 2147483648, 'hard cpu' => 100];
	$cmd = Renderer::command($args, [], $limits);
	check('command: limits capped by the hard limits of the account', array_slice($cmd, 0, 4) === ['/usr/bin/prlimit', '--as=2147483648:2147483648', '--cpu=100:100', '--']);
	Plugin::$confOverride = ['pdf_engine' => 'chromium'];
	Renderer::$rlimitOverride = ['hard data' => 'unlimited', 'hard totalmem' => 'unlimited', 'hard cpu' => 'unlimited'];
	check('command: data limit for Chromium, not address space', array_slice(Renderer::command($args, [], $limits), 0, 4)
		=== ['/usr/bin/prlimit', '--data=4294967296:4294967296', '--cpu=630:660', '--']);
	Plugin::$confOverride = [];
	Renderer::$prlimitOverride = false;
	check('command: without prlimit, sandbox and arguments only', Renderer::command($args, ['/usr/bin/bwrap'], $limits) === array_merge(['/usr/bin/bwrap'], $args));
	Renderer::$prlimitOverride = null;
	Renderer::$rlimitOverride = null;
	Plugin::$confOverride = ['engine_limits' => '0'];
	check('limits: engine_limits = 0 turns them off', Renderer::limits('1024M', 300) === ['memory' => null, 'cpuSoft' => null, 'cpuHard' => null]);
	Plugin::$confOverride = [];
	if (is_executable('/usr/bin/prlimit')) {
		// the limits reach the child (ulimit -v in KiB, -t in seconds)
		$r = Renderer::run(Renderer::command(['/bin/sh', '-c', 'ulimit -v; ulimit -t'], [], $limits), sys_get_temp_dir(), 10);
		check('limits applied to the process: ' . trim(str_replace("\n", ' ', $r['stdout'])), $r['exitCode'] === 0 && preg_split('/\s+/', trim($r['stdout'])) === ['4194304', '630']);
	}
	check('signal: SIGXCPU named', Renderer::signalName(24) === 'SIGXCPU');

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

	// full engine check with stand-ins; a sandbox that leaves the network open is misconfigured
	if ($asRoot && is_executable('/usr/bin/prlimit')) {
		$fake = $sys . '/wkhtmltopdf';
		file_put_contents($fake, <<<'SH'
#!/bin/sh
if [ "$1" = "--version" ]; then [ "$(ulimit -v)" = 4194304 ] && echo "wkhtmltopdf 0.12.6.1 (with patched qt)"; exit 0; fi
for a; do last="$a"; done
printf '%%PDF-1.4\n1 0 obj << /Type /Page >> endobj\n' > "$last"
echo 'LSOK:1:1' >&2
SH);
		chmod($fake, 0755);
		Plugin::$tempOverride = $scratch . '/app/tmp/labelstudio';
		Plugin::$confOverride = [];
		$v = Renderer::version($fake, $scratch);
		check('version: read under the limits of prlimit', $v === ['version' => '0.12.6.1', 'patchedQt' => true]);
		$open = Engine::networkIsolated([]) === false;
		Plugin::$confOverride = ['sandbox_command' => [$bwrap]];
		Engine::reset();
		$state = Engine::check();
		if ($open) {
			check('engine check: sandbox that leaves the network open -> misconfigured', $state['state'] === 'misconfigured' && ($state['sandbox']['networkIsolated'] ?? null) === false
				&& str_contains((string)$state['reason'], 'sandbox_command'), json_encode($state));
		} else {
			check('engine check: rendering in the sandbox, network cut -> ok', $state['state'] === 'ok' && ($state['sandbox']['networkIsolated'] ?? null) === true, json_encode($state));
		}
		Plugin::$confOverride = [];
		Engine::reset();
		$state = Engine::check();
		check('engine check without sandbox: ok, path resolved', $state['state'] === 'ok' && $state['sandbox'] === null && $state['path'] === realpath($fake), json_encode($state));
		Engine::reset();
	}

	// sandbox refused by the server, without then with the chromium-sandbox helper
	if ($asRoot) {
		$fake = $sys . '/chromium';
		Plugin::$confOverride = ['pdf_engine' => 'chromium'];
		foreach (['No usable sandbox!' => 'exit 1', 'Failed to move to new namespace: Operation not permitted' => 'kill -ABRT $$'] as $line => $end) {
			file_put_contents($fake, "#!/bin/sh\n[ \"\$1\" = --version ] && echo 'Chromium 150.0.1.1' && exit 0\necho '$line' >&2\n$end\n");
			chmod($fake, 0755);
			Engine::reset();
			$state = Engine::check();
			check('engine check: "' . $line . '" -> failing, ENGINE_SANDBOX', $state['state'] === 'failing' && str_contains((string)$state['reason'], 'ENGINE_SANDBOX'), json_encode($state));
		}
		unlink($fake);
		Plugin::$confOverride = [];
		Engine::reset();
	}
	check('engine check: result cached per SAPI', (new ReflectionClassConstant(Engine::class, 'CACHE_KEY'))->getValue() === 'engine_cli');

	// temporary directory: .htaccess and empty index.html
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
	Engine::$defaultPathOverride = null;
	Plugin::$confOverride = null;
	Plugin::$tempOverride = null;
	Plugin::$confFileOverride = null;
	Settings::reset();
	Engine::removeDir($scratch);
}

// real rendering
$bin = $argv[1] ?? '/usr/local/bin/wkhtmltopdf';
if (Engine::refusal($bin) === null) {
	$dir = sys_get_temp_dir() . '/labelstudio-tests-' . bin2hex(random_bytes(4));
	mkdir($dir, 0700);
	$v = Renderer::version($bin, $dir);
	check('wkhtmltopdf: version read ' . $v['version'] . ($v['patchedQt'] ? ' (patched Qt)' : ''), $v['version'] !== null);
	file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'essai'));
	$r = Renderer::render($bin, $dir, 30, 20, 'essai', 10);
	check('rendering: test 30 × 20 mm, 1 page, 1 label (' . $r['durationMs'] . ' ms)', $r['ok'] && $r['pages'] === 1 && $r['labels'] === 1);
	// pages 210 mm high: one page per sheet
	foreach ([['A4', 'landscape', 297, 210], ['A5', 'portrait', 148, 210]] as [$paper, $orient, $pw, $ph]) {
		$doc = Document::selftestDocument();
		$doc['template']['sheet'] = array_merge($doc['template']['sheet'], ['paper' => $paper, 'orientation' => $orient, 'cols' => 1, 'rows' => 1]);
		$doc['template']['label'] = array_merge($doc['template']['label'], ['width' => $pw, 'height' => $ph]);
		$doc['sheet'] = $doc['template']['sheet'];
		$doc['records'][] = $doc['records'][0];
		$doc['limits']['maxPages'] = 10;
		file_put_contents($dir . '/document.html', Document::html($doc, 'x'));
		$r = Renderer::render($bin, $dir, $pw, $ph, 'x', 20);
		check("rendering: $paper $orient full page, 2 records, 2 pages (" . ($r['errorCode'] ?? $r['pages']) . ')', $r['ok'] && $r['pages'] === 2);
	}
	$bad = Document::selftestDocument();
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="http://example.org/x.jpg">', Document::html($bad, 'x')));
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 10);
	check('security: http:// image refused (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok'] && $r['errorCode'] === 'ENGINE_RESOURCE_BLOCKED');
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="file:///etc/hostname">', Document::html($bad, 'x')));
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 10);
	check('security: file:///etc/hostname refused (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok']);
	// timeout
	file_put_contents($dir . '/document.html', '<html><body><script>var a=1;</script></body></html>');
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 2);
	check('timeout: without window.status, ENGINE_TIMEOUT (' . $r['durationMs'] . ' ms)', $r['errorCode'] === 'ENGINE_TIMEOUT');
	// rendering engine error
	$big = Document::selftestDocument();
	$big['limits']['maxPages'] = 1;
	$big['records'][] = $big['records'][0];
	file_put_contents($dir . '/document.html', Document::html($big, 'x'));
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 10);
	check('rendering: LSERR TOO_MANY_PAGES -> ENGINE_RENDER_ERROR', $r['errorCode'] === 'ENGINE_RENDER_ERROR' && $r['renderCode'] === 'TOO_MANY_PAGES');
	Engine::removeDir($dir);
} else {
	echo "(wkhtmltopdf missing: rendering tests skipped)\n";
}

// real rendering with Chromium, which refuses to run as root with its sandbox
$bin = $argv[2] ?? '/usr/bin/chromium';
Plugin::$confOverride = ['pdf_engine' => 'chromium'] + ($asRoot ? ['chromium_sandbox' => '0'] : []);
if (Engine::refusal($bin) === null) {
	// as long as the job directory of a usual installation
	$base = sys_get_temp_dir() . '/labelstudio-tests-' . bin2hex(random_bytes(4));
	$dir = $base . '/' . str_repeat('d', 100);
	mkdir($dir, 0700, true);
	$v = Renderer::version($bin, $dir);
	check('Chromium: version read ' . $v['version'], $v['version'] !== null);
	foreach ([[30, 20], [210, 297]] as [$pw, $ph]) {
		$doc = Document::selftestDocument();
		$doc['sheet'] = array_merge($doc['sheet'], ['custom' => ['w' => $pw, 'h' => $ph], 'orientation' => $pw > $ph ? 'landscape' : 'portrait']);
		$doc['records'][] = $doc['records'][0];
		$doc['limits']['maxPages'] = 2;
		file_put_contents($dir . '/document.html', Document::html($doc, 'x'));
		$r = Renderer::render($bin, $dir, $pw, $ph, 'x', 30);
		preg_match('#/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)#', (string)@file_get_contents($r['pdf']), $box);
		check("Chromium: 2 pages of $pw × $ph mm (" . ($r['errorCode'] ?? $r['durationMs'] . ' ms') . ')', $r['ok'] && $r['pages'] === 2 && $r['labels'] === 2
			&& abs((float)($box[1] ?? 0) - $pw * 72 / 25.4) < 1 && abs((float)($box[2] ?? 0) - $ph * 72 / 25.4) < 1, json_encode([$r, $box]));
	}
	// local files, network and injected scripts: blocked by the policy of the document
	$server = proc_open([PHP_BINARY, '-S', '127.0.0.1:8971', '-t', $dir], [2 => ['file', $base . '/requests', 'w']], $pipes);
	usleep(500000);
	@file_get_contents('http://127.0.0.1:8971/witness');
	file_put_contents($base . '/secret.html', '<script>console.log("LSERR:FILE_READ:x")</script>');
	$attack = '<iframe src="file://' . $base . '/secret.html"></iframe><img src="http://127.0.0.1:8971/x.png"><script>console.log("LSERR:INJECTED:x")</script>';
	$html = Document::html(Document::selftestDocument(), 'x');
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf">' . $attack, $html));
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 30);
	check('Chromium: frame on a local file and injected script blocked', $r['renderCode'] === null && $r['labels'] === 1, json_encode($r));
	// without the policy, the closed proxy still cuts the network
	file_put_contents($dir . '/document.html', preg_replace('/<meta http-equiv[^>]*>/', '', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="http://127.0.0.1:8971/x.png">', $html)));
	Renderer::render($bin, $dir, 30, 20, 'x', 30);
	$requests = (string)file_get_contents($base . '/requests');
	check('Chromium: no network request, even without the policy', str_contains($requests, 'witness') && !str_contains($requests, 'x.png'), $requests);
	proc_terminate($server);
	// errors
	file_put_contents($dir . '/document.html', '<html><body></body></html>');
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 30);
	check('Chromium: PDF without LSOK refused', !$r['ok'] && $r['errorCode'] === 'ENGINE_FAILED');
	file_put_contents($dir . '/document.html', '<html><body><script>for (;;) {}</script></body></html>');
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 3);
	check('Chromium: ENGINE_TIMEOUT', $r['errorCode'] === 'ENGINE_TIMEOUT');
	$doc['limits']['maxPages'] = 1;
	file_put_contents($dir . '/document.html', Document::html($doc, 'x'));
	$r = Renderer::render($bin, $dir, 30, 20, 'x', 30);
	check('Chromium: LSERR TOO_MANY_PAGES -> ENGINE_RENDER_ERROR', $r['errorCode'] === 'ENGINE_RENDER_ERROR' && $r['renderCode'] === 'TOO_MANY_PAGES');
	Engine::removeDir($base);
} else {
	echo "(Chromium missing: rendering tests skipped)\n";
}
Plugin::$confOverride = null;

// without the configure right: state only
$full = ['state' => 'ok', 'version' => '0.12.6.1', 'patchedQt' => true, 'path' => '/usr/local/bin/wkhtmltopdf', 'source' => 'path', 'reason' => null, 'sandbox' => null];
check('engine without configure: state only', Engine::publicView($full, false) === ['state' => 'ok']);
check('engine with configure: everything', Engine::publicView($full, true) === $full);

// bounds of jobMemoryLimit, pattern of dateFormat
foreach (['128M' => true, '512M' => true, '1024M' => true, '2G' => true, '2048M' => true, '127M' => false, '64M' => false, '3G' => false, '2049M' => false,
	'4096M' => false, '1G ' => false, '1g' => false, '1024' => false, '99999999M' => false] as $value => $ok) {
	check('jobMemoryLimit ' . var_export($value, true) . ($ok ? ' accepted' : ' refused'), (Settings::validate('jobMemoryLimit', $value) === []) === $ok);
}
foreach (['dd/MM/yyyy' => true, 'yyyy-MM-dd' => true, 'dd.MM.yy' => true, 'dd MM yyyy' => true, 'MM/yyyy' => true, 'yyyy' => true,
	'' => false, '/' => false, 'ddd/MM' => false, 'd/M/y' => false, 'dd/MM/yyyy HH:mm' => false, '<b>dd</b>' => false, "dd\nMM" => false,
	'dd/MM/yyyy\'' => false, 'dd%MM' => false, 'dd/MM/yyyy ' . str_repeat('/', 30) => false, 'dd/MM/yyyy' . "\n" => false] as $value => $ok) {
	check('dateFormat ' . json_encode($value) . ($ok ? ' accepted' : ' refused'), (Settings::validate('dateFormat', $value) === []) === $ok);
}
// wkhtmltopdf errors logged without record values
$secret = 'SECRET-VALEUR-FICHE';
$stderr = "Loading pages (1/6)\n[==>                    ] 10%\r[======>   ] 50%\n"
	. "Warning: file:///var/tmp/labelstudio/jobs/abc/document.html:812 $secret\n"
	. "Warning: file:///var/tmp/labelstudio/jobs/abc/document.html:0 LSCASE:{\"text\":\"$secret\"}\n"
	. "Warning: file:///var/tmp/labelstudio/jobs/abc/document.html:845 LSERR:RENDER_ERROR:" . str_repeat('x', 300) . "\n"
	. "Warning: file:///var/tmp/labelstudio/jobs/abc/document.html:868 LSOK:3:24\n"
	. "Warning: undefined:0 TypeError: $secret is not a function\n"
	. "Counting pages (2/6)\nPrinting pages (6/6)\nPage 1 of 3\nDone\n"
	. "Exit with code 1 due to network error: ContentNotFoundError " . str_repeat('y', 400) . "\n";
$stderr .= "[12:12:1216/154047.4:INFO:CONSOLE:90] \"$secret\", source: file:///x/document.html (90)\n";
$log = Renderer::logExcerpt($stderr);
check('log: no value of a record (console, LSCASE, script error)', !str_contains($log, $secret), $log);
check('log: LSOK and LSERR code kept', str_contains($log, 'LSOK:3:24') && str_contains($log, 'LSERR:RENDER_ERROR:'), $log);
check('log: LSERR message cut', (bool)preg_match('/LSERR:RENDER_ERROR:x{' . Renderer::LOG_LSERR_MAX . '}$/m', $log), $log);
check('log: messages of wkhtmltopdf kept, cut; progress bars left out', str_contains($log, 'Loading pages (1/6)') && str_contains($log, 'Exit with code 1 due to network error')
	&& !str_contains($log, str_repeat('y', Renderer::LOG_LINE_MAX)) && !str_contains($log, '[=='), $log);
check('log: script messages counted', str_contains($log, '[4 message(s) of the page script left out]'), $log);
check('log: at most STDERR_TAIL characters', mb_strlen(Renderer::logExcerpt(str_repeat("Loading pages (1/6)\n", 500))) <= Renderer::STDERR_TAIL);

Plugin::$confOverride = ['pdf_engine' => 'chromium'];
$log = Renderer::logExcerpt("[1:1:INFO:CONSOLE:9] \"first\n$secret\", source: file:///x (9)\nbwrap: denied\n[1:1:ERROR:gpu.cc:1] lost\n");
check('log: Chromium console message on several lines left out, engine and sandbox messages kept', !str_contains($log, $secret) && str_contains($log, 'bwrap: denied') && str_contains($log, 'gpu.cc'), $log);
Plugin::$confOverride = null;

// display templates reading another table: ways around the detection
foreach ([
	'unquoted relativeTo (accepted by the parser of the core)' => '<unit relativeTo=ca_entities>^preferred_labels</unit>',
	'attribute in capitals' => '<UNIT RELATIVETO="CA_ENTITIES">^preferred_labels</UNIT>',
	'spaces and apostrophes' => "<unit relativeTo = ' ca_entities' >^preferred_labels</unit>",
	'tab and line break before the attribute' => "<unit\n\trelativeTo=\"ca_entities\">^preferred_labels</unit>",
	'second code of a list (space)' => '<ifdef code="ca_objects.idno ca_entities.idno">x</ifdef>',
	'second code of a list (|)' => '<ifcount code="ca_objects.idno|ca_entities" min="1">x</ifcount>',
	'second code of a list (comma)' => '<ifnotdef code="ca_objects.idno,ca_entities.idno">x</ifnotdef>',
	'code with ^' => '<ifdef code="^ca_entities.idno">x</ifdef>',
	'expression' => '<expression>length(^ca_entities.preferred_labels)</expression>',
	'if rule' => '<if rule="^ca_entities.idno =~ /x/">x</if>',
	'{^tag} (syntax of the core)' => 'x {^ca_entities.preferred_labels} y',
	'^{tag} (not a tag for the core, refused all the same)' => 'x ^{ca_entities.preferred_labels} y',
	'tag in capitals' => '^CA_Entities.idno',
	'table after the first part' => '^ca_objects.ca_entities.preferred_labels',
	'relationship table' => '<unit relativeTo="ca_objects_x_entities">^relationship_typename</unit>',
	'sort of a unit' => '<unit relativeTo="ca_objects" sort="ca_entities.preferred_labels.surname">^ca_objects.idno</unit>',
	'skipIfExpression' => '<unit relativeTo="ca_objects" skipIfExpression="^ca_entities.idno = 1">^ca_objects.idno</unit>',
	'HTML comment' => '<!-- ^ca_entities.idno -->^ca_objects.idno',
] as $label => $template) {
	$found = FieldCatalog::foreignTables('ca_objects', $template);
	check('other table detected: ' . $label, array_intersect($found, ['ca_entities', 'ca_objects_x_entities']) !== [], json_encode($found));
}
foreach ([
	'same table only' => '^ca_objects.idno <b>^ca_objects.preferred_labels.name</b>',
	'ifdef of the same table' => '<ifdef code="ca_objects.idno">^ca_objects.idno</ifdef>',
	'entity written in the text, not a tag' => 'ca_entities: ^ca_objects.idno',
	'HTML entity in relativeTo (not decoded by the parser of the core)' => '<unit relativeTo="&#99;a_entities">^preferred_labels</unit>',
] as $label => $template) {
	check('no other table: ' . $label, FieldCatalog::foreignTables('ca_objects', $template) === [], json_encode(FieldCatalog::foreignTables('ca_objects', $template)));
}
foreach ([
	'unit related of the same table' => ['<unit relativeTo="ca_objects.related">^ca_objects.idno</unit>', 'ca_objects.related'],
	'tag related of the same table' => ['^ca_objects.related.preferred_labels', 'ca_objects.related'],
	'parent' => ['^ca_objects.parent.idno', 'ca_objects.parent'],
	'children, unquoted' => ['<unit relativeTo=ca_objects.children>^ca_objects.idno</unit>', 'ca_objects.children'],
	'hierarchy in capitals' => ['^CA_OBJECTS.HIERARCHY.preferred_labels', 'ca_objects.hierarchy'],
	'siblings in a code list' => ['<ifcount code="ca_objects.idno;ca_objects.siblings" min="1">x</ifcount>', 'ca_objects.siblings'],
] as $label => [$template, $path]) {
	check('other records of the same table: ' . $label, FieldCatalog::sameTablePaths('ca_objects', $template) === [$path], json_encode(FieldCatalog::sameTablePaths('ca_objects', $template)));
}
check('same table, plain fields: no path', FieldCatalog::sameTablePaths('ca_objects', '^ca_objects.idno ^ca_objects.preferred_labels') === []);
// HTML entities refused: the core decodes the content of a <unit> and evaluates it again as a template
foreach ([false, true] as $acl) {
	Access::$itemCheckingOverride = $acl;
	foreach ([
		'&#94; in a unit' => '<unit relativeTo="ca_objects">&#94;ca_entities.preferred_labels</unit>',
		'&#x5e; in a unit' => '<unit relativeTo="ca_objects">&#x5e;ca_entities.preferred_labels</unit>',
		'&#X5E; in capitals' => '<unit relativeTo="ca_objects">&#X5E;ca_entities.idno</unit>',
		'encoded unit (&lt; &quot;)' => '<unit relativeTo="ca_objects">&lt;unit relativeTo=&quot;ca_entities&quot;&gt;^preferred_labels&lt;/unit&gt;</unit>',
		'entity inside the table name' => '<unit relativeTo="ca_&#101;ntities">^preferred_labels</unit>',
		'double encoding (&amp;#94;)' => '<unit relativeTo="ca_objects"><unit relativeTo="ca_objects">&amp;#94;ca_entities.idno</unit></unit>',
		'named entity in plain text' => '^ca_objects.idno &eacute;',
		'related of the same table, encoded' => '<unit relativeTo="ca_objects">&#94;ca_objects.related.idno</unit>',
	] as $label => $template) {
		$refusal = FieldCatalog::freeTemplateRefusal('ca_objects', ['kind' => 'template', 'template' => $template]);
		check('HTML entity refused' . ($acl ? ' (ACL)' : '') . ': ' . $label, is_string($refusal) && FieldCatalog::hasHtmlEntity($template), (string)$refusal);
	}
}
foreach (['^ca_objects.idno é & < >', 'R&D ^ca_objects.idno', '&#94 without semicolon (not decoded by PHP)'] as $template) {
	check('no entity: ' . $template, !FieldCatalog::hasHtmlEntity($template));
}
Access::$itemCheckingOverride = false;
check('plain template of the table, without ACL: not refused by the entity rule', !FieldCatalog::hasHtmlEntity('^ca_objects.idno <b>x</b>'));
check('fields refused under ACL: none listed when access control is off', FieldCatalog::aclRefusedFields() === []);
Access::$itemCheckingOverride = true;
$refusal = FieldCatalog::freeTemplateRefusal('ca_objects', ['kind' => 'template', 'template' => '<unit relativeTo="ca_objects.related">^ca_objects.idno</unit>']);
check('ACL enabled: related records of the same table refused', is_string($refusal) && str_contains($refusal, 'ca_objects.related'), (string)$refusal);
$refusal = FieldCatalog::freeTemplateRefusal('ca_objects', ['kind' => 'template', 'template' => '<unit relativeTo=ca_entities>^preferred_labels</unit>']);
check('ACL enabled: unquoted relativeTo refused', is_string($refusal) && str_contains($refusal, 'ca_entities'), (string)$refusal);
check('ACL enabled: plain field of the table accepted', FieldCatalog::freeTemplateRefusal('ca_objects', ['kind' => 'template', 'template' => '^ca_objects.idno']) === null);
Access::$itemCheckingOverride = null;

// X-Forwarded-Proto and trusted_proxies ranges
foreach ([['10.1.2.3', '10.1.2.3', true], ['10.1.2.3', '10.0.0.0/8', true], ['10.1.2.3', '10.1.2.0/24', true], ['10.1.3.3', '10.1.2.0/24', false],
	['10.1.2.3', '10.1.2.0/33', false], ['10.1.2.3', '10.1.2.0/x', false], ['::1', '::1', true], ['2001:db8::5', '2001:db8::/32', true], ['2001:db9::5', '2001:db8::/32', false],
	['10.1.2.3', '::/0', false], ['192.168.1.9', '192.168.1.8/31', true], ['192.168.1.10', '192.168.1.8/31', false], ['10.1.2.3', 'evil', false]] as [$ip, $range, $in]) {
	check("address $ip " . ($in ? 'in' : 'outside') . " $range", Http::ipInRange($ip, $range) === $in);
}
$_SERVER['HTTP_HOST'] = 'ca.example';
$_SERVER['HTTP_X_FORWARDED_PROTO'] = 'https';
$_SERVER['REMOTE_ADDR'] = '10.1.2.3';
unset($_SERVER['HTTPS']);
Plugin::$confOverride = [];
check('X-Forwarded-Proto without a declared proxy: ignored', Http::siteOrigin() === 'http://ca.example');
Plugin::$confOverride = ['trusted_proxies' => '127.0.0.1, 10.1.2.0/24'];
check('X-Forwarded-Proto from a declared proxy: https', Http::siteOrigin() === 'https://ca.example');
Plugin::$confOverride = ['trusted_proxies' => ['127.0.0.1']];
check('X-Forwarded-Proto from another address than the declared proxy: ignored', Http::siteOrigin() === 'http://ca.example');
$_SERVER['REMOTE_ADDR'] = '127.0.0.1';
$_SERVER['HTTP_X_FORWARDED_PROTO'] = 'https, http';
check('several values: the first one (proxy reached by the browser)', Http::siteOrigin() === 'https://ca.example');
$_SERVER['HTTPS'] = 'on';
Plugin::$confOverride = [];
check('HTTPS of the web server: https, without any proxy', Http::siteOrigin() === 'https://ca.example');
unset($_SERVER['HTTPS'], $_SERVER['HTTP_X_FORWARDED_PROTO'], $_SERVER['REMOTE_ADDR'], $_SERVER['HTTP_HOST']);
Plugin::$confOverride = null;
foreach (['application/json' => true, 'application/json; charset=utf-8' => true, 'Application/JSON' => true, 'text/plain' => false,
	'application/x-www-form-urlencoded' => false, 'multipart/form-data; boundary=x' => false, 'application/jsonx' => false, '' => false] as $type => $ok) {
	$_SERVER['CONTENT_TYPE'] = $type;
	check('Content-Type ' . json_encode($type) . ($ok ? ' accepted' : ' refused'), Http::isJsonContentType() === $ok);
}
unset($_SERVER['CONTENT_TYPE']);
check('no Content-Type: refused', !Http::isJsonContentType());

// role actions: reset only when the core has the property
check('role actions: static list reset', Access::resetLoadedRoleActions('LsRolesWithList') === true && LsRolesWithList::$s_action_list === null);
check('role actions: property missing (core changed): nothing done, no error', Access::resetLoadedRoleActions('LsRolesWithout') === false);
check('role actions: typed property refusing null: left untouched', Access::resetLoadedRoleActions('LsRolesTyped') === false && LsRolesTyped::$s_action_list === ['raw' => []]);
check('role actions: class missing: false', Access::resetLoadedRoleActions('LsRolesAbsent') === false);
// menu cache of the session
Launcher::$sessionClass = 'LsSession';
check('menu cache: cleared when the entries change', Launcher::syncMenuCache('labelstudio_install') === true && LsSession::$vars['ca_nav_menubar_cache'] === null
	&& LsSession::$vars['ca_nav_menubar_cache_lasttime'] === 0 && LsSession::$vars['labelstudio_menu_entries'] === 'labelstudio_install');
LsSession::$vars['ca_nav_menubar_cache'] = '<menu>';
check('menu cache: kept when the entries are the same', Launcher::syncMenuCache('labelstudio_install') === false && LsSession::$vars['ca_nav_menubar_cache'] === '<menu>');
Launcher::$sessionClass = 'LsSessionNoSet';
check('menu cache: Session without setVar (core changed): nothing done, no error', Launcher::syncMenuCache('x') === false);
Launcher::$sessionClass = 'LsSessionAbsent';
check('menu cache: no Session class: nothing done', Launcher::syncMenuCache('x') === false);
Launcher::$sessionClass = null;

// job claim: GET_LOCK, or one conditional update without it
$claim = static function (array $answers): array {
	Db::$log = [];
	Db::$answers = $answers + ['SELECT worker_pid, status' => [['worker_pid' => getmypid(), 'status' => 'running']], 'UPDATE' => [], 'SELECT RELEASE_LOCK' => [['l' => 1]]];
	$ok = Jobs::claim(42);
	$kinds = array_map(static fn (string $q): string => strtok($q, ' ') . ' ' . (preg_match('/GET_LOCK|RELEASE_LOCK|COUNT\(\*\)|labelstudio_jobs SET/', $q, $m) ? $m[0] : ''), array_values(array_filter(Db::$log, static fn (string $q): bool => !str_starts_with($q, 'SHOW TABLES'))));
	return [$ok, $kinds, Db::$log];
};
[$ok, $kinds, $log] = $claim(['SELECT GET_LOCK' => [['l' => 1]], 'SELECT COUNT(*)' => [['c' => 1]]]);
check('claim: lock taken, count, update, lock released, in this order', $ok === true && $kinds === ['SELECT GET_LOCK', 'SELECT COUNT(*)', 'UPDATE labelstudio_jobs SET', 'SELECT RELEASE_LOCK', 'SELECT '], json_encode($kinds));
check('claim: same lock name taken and released', (bool)array_filter($log, static fn (string $q): bool => str_starts_with($q, 'SELECT GET_LOCK') && str_contains($q, '"' . Jobs::claimLockName() . '"'))
	&& (bool)array_filter($log, static fn (string $q): bool => str_starts_with($q, 'SELECT RELEASE_LOCK') && str_contains($q, '"' . Jobs::claimLockName() . '"')), json_encode($log));
check('claim lock: name of the database in the name (several instances on one MySQL server)', Jobs::claimLockName('ca_musee') === 'labelstudio_claim_ca_musee'
	&& Jobs::claimLockName('ca_archives') !== Jobs::claimLockName('ca_musee'));
check('claim lock: long or unusual database name hashed, 64 characters at most', strlen(Jobs::claimLockName(str_repeat('x', 80))) <= 64 && strlen(Jobs::claimLockName('base avec espaces')) <= 64
	&& Jobs::claimLockName(str_repeat('x', 80)) !== Jobs::claimLockName(str_repeat('y', 80)));
check('claim lock: no database known: base name', Jobs::claimLockName('') === 'labelstudio_claim');
[$ok, $kinds] = $claim(['SELECT GET_LOCK' => [['l' => 1]], 'SELECT COUNT(*)' => [['c' => 2]]]);
check('claim: limit reached under the lock: no update, lock released', $ok === false && $kinds === ['SELECT GET_LOCK', 'SELECT COUNT(*)', 'SELECT RELEASE_LOCK'], json_encode($kinds));
[$ok, $kinds] = $claim(['SELECT GET_LOCK' => [['l' => 0]]]);
check('claim: lock held elsewhere (timeout): false, nothing updated', $ok === false && $kinds === ['SELECT GET_LOCK'], json_encode($kinds));
[$ok, $kinds, $log] = $claim(['SELECT GET_LOCK' => new \RuntimeException('no named locks')]);
$update = array_values(array_filter($log, static fn (string $q): bool => str_starts_with($q, 'UPDATE')))[0] ?? '';
check('claim without named locks: one conditional update holding the count of running jobs and the limit', $ok === true
	&& str_contains($update, "(SELECT r.c FROM (SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'running') AS r) < ?")
	&& str_ends_with($update, ',42,2]') && !in_array('SELECT RELEASE_LOCK', $kinds, true), $update . ' ' . json_encode($kinds));
[$ok, $kinds] = $claim(['SELECT GET_LOCK' => [['l' => null]]]);
check('claim: GET_LOCK error (NULL): conditional update', in_array('UPDATE labelstudio_jobs SET', $kinds, true) && !in_array('SELECT COUNT(*)', $kinds, true), json_encode($kinds));

// wkhtmltopdf removed before the job: ENGINE_MISSING, path and reason in the log only
$renderScratch = sys_get_temp_dir() . '/labelstudio-gone-' . bin2hex(random_bytes(4));
mkdir($renderScratch, 0700, true);
Plugin::$tempOverride = $renderScratch . '/tmp';
$engineMemo = new ReflectionProperty(Engine::class, 'state');
$engineMemo->setValue(null, ['state' => 'ok', 'name' => 'wkhtmltopdf', 'version' => '0.12.6.1', 'path' => $renderScratch . '/bin/wkhtmltopdf', 'source' => 'default']);
Db::$log = [];
Db::$answers = [
	'SELECT * FROM labelstudio_jobs WHERE job_id' => [['job_id' => 7, 'job_key' => str_repeat('b', 32), 'user_id' => 3, 'template_id' => null, 'template_name' => 'Essai',
		'table_num' => 57, 'request' => json_encode(['template' => ['name' => 'Essai'], 'sheet' => [], 'ids' => [1], 'fields' => []]), 'purpose' => 'print', 'labels_done' => 0, 'engine_version' => null]],
	'UPDATE' => [],
];
$GLOBALS['LOGGED'] = [];
try {
	Jobs::process(7);
} finally {
	Plugin::$tempOverride = null;
}
$failed = array_values(array_filter(Db::$log, static fn (string $q): bool => str_starts_with($q, 'UPDATE') && str_contains($q, 'error_code')))[0] ?? '';
$position = static fn (string $start): int => (int)array_key_first(array_filter(Db::$log, static fn (string $q): bool => str_starts_with($q, $start)));
check('rendering: program removed since the state: job failed with ENGINE_MISSING, no process', str_contains($failed, '"ENGINE_MISSING"')
	&& !$loggedHas('[engine.limits_refused]'), $failed . ' ' . json_encode(Db::$log));
check('rendering: checked after the data phase, just before the rendering', $failed !== '' && $position('UPDATE labelstudio_jobs SET progress') < $position('UPDATE labelstudio_jobs SET status = ?, error_code'), json_encode(Db::$log));
check('rendering: message of the job for its owner, without path or reason', $failed !== '' && !str_contains($failed, basename($renderScratch)) && !str_contains($failed, 'regular file'), $failed);
check('rendering: path, reason and stage in the event log (engine.missing)', $loggedHas('[engine.missing]') && $loggedHas(basename($renderScratch)) && $loggedHas('render'), json_encode($GLOBALS['LOGGED']));
check('rendering: state of the engine forgotten after the finding', $engineMemo->getValue() === null);
$engineMemo->setValue(null, null);
// removed during the data phase
if ($asRoot) {
	mkdir($renderScratch . '/bin', 0755, true);
	// another name: [engine.missing] is logged once per path and reason
	$present = $renderScratch . '/bin/wkhtmltopdf-large';
	file_put_contents($present, "#!/bin/sh\nexit 0\n");
	chmod($present, 0755);
	Engine::$systemDirsOverride = [$renderScratch . '/bin'];
	Plugin::$tempOverride = $renderScratch . '/tmp';
	$engineMemo->setValue(null, ['state' => 'ok', 'name' => 'wkhtmltopdf', 'version' => '0.12.6.1', 'path' => $present, 'source' => 'default']);
	ca_users::$onLoad = static fn () => @unlink($present);
	Db::$log = [];
	Db::$answers['SELECT * FROM labelstudio_jobs WHERE job_id'][0]['request'] = json_encode(['template' => ['name' => 'Essai'], 'sheet' => [], 'ids' => [1, 2], 'fields' => []]);
	$GLOBALS['LOGGED'] = [];
	try {
		check('rendering: program accepted when the job starts', Engine::missing((array)$engineMemo->getValue(), 'render') === null);
		Jobs::process(7);
	} finally {
		ca_users::$onLoad = null;
		Engine::$systemDirsOverride = null;
		Plugin::$tempOverride = null;
	}
	$failed = array_values(array_filter(Db::$log, static fn (string $q): bool => str_starts_with($q, 'UPDATE') && str_contains($q, 'error_code')))[0] ?? '';
	check('rendering: program removed during the data phase: ENGINE_MISSING (not ENGINE_FAILED), state forgotten, no limits_refused', str_contains($failed, '"ENGINE_MISSING"')
		&& $engineMemo->getValue() === null && !$loggedHas('[engine.limits_refused]') && $loggedHas('[engine.missing]'), $failed . ' ' . json_encode($GLOBALS['LOGGED']));
	$engineMemo->setValue(null, null);
}
exec('rm -rf ' . escapeshellarg($renderScratch));

// real shipped list and paths: disposable container only (LABELSTUDIO_SYSTEM_TESTS=1, root)
if (getenv('LABELSTUDIO_SYSTEM_TESTS') === '1' && $asRoot && !file_exists('/usr/bin/wkhtmltopdf') && !file_exists('/usr/local/bin/wkhtmltopdf')
	&& is_dir('/usr/local/bin') && fileowner('/usr/local/bin') === 0 && (fileperms('/usr/local/bin') & 0022) === 0) {
	$patched = "#!/bin/sh\necho 'wkhtmltopdf 0.12.6.1 (with patched qt)'\n";
	$debian = "#!/bin/sh\necho 'wkhtmltopdf 0.12.6'\n";
	file_put_contents('/usr/local/bin/wkhtmltopdf', $patched);
	file_put_contents('/usr/bin/wkhtmltopdf', $debian);
	chmod('/usr/local/bin/wkhtmltopdf', 0755);
	chmod('/usr/bin/wkhtmltopdf', 0755);
	$EXT_APP = ['/usr/bin/wkhtmltopdf', '/usr/local/bin/wkhtmltopdf'];
	Plugin::$confOverride = [];
	// rights that allow it to be read
	mkdir(__CA_CONF_DIR__, 0755, true);
	file_put_contents(__CA_CONF_DIR__ . '/external_applications.conf', "wkhtmltopdf_app = [/usr/bin/wkhtmltopdf, /usr/local/bin/wkhtmltopdf]\n");
	chmod(__CA_CONF_DIR__ . '/external_applications.conf', 0644);
	try {
		$loc = Engine::locate();
		check('real Providence list, wkhtmltox and the Debian package both installed: /usr/local/bin/wkhtmltopdf, source default', $loc['state'] === null
			&& $loc['source'] === 'default' && $loc['path'] === '/usr/local/bin/wkhtmltopdf', json_encode($loc));
		$EXT_APP = ['/usr/local/bin/wkhtmltopdf', '/usr/bin/wkhtmltopdf'];
		check('real paths in another order (administrator): respected, source providence', Engine::locate()['source'] === 'providence');
		$EXT_APP = ['/usr/bin/wkhtmltopdf', '/usr/local/bin/wkhtmltopdf'];
		unlink('/usr/local/bin/wkhtmltopdf');
		$loc = Engine::locate();
		check('real Providence list, wkhtmltox absent, only /usr/bin/wkhtmltopdf: detected (source path)', $loc['source'] === 'path' && $loc['path'] === realpath('/usr/bin/wkhtmltopdf'), json_encode($loc));
		Engine::reset();
		$state = Engine::check();
		check('real Providence list, only the Debian package: unsupported (no patched Qt), as before', $state['state'] === 'unsupported' && $state['source'] === 'path', json_encode($state));
		Engine::reset();
	} finally {
		@unlink('/usr/local/bin/wkhtmltopdf');
		@unlink('/usr/bin/wkhtmltopdf');
		$EXT_APP = null;
		Plugin::$confOverride = null;
		exec('rm -rf ' . escapeshellarg(dirname(__CA_CONF_DIR__)));
	}
} else {
	echo "(real paths of the Providence list not tested: set LABELSTUDIO_SYSTEM_TESTS=1 in a disposable container)\n";
}

// SIGKILL only to the engine of the job, run by the same user
$proc = sys_get_temp_dir() . '/labelstudio-proc-' . bin2hex(random_bytes(4));
$me = posix_geteuid();
$key = str_repeat('a', 32);
$engine = "chromium\0file://" . Jobs::jobDir($key) . "/document.html\0";
$other = "chromium\0file://" . Jobs::jobDir(str_repeat('b', 32)) . "/document.html\0";
foreach ([101 => [$engine, "Name:\tchromium\nUid:\t$me\t$me\t$me\t$me\n"], 102 => [$engine, "Uid:\t65534\t65534\t65534\t65534\n"],
	103 => [$other, "Uid:\t$me\t$me\t$me\t$me\n"], 104 => [$engine, null]] as $pid => [$cmd, $status]) {
	mkdir($proc . '/' . $pid, 0755, true);
	file_put_contents($proc . '/' . $pid . '/cmdline', $cmd);
	if ($status !== null) {
		file_put_contents($proc . '/' . $pid . '/status', $status);
	}
}
Jobs::$procRoot = $proc;
try {
	check('kill: engine of the job allowed', Jobs::mayKillEngine(101, $key));
	check('kill: engine run by another user refused', !Jobs::mayKillEngine(102, $key));
	check('kill: identifier reused by another job refused', !Jobs::mayKillEngine(103, $key));
	check('kill: without status, owner of the directory compared', Jobs::mayKillEngine(104, $key));
	check('kill: missing process, pid 0 and 1 refused', !Jobs::mayKillEngine(105, $key) && !Jobs::mayKillEngine(0, $key) && !Jobs::mayKillEngine(1, $key) && !Jobs::mayKillEngine(101, ''));
} finally {
	Jobs::$procRoot = null;
	exec('rm -rf ' . escapeshellarg($proc));
}

echo "\n$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
