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
declare(strict_types=1);

namespace LabelStudio\Print;

use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Plugin;
use LabelStudio\Settings;

/**
 * Lookup and verification of wkhtmltopdf, blocking state
 * (CONTRAT.md § i.1, i.2).
 *
 * The result of the full check is kept in CompositeCache
 * (labelstudio namespace, engine key), tied to the fingerprint of the program
 * (path, size, date, inode) and to the engine keys of conf/labelstudio.conf. On every
 * request: lookup and stat() only; full check if the
 * fingerprint has changed, after 24 hours, or on demand (EngineCheck).
 */
final class Engine
{
	public const MIN_VERSION = '0.12.6';
	public const CHECK_TTL = 86400;
	public const SELFTEST_TIMEOUT = 10;
	private const CACHE_KEY = 'engine';
	private const CACHE_NS = 'labelstudio';

	/** @var array<string, mixed>|null */
	private static ?array $state = null;

	/**
	 * Directories where wkhtmltopdf and the sandbox programs are accepted,
	 * compared after realpath (security plan 1.2). /bin and /usr/sbin are often
	 * links to /usr/bin: both forms are listed.
	 */
	public const SYSTEM_DIRS = ['/usr/bin', '/usr/local/bin', '/bin', '/usr/sbin', '/usr/local/sbin', '/opt/wkhtmltox/bin', '/usr/local/wkhtmltox/bin'];

	/**
	 * Default path of wkhtmltopdf: where the wkhtmltox 0.12.6.1 "with patched
	 * qt" packages of github.com/wkhtmltopdf/packaging install it (Debian,
	 * Ubuntu: apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb). Used when
	 * neither conf/labelstudio.conf nor external_applications.conf gives a
	 * path, before the lookup in SYSTEM_DIRS; the rules of refusal() apply to
	 * it as to any other path.
	 */
	public const DEFAULT_PATH = '/usr/local/bin/wkhtmltopdf';

	/** Tests only: another default path (null: DEFAULT_PATH). */
	public static ?string $defaultPathOverride = null;

	/**
	 * Value of wkhtmltopdf_app shipped in external_applications.conf of
	 * Providence (app/conf). Not a choice of the administrator: ignored, so
	 * that DEFAULT_PATH comes before a /usr/bin/wkhtmltopdf of the Debian or
	 * Ubuntu package (without patched Qt) when both are installed.
	 * Keep it equal to the value shipped by the supported versions of
	 * Providence: if Providence changes it, the new value would be taken for a
	 * choice of the administrator and could again select a binary without
	 * patched Qt.
	 */
	public const PROVIDENCE_SHIPPED = ['/usr/bin/wkhtmltopdf', '/usr/local/bin/wkhtmltopdf'];

	/** Tests only: another shipped list (null: PROVIDENCE_SHIPPED). @var list<string>|null */
	public static ?array $providenceShippedOverride = null;

	/** Seconds between two entries [engine.missing] for the same path and reason. */
	public const MISSING_LOG_TTL = 3600;

	/** Names accepted for wkhtmltopdf (path given and path resolved). */
	private const ENGINE_NAME = '/^wkhtmltopdf(-[A-Za-z0-9._]{1,40})?$/';

	/** Programs accepted as the first item of sandbox_command (conf/labelstudio.conf). */
	public const SANDBOX_PROGRAMS = ['bwrap', 'unshare'];

	/** Tests only: other accepted directories (null: SYSTEM_DIRS). @var list<string>|null */
	public static ?array $systemDirsOverride = null;

	/** Refusals already logged during this request (path|reason). @var array<string, bool> */
	private static array $refusalsLogged = [];

	/** @return list<string> accepted directories, resolved */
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
	 * Why a program may not be run, or null when it may (security plan 1.2):
	 * absolute path, expected name (before and after realpath), regular
	 * executable file, in a directory of the closed list once resolved, file and
	 * directory writable neither by everyone nor by the user of the web server,
	 * owned by root (or, when the web server is not root, by another account
	 * that cannot be the web server). The ownership rules apply when the POSIX
	 * extension is there; is_writable() covers the rest.
	 * @param string $kind 'engine' (wkhtmltopdf) or 'sandbox' (SANDBOX_PROGRAMS)
	 */
	public static function refusal(string $path, string $kind = 'engine'): ?string
	{
		$nameOk = static fn (string $p): bool => $kind === 'engine'
			? (bool)preg_match(self::ENGINE_NAME, basename($p))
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
		// root only (security plan 1.2): no other account may replace the program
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

	/**
	 * Resolved path of an accepted program (the path that is run, never the
	 * path given, so that a link changed after the check is not followed), or
	 * null when refused.
	 */
	public static function resolved(string $path, string $kind = 'engine'): ?string
	{
		if (self::refusal($path, $kind) !== null) {
			return null;
		}
		$real = @realpath($path);
		return $real === false ? null : $real;
	}

	/**
	 * Files that Configuration::load() of Providence reads for a configuration
	 * file: the file itself, then the overrides of the same name in the local
	 * configuration directory, in the configuration of the default theme, the
	 * file named after the application, and the conf/ directories of the themes
	 * (inheritance). Only those that exist.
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
	 * Why a configuration file may not give a program to run (wkhtmltopdf_path
	 * and sandbox_command of conf/labelstudio.conf, wkhtmltopdf_app of
	 * external_applications.conf), or null: each file read for it (see
	 * configFiles()) and its directory must be writable neither by everyone
	 * nor by the user of the web server, nor owned by it (it could change
	 * their mode); when PHP runs as root, owned by root. Whoever can change
	 * these keys chooses what the server runs.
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

	/** Accepted candidate for wkhtmltopdf (see refusal()). */
	public static function isValidCandidate(string $path): bool
	{
		return self::refusal($path, 'engine') === null;
	}

	/**
	 * Logs a refused candidate (ERR engine.path_refused): once per request, and
	 * once per day for the same path and reason when the cache is available.
	 */
	private static function logRefusal(string $path, string $source, string $reason): void
	{
		if (!self::firstLogOf('refusal|' . $source . '|' . $path . '|' . $reason, self::CHECK_TTL)) {
			return;
		}
		EventLog::err('engine.path_refused', 'Program refused: ' . $reason, ['path' => mb_substr($path, 0, 500), 'source' => $source, 'reason' => $reason]);
	}

	/**
	 * True the first time an entry of the event log is asked for this key:
	 * once per request, and once per $ttl seconds when the cache is available
	 * (a user who repeats a request cannot fill ca_eventlog).
	 */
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
				// cache unavailable: logged once per request
			}
		}
		return true;
	}

	/**
	 * Path given by wkhtmltopdf_app of external_applications.conf, or null.
	 * The list is read whole (returnAsArray): the list shipped with Providence
	 * (PROVIDENCE_SHIPPED, same paths in the same order) is ignored without
	 * any entry in the log; another list is read as Providence reads it, its
	 * first existing path. A Providence without the returnAsArray option
	 * returns that first existing path: one of the shipped paths is then taken
	 * for the shipped list.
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
	 * Lookup (§ i.1, security plan 1.2): wkhtmltopdf_path of
	 * conf/labelstudio.conf, then wkhtmltopdf_app of external_applications.conf
	 * when it differs from the list shipped with Providence (providencePath),
	 * then DEFAULT_PATH (source default; refused: logged, the lookup goes on),
	 * then the directories of SYSTEM_DIRS (source path). Never the labelstudio_settings table
	 * (a value left there by an earlier version is ignored, see
	 * Settings::legacyEnginePath), never the PATH of the web server. An invalid
	 * configured source does not fall back to the next one.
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
		$conf = Plugin::conf('wkhtmltopdf_path');
		if ($conf !== null) {
			$path = is_string($conf) ? trim($conf) : '';
			$why = self::confRefusal() ?? (is_string($conf) ? self::refusal($path) : 'not a single path');
			if ($why === null && ($real = self::resolved($path)) !== null) {
				return ['path' => $real, 'source' => 'conf', 'state' => null, 'reason' => null];
			}
			$why ??= 'missing or not a regular file';
			self::logRefusal($path, 'conf', $why);
			return ['path' => $path !== '' ? $path : null, 'source' => 'conf', 'state' => 'misconfigured',
				'reason' => I18n::t('engine.reason.conf_invalid', ['detail' => $why])];
		}
		$providence = self::providencePath();
		if (is_string($providence) && trim($providence) !== '' && defined('__CA_CONF_DIR__')
			&& ($unsafe = self::confRefusal(__CA_CONF_DIR__ . '/external_applications.conf')) !== null) {
			// same rule as conf/labelstudio.conf: a value from a file the web server can change is not trusted. The
			// lookup goes on with the default path and the system directories, whose checks do not depend on any file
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
			// only an existing path counts as a configured source (providencePath returns one)
			if (file_exists($providence)) {
				self::logRefusal($providence, 'providence', $why);
				return ['path' => $providence, 'source' => 'providence', 'state' => 'misconfigured',
					'reason' => I18n::t('engine.reason.providence_invalid', ['detail' => $why])];
			}
		}
		// default path of the wkhtmltox package: same rules as any other path; refused, the lookup goes on
		$default = self::$defaultPathOverride ?? self::DEFAULT_PATH;
		if (file_exists($default)) {
			$why = self::refusal($default);
			if ($why === null && ($real = self::resolved($default)) !== null) {
				return ['path' => $real, 'source' => 'default', 'state' => null, 'reason' => null];
			}
			self::logRefusal($default, 'default', $why ?? 'missing or not a regular file');
		}
		foreach (self::$systemDirsOverride ?? self::SYSTEM_DIRS as $dir) {
			$candidate = rtrim($dir, '/') . '/wkhtmltopdf';
			if ($candidate === $default || !file_exists($candidate)) {
				continue;
			}
			$why = self::refusal($candidate);
			if ($why === null && ($real = self::resolved($candidate)) !== null) {
				return ['path' => $real, 'source' => 'path', 'state' => null, 'reason' => null];
			}
			$why ??= 'missing or not a regular file';
			self::logRefusal($candidate, 'path', $why);
		}
		return ['path' => null, 'source' => null, 'state' => 'missing', 'reason' => I18n::t('engine.reason.missing')];
	}

	/**
	 * Sandbox prefix of conf/labelstudio.conf (sandbox_command, a list such as
	 * [/usr/bin/bwrap, --unshare-net, …]), checked like the path of the
	 * engine: its program must pass refusal(…, 'sandbox'); the other items are
	 * plain arguments (no shell ever reads them). A sandbox that is asked for
	 * but invalid stops the engine (error set), it is never left out.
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
			// the arguments are free (bwrap can run any program): the file that gives them must be safe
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
		// the resolved program is run, not the path given
		$command[0] = $real;
		return ['command' => $command, 'error' => null];
	}

	/**
	 * Reads /proc/net/dev as a process of the sandbox sees it: true when the
	 * only network interface is the loopback (network namespace without
	 * network), false when there is another one, null when it cannot be read.
	 */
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
		$r = Wkhtmltopdf::run(array_merge($sandbox, [$cat, '/proc/net/dev']), sys_get_temp_dir(), 5);
		return $r['exitCode'] === 0 ? self::parseNetDev($r['stdout']) : null;
	}

	/** Interfaces of a /proc/net/dev text: true if loopback only, false if others, null if unreadable. */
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
		$conf = json_encode([Plugin::conf('wkhtmltopdf_path'), Plugin::conf('sandbox_command'), Plugin::conf('engine_limits')]);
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
			// cache unavailable: check done again on the next request
		}
	}

	/**
	 * Current state. $allowCheck = false (hooks): never a process;
	 * without a valid cached result, the state is "failing" (not checked).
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
			// missing or misconfigured: established without a process
			$result = self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason']);
			return self::$state = self::remember($result, $fp, $cached);
		}
		if ($cached && ($cached['fingerprint'] ?? '') === $fp && (time() - (int)($cached['checkedTs'] ?? 0)) < self::CHECK_TTL) {
			return self::$state = $cached['result'];
		}
		if (!$allowCheck) {
			return self::result('failing', $loc['path'], $loc['source'], null, null, I18n::t('engine.reason.not_checked'));
		}
		return self::$state = self::check(true);
	}

	/**
	 * Check made when a PDF job is created (POST Jobs) and again just before
	 * wkhtmltopdf is started for it (Jobs::process, after the data phase): the
	 * program named by the state must still exist, be executable and pass
	 * refusal(). It may have been removed or replaced since the last check of
	 * the installation screen, since the cached state or during a long data
	 * phase. No process is started: realpath and a few stat calls.
	 *
	 * Returns the reason, or null:
	 * - a path in the state (resolved program of a state ok, or the path of a
	 *   configured source that was refused, for example a wkhtmltopdf_path
	 *   naming a file that does not exist): the reason of refusal(), or null
	 *   when the file passes the rules;
	 * - no path and state missing (nothing found anywhere): 'no program found';
	 * - no path otherwise (wkhtmltopdf_path that is not a single path): null.
	 * A null answer for a state that is not ok (version, rendering test,
	 * sandbox, configuration file not safe) leaves ENGINE_UNAVAILABLE.
	 *
	 * A reason is written to the event log (ERR engine.missing, with the path,
	 * its source, the stage and the job), at most once per MISSING_LOG_TTL for
	 * the same path and reason; it is never meant for the user: the API
	 * answers ENGINE_MISSING without path.
	 * @param array<string, mixed> $state Engine::state()
	 * @param string $stage 'create' (POST Jobs) or 'render' (Jobs::process)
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
			EventLog::err('engine.missing', 'wkhtmltopdf missing or refused when a PDF job was ' . ($stage === 'render' ? 'about to be rendered' : 'created') . ': ' . $why, $data);
		}
		return $why;
	}

	public static function isOk(bool $allowCheck = true): bool
	{
		return (self::state($allowCheck)['state'] ?? '') === 'ok';
	}

	/**
	 * Hooks (buttons, results block, menu, § i.2): never a
	 * process. True if the state is ok; false if the program is missing or
	 * misconfigured, or if the last known check failed. When the
	 * 24-hour check has simply expired (program found,
	 * fingerprint unchanged, last result ok or no result), the buttons
	 * are still offered: the host page runs the check again on click. Otherwise
	 * the buttons would disappear for lack of a visit to the host page.
	 */
	public static function launchersAllowed(): bool
	{
		$state = self::state(false);
		if (($state['state'] ?? '') === 'ok') {
			return true;
		}
		if (self::$state !== null) {
			// final finding for this request (missing, misconfigured, verified failure)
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
	 * Full check (§ i.1), ignoring the cache.
	 * @return array<string, mixed>
	 */
	public static function check(bool $updateCache = true): array
	{
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		if ($loc['state'] !== null) {
			$result = self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason']);
		} else {
			$result = self::fullCheck((string)$loc['path'], (string)$loc['source']);
		}
		self::$state = $updateCache ? self::remember($result, $fp, $cached) : $result;
		return self::$state;
	}

	/** @return array<string, mixed> */
	private static function fullCheck(string $path, string $source): array
	{
		if (!function_exists('proc_open')) {
			return self::result('failing', $path, $source, null, null, I18n::t('engine.reason.proc_open'));
		}
		$v = Wkhtmltopdf::version($path);
		if ($v['version'] === null) {
			return self::result('unsupported', $path, $source, null, null, I18n::t('engine.reason.version_unreadable'));
		}
		if (version_compare($v['version'], self::MIN_VERSION, '<')) {
			return self::result('unsupported', $path, $source, $v['version'], $v['patchedQt'], I18n::t('engine.reason.version_old', ['version' => $v['version']]));
		}
		if (!$v['patchedQt']) {
			return self::result('unsupported', $path, $source, $v['version'], false, I18n::t('engine.reason.unpatched', ['version' => $v['version']]));
		}
		// fonts: required as soon as the manifest of lot L4 is shipped
		if (is_file(Plugin::path('fonts/fonts.json')) && !is_readable(Plugin::path('fonts/ttf'))) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.fonts'));
		}
		$tmp = Plugin::tempDir();
		if (!is_dir($tmp) || !is_writable($tmp)) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.tempdir'));
		}
		$dir = $tmp . '/jobs/selftest-' . bin2hex(random_bytes(6));
		if (!@mkdir($dir, 0700, true)) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.tempdir'));
		}
		try {
			file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'labelstudio'));
			// same command line as a job: limits and sandbox included (plan 1.3)
			$r = Wkhtmltopdf::render($path, $dir, 30, 20, 'labelstudio', self::SELFTEST_TIMEOUT);
			if (!$r['ok'] || $r['pages'] !== 1 || $r['labels'] !== 1) {
				$detail = trim(($r['errorCode'] ?? 'ENGINE_FAILED') . ' ' . ($r['message'] ?? ''));
				$res = self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.selftest', ['detail' => $detail]));
				$res['_stderrTail'] = $r['stderrTail'];
				return $res;
			}
		} finally {
			self::removeDir($dir);
		}
		$res = self::result('ok', $path, $source, $v['version'], true, null);
		$sandbox = self::sandbox()['command'];
		if ($sandbox) {
			// the rendering works in the sandbox; is the network really cut there?
			$isolated = self::networkIsolated($sandbox);
			if ($isolated === false) {
				// a sandbox that leaves the network open is not what the configuration asks for
				$res = self::result('misconfigured', $path, $source, $v['version'], true, I18n::t('engine.reason.sandbox_network'));
			}
			$res['sandbox'] = ['configured' => true, 'program' => basename($sandbox[0]), 'networkIsolated' => $isolated];
			if ($isolated !== true) {
				EventLog::err('engine.sandbox_network', $isolated === false
					? 'The sandbox of wkhtmltopdf does not cut the network'
					: 'The network isolation of the sandbox could not be checked', ['program' => $sandbox[0]]);
			}
		}
		return $res;
	}

	/** @return array<string, mixed> EngineState of openapi.yaml */
	private static function result(string $state, ?string $path, ?string $source, ?string $version, ?bool $patched, ?string $reason): array
	{
		return [
			'state' => $state,
			'name' => 'wkhtmltopdf',
			'version' => $version,
			'patchedQt' => $patched,
			'path' => $path,
			'source' => $source,
			'reason' => $reason,
			'checkedAt' => Plugin::isoDate(time()),
			'asyncWorker' => function_exists('fastcgi_finish_request'),
			// sandbox of conf/labelstudio.conf (plan 1.3): null when none is configured
			'sandbox' => null,
			'renderVersion' => Document::usesStub() ? 'stub' : Plugin::VERSION,
		];
	}

	/**
	 * Caches the result and logs state changes (§ i.2):
	 * ERR engine.unavailable on first detection, on every change,
	 * then at most once per 24 hours; SYS engine.ok when back to ok.
	 * @param array<string, mixed> $result @param array<string, mixed>|null $cached
	 * @return array<string, mixed>
	 */
	private static function remember(array $result, string $fp, ?array $cached, bool $forceOkLog = false): array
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
				EventLog::err('engine.unavailable', 'wkhtmltopdf unusable (' . $result['state'] . ')', $data);
				$lastErrLog = $now;
			}
		} elseif ($prevState !== 'ok' || $forceOkLog) {
			EventLog::sys('engine.ok', 'wkhtmltopdf ' . $result['version'] . ' verified', [
				'path' => $result['path'], 'source' => $result['source'], 'version' => $result['version'],
			]);
		}
		// a missing/misconfigured state is not "checked": it is recomputed on every request
		self::cacheSave(['fingerprint' => $fp, 'checkedTs' => $now, 'result' => $result, 'lastErrLog' => $lastErrLog]);
		return $result;
	}

	/** EngineCheck: forced check, engine.ok logged even if the state was already ok. @return array<string, mixed> */
	public static function checkOnDemand(): array
	{
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		$result = ($loc['state'] !== null)
			? self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason'])
			: self::fullCheck((string)$loc['path'], (string)$loc['source']);
		return self::$state = self::remember($result, $fp, $cached, true);
	}

	/** Forgets the state of the request (after a setting change). */
	public static function reset(): void
	{
		self::$state = null;
	}

	/**
	 * Public view: path, source, reason, sandbox and versions reserved for the
	 * configure right (the other users get the state only, security plan 2.1),
	 * which also sees the path left in the table by an earlier version
	 * (ignoredSetting: never run, to be moved to conf/labelstudio.conf).
	 * @param array<string, mixed> $state @return array<string, mixed>
	 */
	public static function publicView(array $state, bool $configure): array
	{
		if (!$configure) {
			// security plan 2.1: the state only, without the versions (wkhtmltopdf, plugin), path or reason
			return [
				'state' => (string)($state['state'] ?? 'missing'), 'name' => 'wkhtmltopdf', 'version' => null, 'patchedQt' => null,
				'path' => null, 'source' => null, 'reason' => null, 'sandbox' => null, 'ignoredSetting' => null,
			];
		}
		$state['sandbox'] ??= null;
		// no longer worth a warning once the path is set in the configuration file
		$state['ignoredSetting'] = Plugin::conf('wkhtmltopdf_path') === null ? Settings::legacyEnginePath() : null;
		return $state;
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
