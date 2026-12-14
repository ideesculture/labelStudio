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

namespace LabelStudio;

/**
 * Direct exposure of the files of the plugin and of its temporary directory
 * (security plan 1.5). The .htaccess files only protect them under Apache
 * with AllowOverride; under nginx, or with AllowOverride None, the web server
 * may serve them as they are. The check asks the web server itself, as a
 * visitor without a session would, for a file of the plugin (fonts/fonts.json)
 * and for a witness file written in the temporary directory, then reads the
 * status: 401, 403, 404 or 410 is "protected", a 2xx answer is "exposed",
 * anything else (redirection, server error, no answer, check impossible) is
 * "unverified", never a false assurance.
 *
 * No request forgery is possible: the address is built by the server only.
 * The connection goes to the address on which the web server took the
 * current request (SERVER_ADDR, set by the server, not by the client), on the
 * standard port of the scheme; the Host header (setup.php, or the Host of the
 * request once checked) only chooses the virtual host on that same server.
 * Redirections are not followed, the delay is short, no cookie is sent. A
 * page of Providence asked on the same host must answer (positive witness),
 * otherwise a refusal proves nothing and the result is "unverified". The
 * check asks the web server directly: a proxy in front of it is not seen, the
 * check from outside is the curl command shown on the installation screen.
 */
final class Exposure
{
	public const CACHE_KEY = 'exposure';
	private const CACHE_NS = 'labelstudio';
	public const CACHE_TTL = 3600;
	public const TIMEOUT = 3.0;

	/** File of the plugin asked for (shipped, harmless, of an extension that the .htaccess of Providence lets through). */
	public const PLUGIN_WITNESS = 'fonts/fonts.json';

	/**
	 * HTTP client: fn(string $url, string $hostHeader, float $timeout): ?int
	 * (status, or null without an answer). Tests only; null: stream wrapper of PHP.
	 * @var (callable(string, string, float): ?int)|null
	 */
	public static $client = null;

	/**
	 * Last known result (cache), or, when $allowCheck is true and there is
	 * none, a new check. Without either: unverified.
	 * @return array<string, mixed>
	 */
	public static function state(bool $allowCheck = false): array
	{
		$cached = self::cacheFetch();
		if ($cached !== null) {
			return $cached;
		}
		return $allowCheck ? self::check() : self::result('unverified', [], I18n::t('exposure.reason.not_checked'));
	}

	/** Forced check (EngineCheck, installation screen without a result). @return array<string, mixed> */
	public static function check(): array
	{
		$tmp = Plugin::tempDir();
		$paths = ['plugin' => self::urlPathOf(Plugin::path(self::PLUGIN_WITNESS)), 'temp' => self::urlPathOf($tmp . '/index.html')];
		$base = self::baseUrl();
		if (is_string($base['error'] ?? null)) {
			return self::remember(self::result('unverified', [], $base['error'], $paths));
		}
		// positive witness: a page of Providence on the same virtual host must answer, or a refusal proves nothing
		$positive = self::probe('positive', Plugin::urlRoot() . '/index.php', $base);
		$positive['state'] = ($positive['status'] !== null && $positive['status'] >= 200 && $positive['status'] < 400) ? 'reachable' : 'unverified';
		$items = [$positive];
		$items[] = self::probe('plugin', $paths['plugin'], $base);
		$witness = $tmp . '/exposure-' . bin2hex(random_bytes(8)) . '.pdf';
		if ($paths['temp'] === null) {
			// outside the directory of Providence, even before links are resolved: no address of the site leads to it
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
			// the server did not answer the page of Providence: its refusals say nothing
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

	/** protected, exposed or unverified, from an HTTP status (null: no answer). */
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
	 * Address of the web server for the check: scheme (HTTPS set by the
	 * server), own address (SERVER_ADDR) and the standard port of the scheme,
	 * 80 or 443. SERVER_PORT may come from the Host header of the request
	 * (Apache, UseCanonicalName Off): it is never used as a port; when it
	 * names another port, the check is not made. Host header: setup.php, or
	 * the checked Host of the request (it only chooses the virtual host).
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
	 * Address path (URL root of Providence included) of a file under the
	 * Providence directory, or null when it is outside. The path as given is
	 * compared first, before links are resolved: a temporary directory that is
	 * a link out of the web root is still reached through its address (Apache
	 * FollowSymLinks, nginx). The resolved paths are compared next.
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
	 * Status of a GET without following redirections, within $timeout
	 * seconds, or null (no answer, URL wrapper disabled by allow_url_fopen).
	 * Certificates are not checked: the connection goes to the server itself,
	 * nothing secret is sent, only the status is read.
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
	 * @param array<string, ?string> $paths addresses to check by hand from outside (curl)
	 * @return array<string, mixed>
	 */
	private static function result(string $state, array $items, ?string $reason, array $paths = []): array
	{
		return ['state' => $state, 'items' => $items, 'reason' => $reason, 'paths' => $paths, 'checkedAt' => Plugin::isoDate(time())];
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
