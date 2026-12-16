<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Asks the web server, without a session, whether it serves plugin and temporary files directly.
 * .htaccess has no effect under nginx or with AllowOverride None. Anything unclear is "unverified".
 * No SSRF: the request goes to SERVER_ADDR only, the Host header just selects the virtual host.
 */
final class Exposure
{
	public const CACHE_KEY = 'exposure';
	private const CACHE_NS = 'labelstudio';
	public const CACHE_TTL = 3600;
	public const TIMEOUT = 3.0;

	/** Harmless file, with an extension that the .htaccess of Providence lets through. */
	public const PLUGIN_WITNESS = 'fonts/fonts.json';

	/**
	 * Tests only: fn(url, host header, timeout) returning the status, or null without an answer.
	 * @var (callable(string, string, float): ?int)|null
	 */
	public static $client = null;

	/** @return array<string, mixed> */
	public static function state(bool $allowCheck = false): array
	{
		$cached = self::cacheFetch();
		if ($cached !== null) {
			return $cached;
		}
		return $allowCheck ? self::check() : self::result('unverified', [], I18n::t('exposure.reason.not_checked'));
	}

	/** @return array<string, mixed> */
	public static function check(): array
	{
		$tmp = Plugin::tempDir();
		// not Plugin::path(), already resolved when the plugin directory is a link
		$plugin = (defined('__CA_BASE_DIR__') ? rtrim((string)__CA_BASE_DIR__, '/') : '') . '/app/plugins/labelStudio/' . self::PLUGIN_WITNESS;
		$paths = ['plugin' => is_file($plugin) ? self::urlPathOf($plugin) : null, 'temp' => self::urlPathOf($tmp . '/index.html')];
		$base = self::baseUrl();
		if (is_string($base['error'] ?? null)) {
			return self::remember(self::result('unverified', [], $base['error'], $paths));
		}
		// control request: if Providence itself does not answer, a refusal proves nothing
		$positive = self::probe('positive', Plugin::urlRoot() . '/index.php', $base);
		$positive['state'] = ($positive['status'] !== null && $positive['status'] >= 200 && $positive['status'] < 400) ? 'reachable' : 'unverified';
		$items = [$positive];
		$items[] = self::probe('plugin', $paths['plugin'], $base);
		$witness = $tmp . '/exposure-' . bin2hex(random_bytes(8)) . '.pdf';
		if ($paths['temp'] === null) {
			// outside the web root, unresolved path included
			$items[] = ['target' => 'temp', 'path' => null, 'status' => null, 'state' => 'protected', 'note' => 'outside the web root'];
		} elseif (@file_put_contents($witness, "%PDF-1.4\n% labelstudio exposure witness\n") === false) {
			$items[] = ['target' => 'temp', 'path' => null, 'status' => null, 'state' => 'unverified', 'note' => 'witness file not written'];
		} else {
			try {
				$items[] = self::probe('temp', self::urlPathOf($witness), $base);
			} finally {
				@unlink($witness);
			}
		}
		$states = array_column(array_slice($items, 1), 'state');
		if (in_array('exposed', $states, true)) {
			$state = 'exposed';
			$reason = I18n::t('exposure.reason.exposed');
		} elseif ($positive['state'] !== 'reachable') {
			$state = 'unverified';
			$reason = I18n::t('exposure.reason.no_positive');
		} elseif (in_array('unverified', $states, true)) {
			$state = 'unverified';
			$reason = I18n::t('exposure.reason.unverified');
		} else {
			$state = 'protected';
			$reason = null;
		}
		$result = self::result($state, $items, $reason, $paths);
		if ($state === 'exposed') {
			EventLog::err('exposure.exposed', 'Files of labelStudio served directly by the web server', ['items' => $items]);
		}
		return self::remember($result);
	}

	public static function classify(?int $status): string
	{
		if ($status === null) {
			return 'unverified';
		}
		if (in_array($status, [401, 403, 404, 410], true)) {
			return 'protected';
		}
		return ($status >= 200 && $status < 300) ? 'exposed' : 'unverified';
	}

	/**
	 * SERVER_PORT may come from the Host header (UseCanonicalName Off), so it is never used as a port.
	 * @return array{url?: string, host?: string, error?: string}
	 */
	public static function baseUrl(): array
	{
		$addr = (string)($_SERVER['SERVER_ADDR'] ?? '');
		if (filter_var($addr, FILTER_VALIDATE_IP) === false) {
			return ['error' => I18n::t('exposure.reason.no_server')];
		}
		$https = !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off';
		$port = $https ? 443 : 80;
		$given = (string)($_SERVER['SERVER_PORT'] ?? '');
		if ($given !== '' && $given !== (string)$port) {
			return ['error' => I18n::t('exposure.reason.port', ['port' => preg_replace('/[^0-9]/', '', $given)])];
		}
		$host = defined('__CA_SITE_HOSTNAME__') && (string)__CA_SITE_HOSTNAME__ !== '' ? (string)__CA_SITE_HOSTNAME__ : (string)($_SERVER['HTTP_HOST'] ?? '');
		if (!preg_match('/^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,62}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,62}[A-Za-z0-9])?)*|\[[0-9A-Fa-f:.]+\])(?::[0-9]{1,5})?$/D', $host)) {
			return ['error' => I18n::t('exposure.reason.no_server')];
		}
		$ip = str_contains($addr, ':') ? '[' . $addr . ']' : $addr;
		return ['url' => ($https ? 'https' : 'http') . '://' . $ip . ':' . $port, 'host' => $host];
	}

	/**
	 * URL path of a file under the Providence directory, or null.
	 * The unresolved path is tried first: a link leading out of the web root is still served through its URL.
	 */
	public static function urlPathOf(string $file): ?string
	{
		if (!defined('__CA_BASE_DIR__')) {
			return null;
		}
		$toUrl = static fn (string $relative): string => Plugin::urlRoot() . '/' . implode('/', array_map('rawurlencode', explode('/', $relative)));
		$base = rtrim((string)__CA_BASE_DIR__, '/');
		if ($base !== '' && !preg_match('#(^|/)\.\.?(/|$)#', $file) && strncmp($file, $base . '/', strlen($base) + 1) === 0) {
			return $toUrl(substr($file, strlen($base) + 1));
		}
		$realBase = @realpath($base);
		$dir = @realpath(dirname($file));
		if ($realBase === false || $dir === false) {
			return null;
		}
		$full = $dir . '/' . basename($file);
		if (strncmp($full, $realBase . '/', strlen($realBase) + 1) !== 0) {
			return null;
		}
		return $toUrl(substr($full, strlen($realBase) + 1));
	}

	/** @param array{url?: string, host?: string} $base @return array<string, mixed> */
	private static function probe(string $target, ?string $path, array $base): array
	{
		if ($path === null) {
			return ['target' => $target, 'path' => null, 'status' => null, 'state' => 'unverified', 'note' => 'no address'];
		}
		$client = self::$client ?? [self::class, 'httpStatus'];
		try {
			$status = $client((string)$base['url'] . $path, (string)$base['host'], self::TIMEOUT);
		} catch (\Throwable $e) {
			$status = null;
		}
		$status = is_int($status) ? $status : null;
		return ['target' => $target, 'path' => $path, 'status' => $status, 'state' => self::classify($status), 'note' => null];
	}

	/**
	 * HTTP status without following redirections, or null.
	 * Certificates are not checked: the server calls itself and sends nothing secret.
	 */
	public static function httpStatus(string $url, string $host, float $timeout): ?int
	{
		if (!filter_var(ini_get('allow_url_fopen'), FILTER_VALIDATE_BOOLEAN)) {
			return null;
		}
		$context = stream_context_create([
			'http' => [
				'method' => 'GET',
				'header' => "Host: " . $host . "\r\nUser-Agent: labelstudio-exposure-check\r\nConnection: close\r\n",
				'follow_location' => 0,
				'max_redirects' => 1,
				'timeout' => $timeout,
				'ignore_errors' => true,
				'protocol_version' => 1.1,
			],
			'ssl' => ['verify_peer' => false, 'verify_peer_name' => false, 'peer_name' => (string)preg_replace('/:[0-9]+$/', '', $host)],
		]);
		$fh = @fopen($url, 'rb', false, $context);
		if ($fh === false) {
			return null;
		}
		$meta = stream_get_meta_data($fh);
		fclose($fh);
		$first = (string)(($meta['wrapper_data'] ?? [])[0] ?? '');
		return preg_match('#^HTTP/[0-9.]+\s+([0-9]{3})#', $first, $m) ? (int)$m[1] : null;
	}

	/**
	 * @param list<array<string, mixed>> $items
	 * @param array<string, ?string> $paths
	 * @return array<string, mixed>
	 */
	private static function result(string $state, array $items, ?string $reason, array $paths = []): array
	{
		return ['state' => $state, 'items' => $items, 'reason' => $reason, 'paths' => $paths];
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

	/** @param array<string, mixed> $result @return array<string, mixed> */
	private static function remember(array $result): array
	{
		if (class_exists('\CompositeCache')) {
			try {
				\CompositeCache::save(self::CACHE_KEY, $result, self::CACHE_NS, self::CACHE_TTL);
			} catch (\Throwable $e) {
				// cache unavailable: checked again next time
			}
		}
		return $result;
	}
}
