<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio\Print;

use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Plugin;

/**
 * Lookup and verification of the PDF engine: wkhtmltopdf, or Chromium with pdf_engine = chromium.
 * The check result is cached by program fingerprint for CHECK_TTL; other requests only do a lookup and a stat().
 */
final class Engine
{
	public const CHECK_TTL = 86400;
	public const SELFTEST_TIMEOUT = 20;
	/** Per SAPI: php-fpm may forbid what the command line allows. */
	private const CACHE_KEY = 'engine_' . PHP_SAPI;
	private const CACHE_NS = 'labelstudio';

	/** @var array<string, mixed>|null */
	private static ?array $state = null;

	/** Accepted directories, compared after realpath (/bin and /usr/sbin are often links to /usr/bin). */
	public const SYSTEM_DIRS = ['/usr/bin', '/usr/local/bin', '/bin', '/usr/sbin', '/usr/local/sbin', '/opt/wkhtmltox/bin', '/usr/local/wkhtmltox/bin', '/opt/google/chrome'];

	/** Where the wkhtmltox "with patched qt" packages install the program. */
	public const DEFAULT_PATH = '/usr/local/bin/wkhtmltopdf';

	/** Tests only. */
	public static ?string $defaultPathOverride = null;

	/**
	 * wkhtmltopdf_app as shipped by Providence: not an administrator choice, so ignored.
	 * Keep in sync with Providence, or the Debian build without patched Qt may be selected.
	 */
	public const PROVIDENCE_SHIPPED = ['/usr/bin/wkhtmltopdf', '/usr/local/bin/wkhtmltopdf'];

	/** Tests only. @var list<string>|null */
	public static ?array $providenceShippedOverride = null;

	/** Seconds between two engine.missing entries for the same path and reason. */
	public const MISSING_LOG_TTL = 3600;

	/** Accepted program names. */
	private const NAME_PATTERNS = [
		'wkhtmltopdf' => '/^wkhtmltopdf(-[A-Za-z0-9._]{1,40})?$/',
		'chromium' => '/^(chromium(-browser)?|google-chrome(-stable)?)$/',
	];

	/** Names looked for in SYSTEM_DIRS. */
	private const DETECTED = ['wkhtmltopdf' => ['wkhtmltopdf'], 'chromium' => ['chromium', 'google-chrome-stable']];

	/** Programs accepted as the first item of sandbox_command. */
	public const SANDBOX_PROGRAMS = ['bwrap', 'unshare'];

	/** Tests only. @var list<string>|null */
	public static ?array $systemDirsOverride = null;

	/** Entries already logged by this request. @var array<string, bool> */
	private static array $refusalsLogged = [];

	public static function isChromium(): bool
	{
		return Plugin::conf('pdf_engine') === 'chromium';
	}

	public static function name(): string
	{
		return self::isChromium() ? 'chromium' : 'wkhtmltopdf';
	}

	/** @return list<string> resolved directories */
	private static function systemDirs(): array
	{
		$dirs = [];
		foreach (self::$systemDirsOverride ?? self::SYSTEM_DIRS as $dir) {
			$real = @realpath($dir);
			if ($real !== false) {
				$dirs[] = $real;
			}
		}
		return array_values(array_unique($dirs));
	}

	/**
	 * Why a program may not be run, or null. Nobody but root may be able to replace it.
	 * @param string $kind 'engine' or 'sandbox'
	 */
	public static function refusal(string $path, string $kind = 'engine'): ?string
	{
		$nameOk = static fn (string $p): bool => $kind === 'engine'
			? (bool)preg_match(self::NAME_PATTERNS[self::name()], basename($p))
			: in_array(basename($p), self::SANDBOX_PROGRAMS, true);
		if ($path === '' || $path[0] !== '/' || strlen($path) > 500 || preg_match('/[\x00-\x1F\x7F]/', $path)) {
			return 'not an absolute path';
		}
		if (!$nameOk($path)) {
			return 'unexpected program name';
		}
		$real = @realpath($path);
		if ($real === false || !is_file($real)) {
			return 'missing or not a regular file';
		}
		if (!$nameOk($real)) {
			return 'unexpected program name once resolved';
		}
		if (!is_executable($real)) {
			return 'not executable';
		}
		$dir = dirname($real);
		if (!in_array($dir, self::systemDirs(), true)) {
			return 'outside the accepted directories';
		}
		foreach (['file' => $real, 'directory' => $dir] as $what => $p) {
			$mode = @fileperms($p);
			if ($mode === false) {
				return $what . ' unreadable';
			}
			if ($mode & 0002) {
				return $what . ' writable by everyone';
			}
		}
		$euid = function_exists('posix_geteuid') ? posix_geteuid() : null;
		if ($euid !== 0 && (is_writable($real) || is_writable($dir))) {
			return 'writable by the web server user';
		}
		// is_writable() is not enough: the owner could change the mode
		foreach (['file' => $real, 'directory' => $dir] as $what => $p) {
			$owner = @fileowner($p);
			if ($owner === false) {
				return $what . ' owner unknown';
			}
			if ($owner !== 0) {
				return $what . ' not owned by root';
			}
		}
		return null;
	}

	/** Resolved path, the only one to run: a link changed after the check is not followed. Null when refused. */
	public static function resolved(string $path, string $kind = 'engine'): ?string
	{
		if (self::refusal($path, $kind) !== null) {
			return null;
		}
		$real = @realpath($path);
		return $real === false ? null : $real;
	}

	/**
	 * Existing files that Configuration::load() merges for this one: local, theme and application overrides.
	 * @return list<string>
	 */
	public static function configFiles(string $file): array
	{
		$name = basename($file);
		$list = [$file];
		if (defined('__CA_LOCAL_CONFIG_DIRECTORY__')) {
			$list[] = __CA_LOCAL_CONFIG_DIRECTORY__ . '/' . $name;
			if (defined('__CA_APP_NAME__')) {
				$list[] = __CA_LOCAL_CONFIG_DIRECTORY__ . '/' . pathinfo($name, PATHINFO_FILENAME) . '_' . __CA_APP_NAME__ . '.' . pathinfo($name, PATHINFO_EXTENSION);
			}
		}
		if (defined('__CA_DEFAULT_THEME_CONFIG_DIRECTORY__')) {
			$list[] = __CA_DEFAULT_THEME_CONFIG_DIRECTORY__ . '/' . $name;
		}
		if (defined('__CA_THEMES_DIR__')) {
			foreach (glob(__CA_THEMES_DIR__ . '/*/conf/' . $name) ?: [] as $themed) {
				$list[] = $themed;
			}
		}
		return array_values(array_unique(array_filter($list, 'file_exists')));
	}

	/**
	 * Why a configuration file may not name a program to run, or null.
	 * Whoever can write to it, its overrides or their directories chooses what the server runs.
	 * @param string|null $file null: conf/labelstudio.conf
	 */
	public static function confRefusal(?string $file = null): ?string
	{
		$files = self::configFiles($file ?? Plugin::confFile());
		if (!$files) {
			return 'configuration file unreadable';
		}
		$euid = function_exists('posix_geteuid') ? posix_geteuid() : null;
		foreach ($files as $one) {
			$real = @realpath($one);
			if ($real === false || !is_file($real)) {
				return 'configuration file unreadable';
			}
			foreach (['configuration file' => $real, 'configuration directory' => dirname($real)] as $what => $p) {
				$mode = @fileperms($p);
				$owner = @fileowner($p);
				if ($mode === false || $owner === false) {
					return $what . ' unreadable (' . $real . ')';
				}
				if ($mode & 0002) {
					return $what . ' writable by everyone (' . $real . ')';
				}
				if ($euid !== 0 && is_writable($p)) {
					return $what . ' writable by the web server user (' . $real . ')';
				}
				if ($euid !== null && ($owner === $euid && $euid !== 0 || $euid === 0 && $owner !== 0)) {
					return $what . ' owned by the user of the web server (' . $real . ')';
				}
			}
		}
		return null;
	}

	private static function logRefusal(string $path, string $source, string $reason): void
	{
		if (!self::firstLogOf('refusal|' . $source . '|' . $path . '|' . $reason, self::CHECK_TTL)) {
			return;
		}
		EventLog::err('engine.path_refused', 'Program refused: ' . $reason, ['path' => mb_substr($path, 0, 500), 'source' => $source, 'reason' => $reason]);
	}

	/** True once per request and per $ttl, so that repeated requests cannot fill ca_eventlog. */
	private static function firstLogOf(string $key, int $ttl): bool
	{
		if (isset(self::$refusalsLogged[$key])) {
			return false;
		}
		self::$refusalsLogged[$key] = true;
		if (class_exists('\CompositeCache')) {
			$cacheKey = 'log_' . sha1($key);
			try {
				if (\CompositeCache::fetch($cacheKey, self::CACHE_NS)) {
					return false;
				}
				\CompositeCache::save($cacheKey, 1, self::CACHE_NS, $ttl);
			} catch (\Throwable $e) {
				// cache unavailable: once per request
			}
		}
		return true;
	}

	/**
	 * wkhtmltopdf_app of external_applications.conf, or null when it is the list shipped by Providence.
	 * Versions without returnAsArray return the first existing path: a shipped path then counts as the shipped list.
	 */
	private static function providencePath(): ?string
	{
		if (!function_exists('caGetExternalApplicationPath')) {
			return null;
		}
		try {
			$value = caGetExternalApplicationPath('wkhtmltopdf', ['returnAsArray' => true]);
		} catch (\Throwable $e) {
			return null;
		}
		$shipped = self::$providenceShippedOverride ?? self::PROVIDENCE_SHIPPED;
		if (is_string($value)) {
			$value = trim($value);
			return ($value === '' || in_array($value, $shipped, true)) ? null : $value;
		}
		if (!is_array($value)) {
			return null;
		}
		$list = [];
		foreach ($value as $p) {
			if (is_string($p) && trim($p) !== '') {
				$list[] = trim($p);
			}
		}
		if (!$list || $list === $shipped) {
			return null;
		}
		foreach ($list as $p) {
			if (file_exists($p)) {
				return $p;
			}
		}
		return null;
	}

	/**
	 * wkhtmltopdf: wkhtmltopdf_path, wkhtmltopdf_app, DEFAULT_PATH, SYSTEM_DIRS. Chromium: chromium_path, SYSTEM_DIRS.
	 * Never the settings table nor PATH, never the other engine.
	 * An invalid configured path is an error, not a reason to try the next source.
	 * @return array{path: ?string, source: ?string, state: ?string, reason: ?string}
	 */
	public static function locate(): array
	{
		$loc = self::locateProgram();
		if ($loc['state'] === null) {
			$sandbox = self::sandbox();
			if ($sandbox['error'] !== null) {
				return ['path' => $loc['path'], 'source' => $loc['source'], 'state' => 'misconfigured', 'reason' => $sandbox['error']];
			}
		}
		return $loc;
	}

	/** @return array{path: ?string, source: ?string, state: ?string, reason: ?string} */
	private static function locateProgram(): array
	{
		if (!in_array(Plugin::conf('pdf_engine') ?? 'wkhtmltopdf', ['wkhtmltopdf', 'chromium'], true)) {
			return ['path' => null, 'source' => 'conf', 'state' => 'misconfigured', 'reason' => I18n::t('engine.reason.engine_unknown')];
		}
		if (self::isChromium() && Plugin::confOff('chromium_sandbox') && ($why = self::confRefusal()) !== null) {
			return ['path' => null, 'source' => 'conf', 'state' => 'misconfigured',
				'reason' => I18n::t('engine.reason.conf_invalid', ['option' => 'chromium_sandbox', 'detail' => $why])];
		}
		$option = self::name() . '_path';
		$conf = Plugin::conf($option);
		if ($conf !== null) {
			$path = is_string($conf) ? trim($conf) : '';
			$why = self::confRefusal() ?? (is_string($conf) ? self::refusal($path) : 'not a single path');
			if ($why === null && ($real = self::resolved($path)) !== null) {
				return ['path' => $real, 'source' => 'conf', 'state' => null, 'reason' => null];
			}
			$why ??= 'missing or not a regular file';
			self::logRefusal($path, 'conf', $why);
			return ['path' => $path !== '' ? $path : null, 'source' => 'conf', 'state' => 'misconfigured',
				'reason' => I18n::t('engine.reason.conf_invalid', ['option' => $option, 'detail' => $why])];
		}
		if (self::isChromium()) {
			return self::detect();
		}
		$providence = self::providencePath();
		if (is_string($providence) && trim($providence) !== '' && defined('__CA_CONF_DIR__')
			&& ($unsafe = self::confRefusal(__CA_CONF_DIR__ . '/external_applications.conf')) !== null) {
			// untrusted file: ignore its value, the next sources do not depend on it
			self::logRefusal(trim($providence), 'providence', $unsafe);
			$providence = null;
		}
		if (is_string($providence) && trim($providence) !== '') {
			$providence = trim($providence);
			$why = self::refusal($providence);
			if ($why === null && ($real = self::resolved($providence)) !== null) {
				return ['path' => $real, 'source' => 'providence', 'state' => null, 'reason' => null];
			}
			$why ??= 'missing or not a regular file';
			if (file_exists($providence)) {
				self::logRefusal($providence, 'providence', $why);
				return ['path' => $providence, 'source' => 'providence', 'state' => 'misconfigured',
					'reason' => I18n::t('engine.reason.providence_invalid', ['detail' => $why])];
			}
		}
		$default = self::$defaultPathOverride ?? self::DEFAULT_PATH;
		if (file_exists($default)) {
			$why = self::refusal($default);
			if ($why === null && ($real = self::resolved($default)) !== null) {
				return ['path' => $real, 'source' => 'default', 'state' => null, 'reason' => null];
			}
			self::logRefusal($default, 'default', $why ?? 'missing or not a regular file');
		}
		return self::detect($default);
	}

	/** @return array{path: ?string, source: ?string, state: ?string, reason: ?string} */
	private static function detect(?string $skip = null): array
	{
		foreach (self::$systemDirsOverride ?? self::SYSTEM_DIRS as $dir) {
			foreach (self::DETECTED[self::name()] as $program) {
				$candidate = rtrim($dir, '/') . '/' . $program;
				if ($candidate === $skip || !file_exists($candidate)) {
					continue;
				}
				$why = self::refusal($candidate);
				if ($why === null && ($real = self::resolved($candidate)) !== null) {
					return ['path' => $real, 'source' => 'path', 'state' => null, 'reason' => null];
				}
				self::logRefusal($candidate, 'path', $why ?? 'missing or not a regular file');
			}
		}
		return ['path' => null, 'source' => null, 'state' => 'missing', 'reason' => I18n::t('engine.reason.missing_' . self::name())];
	}

	/**
	 * Checked sandbox_command prefix. An invalid sandbox stops the engine, it is never skipped.
	 * @return array{command: list<string>, error: ?string}
	 */
	public static function sandbox(): array
	{
		$conf = Plugin::conf('sandbox_command');
		if ($conf === null) {
			return ['command' => [], 'error' => null];
		}
		$fail = static fn (string $why): array => ['command' => [], 'error' => I18n::t('engine.reason.sandbox_invalid', ['detail' => $why])];
		if (($why = self::confRefusal()) !== null) {
			// bwrap can run any program, so the file giving its arguments must be safe
			return $fail($why);
		}
		if (!is_array($conf) || !array_is_list($conf) || !$conf) {
			return $fail('a list [program, arguments…] is expected');
		}
		if (count($conf) > 64) {
			return $fail('64 items at most');
		}
		$command = [];
		foreach ($conf as $item) {
			if (!is_string($item) || $item === '' || strlen($item) > 500 || preg_match('/[\x00-\x1F\x7F]/', $item)) {
				return $fail('invalid item');
			}
			$command[] = $item;
		}
		$why = self::refusal($command[0], 'sandbox');
		$real = $why === null ? self::resolved($command[0], 'sandbox') : null;
		if ($real === null) {
			$why ??= 'missing or not a regular file';
			self::logRefusal($command[0], 'sandbox', $why);
			return $fail($why);
		}
		$command[0] = $real;
		return ['command' => $command, 'error' => null];
	}

	/** True when the sandbox only sees the loopback interface, null when unknown. */
	public static function networkIsolated(array $sandbox): ?bool
	{
		$cat = null;
		foreach (['/usr/bin/cat', '/bin/cat'] as $c) {
			if (@is_executable($c)) {
				$cat = $c;
				break;
			}
		}
		if ($cat === null || !function_exists('proc_open')) {
			return null;
		}
		$r = Renderer::run(array_merge($sandbox, [$cat, '/proc/net/dev']), sys_get_temp_dir(), 5);
		return $r['exitCode'] === 0 ? self::parseNetDev($r['stdout']) : null;
	}

	/** True if loopback only, null if unreadable. */
	public static function parseNetDev(string $text): ?bool
	{
		$names = [];
		foreach (explode("\n", $text) as $line) {
			if (preg_match('/^\s*([^\s:|]+):/', $line, $m)) {
				$names[] = $m[1];
			}
		}
		if (!$names) {
			return null;
		}
		return array_diff($names, ['lo']) === [];
	}

	private static function fingerprint(?string $path): string
	{
		$conf = json_encode(array_map([Plugin::class, 'conf'],
			['pdf_engine', 'wkhtmltopdf_path', 'chromium_path', 'chromium_sandbox', 'sandbox_command', 'engine_limits']));
		if ($path === null) {
			return 'none|' . $conf;
		}
		$st = @stat($path);
		return implode('|', [$path, $st['size'] ?? 0, $st['mtime'] ?? 0, $st['ino'] ?? 0, $conf]);
	}

	/** @return array<string, mixed>|null */
	private static function cacheFetch(): ?array
	{
		if (!class_exists('\CompositeCache')) {
			return null;
		}
		try {
			$v = \CompositeCache::fetch(self::CACHE_KEY, self::CACHE_NS);
			return is_array($v) ? $v : null;
		} catch (\Throwable $e) {
			return null;
		}
	}

	/** @param array<string, mixed> $value */
	private static function cacheSave(array $value): void
	{
		if (!class_exists('\CompositeCache')) {
			return;
		}
		try {
			\CompositeCache::save(self::CACHE_KEY, $value, self::CACHE_NS, self::CHECK_TTL * 2);
		} catch (\Throwable $e) {
			// cache unavailable: checked again on the next request
		}
	}

	/**
	 * $allowCheck = false never starts a process: without a cached result the state is "failing".
	 * @return array<string, mixed>
	 */
	public static function state(bool $allowCheck = true): array
	{
		if (self::$state !== null) {
			return self::$state;
		}
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		if ($loc['state'] !== null) {
			$result = self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason']);
			return self::$state = self::remember($result, $fp, $cached);
		}
		if ($cached && ($cached['fingerprint'] ?? '') === $fp && (time() - (int)($cached['checkedTs'] ?? 0)) < self::CHECK_TTL) {
			return self::$state = $cached['result'];
		}
		if (!$allowCheck) {
			return self::result('failing', $loc['path'], $loc['source'], null, null, I18n::t('engine.reason.not_checked'));
		}
		return self::$state = self::check();
	}

	/**
	 * Reason when the program has disappeared or is refused since the last check, or null. Starts no process.
	 * The reason holds a path: event log only, never shown to the user.
	 * @param array<string, mixed> $state Engine::state()
	 * @param string $stage 'create' or 'render'
	 */
	public static function missing(array $state, string $stage, ?string $job = null): ?string
	{
		$path = (is_string($state['path'] ?? null) && $state['path'] !== '') ? (string)$state['path'] : null;
		if ($path !== null) {
			$why = self::refusal($path);
		} else {
			$why = (($state['state'] ?? '') === 'missing') ? 'no program found' : null;
		}
		if ($why === null) {
			return null;
		}
		if (self::firstLogOf('missing|' . $path . '|' . $why, self::MISSING_LOG_TTL)) {
			$data = ['stage' => $stage, 'path' => $path !== null ? mb_substr($path, 0, 500) : null, 'source' => $state['source'] ?? null, 'reason' => $why];
			if ($job !== null) {
				$data['job'] = $job;
			}
			EventLog::err('engine.missing', self::name() . ' missing or refused when a PDF job was ' . ($stage === 'render' ? 'about to be rendered' : 'created') . ': ' . $why, $data);
		}
		return $why;
	}

	public static function isOk(): bool
	{
		return (self::state()['state'] ?? '') === 'ok';
	}

	/**
	 * For the hooks: never starts a process.
	 * Still true when the check has merely expired: opening the plugin runs it again.
	 */
	public static function launchersAllowed(): bool
	{
		$state = self::state(false);
		if (($state['state'] ?? '') === 'ok') {
			return true;
		}
		if (self::$state !== null) {
			// final for this request: missing, misconfigured or failed check
			return false;
		}
		$loc = self::locate();
		if ($loc['state'] !== null) {
			return false;
		}
		$cached = self::cacheFetch();
		if (!$cached) {
			return true;
		}
		if (($cached['fingerprint'] ?? '') !== self::fingerprint($loc['path'])) {
			return true;
		}
		return (($cached['result']['state'] ?? '') === 'ok');
	}

	/**
	 * Full check, ignoring the cache. $logOk: engine.ok is logged even without a state change.
	 * @return array<string, mixed>
	 */
	public static function check(bool $logOk = false): array
	{
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		$result = ($loc['state'] !== null)
			? self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason'])
			: self::fullCheck((string)$loc['path'], (string)$loc['source']);
		return self::$state = self::remember($result, $fp, $cached, $logOk);
	}

	/** @return array<string, mixed> */
	private static function fullCheck(string $path, string $source): array
	{
		if (!function_exists('proc_open')) {
			return self::result('failing', $path, $source, null, null, I18n::t('engine.reason.proc_open'));
		}
		if (is_file(Plugin::path('fonts/fonts.json')) && !is_readable(Plugin::path('fonts/ttf'))) {
			return self::result('failing', $path, $source, null, null, I18n::t('engine.reason.fonts'));
		}
		$tmp = Plugin::tempDir();
		$dir = $tmp . '/jobs/selftest-' . bin2hex(random_bytes(6));
		if (!is_dir($tmp) || !is_writable($tmp) || !@mkdir($dir, 0700, true)) {
			return self::result('failing', $path, $source, null, null, I18n::t('engine.reason.tempdir'));
		}
		try {
			$v = Renderer::version($path, $dir);
			if ($v['version'] === null) {
				return self::result('unsupported', $path, $source, null, null, I18n::t('engine.reason.version_unreadable'));
			}
			$min = self::isChromium() ? Chromium::MIN_VERSION : Wkhtmltopdf::MIN_VERSION;
			if (version_compare($v['version'], $min, '<')) {
				return self::result('unsupported', $path, $source, $v['version'], $v['patchedQt'], I18n::t('engine.reason.version_old', ['version' => $v['version'], 'min' => $min]));
			}
			if ($v['patchedQt'] === false) {
				return self::result('unsupported', $path, $source, $v['version'], false, I18n::t('engine.reason.unpatched', ['version' => $v['version']]));
			}
			file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'labelstudio'));
			// same limits and sandbox as a real job
			$r = Renderer::render($path, $dir, 30, 20, 'labelstudio', self::SELFTEST_TIMEOUT);
			if (!$r['ok'] || $r['pages'] !== 1 || $r['labels'] !== 1) {
				$detail = trim(($r['errorCode'] ?? 'ENGINE_FAILED') . ' ' . ($r['message'] ?? ''));
				$res = self::result('failing', $path, $source, $v['version'], $v['patchedQt'], I18n::t('engine.reason.selftest', ['detail' => $detail]));
				$res['_stderrTail'] = $r['stderrTail'];
				return $res;
			}
		} finally {
			self::removeDir($dir);
		}
		$res = self::result('ok', $path, $source, $v['version'], $v['patchedQt'], null);
		$sandbox = self::sandbox()['command'];
		if ($sandbox) {
			$isolated = self::networkIsolated($sandbox);
			if ($isolated === false) {
				$res = self::result('misconfigured', $path, $source, $v['version'], $v['patchedQt'], I18n::t('engine.reason.sandbox_network'));
			}
			$res['sandbox'] = ['program' => basename($sandbox[0]), 'networkIsolated' => $isolated];
			if ($isolated !== true) {
				EventLog::err('engine.sandbox_network', $isolated === false
					? 'The sandbox does not cut the network'
					: 'The network isolation of the sandbox could not be checked', ['program' => $sandbox[0]]);
			}
		}
		return $res;
	}

	/** @return array<string, mixed> */
	private static function result(string $state, ?string $path, ?string $source, ?string $version, ?bool $patched, ?string $reason): array
	{
		return [
			'state' => $state,
			'name' => self::name(),
			'version' => $version,
			'patchedQt' => $patched,
			'path' => $path,
			'source' => $source,
			'reason' => $reason,
			'sandbox' => null,
		];
	}

	/**
	 * Caches the result and logs state changes; a lasting failure is logged again every CHECK_TTL.
	 * @param array<string, mixed> $result @param array<string, mixed>|null $cached
	 * @return array<string, mixed>
	 */
	private static function remember(array $result, string $fp, ?array $cached, bool $logOk = false): array
	{
		$tail = $result['_stderrTail'] ?? null;
		unset($result['_stderrTail']);
		$prevState = $cached['result']['state'] ?? null;
		$lastErrLog = (int)($cached['lastErrLog'] ?? 0);
		$now = time();
		if ($result['state'] !== 'ok') {
			if ($prevState !== $result['state'] || ($now - $lastErrLog) >= self::CHECK_TTL) {
				$data = ['state' => $result['state'], 'path' => $result['path'], 'source' => $result['source'],
					'version' => $result['version'], 'reason' => $result['reason']];
				if ($tail) {
					$data['stderr'] = $tail;
				}
				EventLog::err('engine.unavailable', $result['name'] . ' unusable (' . $result['state'] . ')', $data);
				$lastErrLog = $now;
			}
		} elseif ($prevState !== 'ok' || $logOk) {
			EventLog::sys('engine.ok', $result['name'] . ' ' . $result['version'] . ' verified', [
				'path' => $result['path'], 'source' => $result['source'], 'version' => $result['version'],
			]);
		}
		self::cacheSave(['fingerprint' => $fp, 'checkedTs' => $now, 'result' => $result, 'lastErrLog' => $lastErrLog]);
		return $result;
	}

	public static function reset(): void
	{
		self::$state = null;
	}

	/**
	 * Path, versions and reasons are only shown to users with the configure right.
	 * @param array<string, mixed> $state @return array<string, mixed>
	 */
	public static function publicView(array $state, bool $configure): array
	{
		return $configure ? $state : ['state' => $state['state']];
	}

	public static function removeDir(string $dir): void
	{
		if (!is_dir($dir) || is_link($dir)) {
			return;
		}
		foreach (scandir($dir) ?: [] as $f) {
			if ($f === '.' || $f === '..') {
				continue;
			}
			$p = $dir . '/' . $f;
			if (is_dir($p) && !is_link($p)) {
				self::removeDir($p);
			} else {
				@unlink($p);
			}
		}
		@rmdir($dir);
	}
}
