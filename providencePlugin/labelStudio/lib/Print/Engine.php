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
 * (path, size, date, inode) and to the wkhtmltopdfPath setting. On every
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
	 * Accepted candidate: absolute path of an executable regular file whose
	 * name starts with wkhtmltopdf.
	 */
	public static function isValidCandidate(string $path): bool
	{
		if ($path === '' || $path[0] !== '/' || str_contains($path, "\0")) {
			return false;
		}
		if (strncmp(basename($path), 'wkhtmltopdf', 11) !== 0) {
			return false;
		}
		$real = @realpath($path);
		return $real !== false && is_file($real) && is_executable($real);
	}

	/**
	 * Lookup (§ i.1): setting, then external_applications.conf, then PATH,
	 * /usr/local/bin and /usr/bin. An invalid configured source does not fall
	 * back to the next one.
	 * @return array{path: ?string, source: ?string, state: ?string, reason: ?string}
	 */
	public static function locate(): array
	{
		$setting = (string)(Settings::get('wkhtmltopdfPath') ?? '');
		if ($setting !== '') {
			return self::isValidCandidate($setting)
				? ['path' => $setting, 'source' => 'setting', 'state' => null, 'reason' => null]
				: ['path' => $setting, 'source' => 'setting', 'state' => 'misconfigured', 'reason' => I18n::t('engine.reason.setting_invalid')];
		}
		$providence = null;
		if (function_exists('caGetExternalApplicationPath')) {
			try {
				$providence = caGetExternalApplicationPath('wkhtmltopdf');
			} catch (\Throwable $e) {
				$providence = null;
			}
		}
		if (is_string($providence) && trim($providence) !== '') {
			$providence = trim($providence);
			if (self::isValidCandidate($providence)) {
				return ['path' => $providence, 'source' => 'providence', 'state' => null, 'reason' => null];
			}
			// Providence lists several default paths: only an existing path
			// counts as a configured source.
			if (file_exists($providence)) {
				return ['path' => $providence, 'source' => 'providence', 'state' => 'misconfigured', 'reason' => I18n::t('engine.reason.providence_invalid')];
			}
		}
		$dirs = array_filter(explode(':', (string)getenv('PATH')));
		$dirs[] = '/usr/local/bin';
		$dirs[] = '/usr/bin';
		foreach (array_unique($dirs) as $dir) {
			$candidate = rtrim($dir, '/') . '/wkhtmltopdf';
			if ($dir !== '' && $dir[0] === '/' && self::isValidCandidate($candidate)) {
				return ['path' => $candidate, 'source' => 'path', 'state' => null, 'reason' => null];
			}
		}
		return ['path' => null, 'source' => null, 'state' => 'missing', 'reason' => I18n::t('engine.reason.missing')];
	}

	private static function fingerprint(?string $path): string
	{
		$setting = (string)(Settings::get('wkhtmltopdfPath') ?? '');
		if ($path === null) {
			return 'none|' . $setting;
		}
		$st = @stat($path);
		return implode('|', [$path, $st['size'] ?? 0, $st['mtime'] ?? 0, $st['ino'] ?? 0, $setting]);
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
		return self::result('ok', $path, $source, $v['version'], true, null);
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

	/** Public view: path, source and reason reserved for the configure right. @param array<string, mixed> $state @return array<string, mixed> */
	public static function publicView(array $state, bool $configure): array
	{
		if (!$configure) {
			$state['path'] = null;
			$state['source'] = null;
			$state['reason'] = null;
		}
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
