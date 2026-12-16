<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** JSON envelopes, security headers, request checks and parameters. */
final class Http
{
	public const MAX_BODY = 6 * 1024 * 1024;

	/** Kept for rawBodyProperty(). */
	public static ?string $lastRaw = null;

	/** Tests only: php://input cannot be filled from the command line. */
	public static ?string $inputOverride = null;

	public const CSRF_HEADER = 'X-CSRF-Token';

	/** Plugin pages. Nothing inline: start-up data is a JSON element, see jsonScript(). */
	public const CSP_PAGE = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'";

	/** Answers that are not pages. */
	public const CSP_DATA = "default-src 'none'; frame-ancestors 'self'";

	/** The built-in PDF viewers of the browsers need object-src. */
	public const CSP_PDF = "default-src 'none'; object-src 'self'; frame-ancestors 'self'";

	/** Added to the policy of Providence on its own pages. */
	private const CSP_CORE_EXTRA = ["object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'"];

	public const PERMISSIONS_POLICY = 'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), xr-spatial-tracking=()';

	/** No value can close the element or the attribute. */
	public const JSON_HTML = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE;

	public const STATUS = [
		'BAD_REQUEST' => 400,
		'VALIDATION_FAILED' => 422,
		'CSRF_INVALID' => 403,
		'FORBIDDEN' => 403,
		'NOT_FOUND' => 404,
		'PLUGIN_DISABLED' => 404,
		'METHOD_NOT_ALLOWED' => 405,
		'CONFLICT' => 409,
		'JOB_NOT_READY' => 409,
		'JOB_EXPIRED' => 410,
		'TOO_LARGE' => 413,
		'UNSUPPORTED_MEDIA_TYPE' => 415,
		'RATE_LIMITED' => 429,
		'INTERNAL_ERROR' => 500,
		'NOT_IMPLEMENTED' => 501,
		'NOT_INSTALLED' => 503,
		'SCHEMA_OUTDATED' => 503,
		'SCHEMA_NEWER' => 503,
		'ENGINE_UNAVAILABLE' => 503,
		'ENGINE_MISSING' => 503,
	];

	private const REASONS = [
		200 => 'OK', 202 => 'Accepted', 303 => 'See Other', 400 => 'Bad Request', 403 => 'Forbidden',
		404 => 'Not Found', 405 => 'Method Not Allowed', 409 => 'Conflict', 410 => 'Gone',
		413 => 'Payload Too Large', 415 => 'Unsupported Media Type', 422 => 'Unprocessable Entity', 429 => 'Too Many Requests',
		500 => 'Internal Server Error', 501 => 'Not Implemented', 503 => 'Service Unavailable',
	];

	public static function reason(int $status): string
	{
		return self::REASONS[$status] ?? 'Status';
	}

	/** @return array<string, mixed> */
	public static function ok(mixed $data, ?array $meta = null): array
	{
		$out = ['ok' => true, 'data' => $data];
		if ($meta !== null) {
			$out['meta'] = $meta;
		}
		return $out;
	}

	/** @return array<string, mixed> */
	public static function error(string $code, ?string $message = null, ?array $details = null): array
	{
		$err = ['code' => $code, 'message' => $message ?? I18n::t('error.' . $code)];
		if ($details !== null) {
			$err['details'] = $details;
		}
		$err['requestId'] = Plugin::requestId();
		return ['ok' => false, 'error' => $err];
	}

	public static function encode(array $payload): string
	{
		$json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PARTIAL_OUTPUT_ON_ERROR);
		return is_string($json) ? $json : '{"ok":false,"error":{"code":"INTERNAL_ERROR","message":"JSON"}}';
	}

	/** @param array<string, mixed> $payload @return array<string, mixed> */
	public static function withCsrfToken(array $payload, string $token): array
	{
		$meta = is_array($payload['meta'] ?? null) ? $payload['meta'] : [];
		$meta['csrfToken'] = $token;
		$payload['meta'] = $meta;
		return $payload;
	}

	/**
	 * @param string|null $csp null: left to the caller
	 * @param bool $isolate false for pages opened in a tab by Providence: COOP would set window.opener to null
	 * @return array<string, string>
	 */
	public static function securityHeaders(?string $csp, bool $isolate = true): array
	{
		$headers = [
			'X-Content-Type-Options' => 'nosniff',
			'X-Frame-Options' => 'SAMEORIGIN',
			'Referrer-Policy' => 'same-origin',
			'Permissions-Policy' => self::PERMISSIONS_POLICY,
			'X-XSS-Protection' => '0',
			'Cross-Origin-Resource-Policy' => 'same-origin',
		];
		if ($csp !== null) {
			$headers['Content-Security-Policy'] = $csp;
		}
		if ($isolate) {
			$headers['Cross-Origin-Opener-Policy'] = 'same-origin';
		}
		return $headers;
	}

	/** Replaces the headers set by index.php of Providence. */
	public static function applySecurityHeaders(object $response, ?string $csp, bool $isolate = true): void
	{
		foreach (self::securityHeaders($csp, $isolate) as $name => $value) {
			$response->addHeader($name, $value, true);
		}
		if (method_exists($response, 'clearHeader')) {
			// legacy Internet Explorer header of Providence, with a permissive policy
			$response->clearHeader('X-Content-Security-Policy');
			if (!$isolate) {
				$response->clearHeader('Cross-Origin-Opener-Policy');
			}
		}
	}

	/** Policy of Providence, completed with the directives it lacks. */
	public static function extendCorePolicy(?string $core): string
	{
		$parts = array_values(array_filter(array_map('trim', explode(';', (string)$core)), static fn (string $p): bool => $p !== ''));
		$names = array_map(static fn (string $p): string => strtolower((string)preg_split('/\s+/', $p, 2)[0]), $parts);
		foreach (self::CSP_CORE_EXTRA as $directive) {
			if (!in_array((string)strstr($directive, ' ', true), $names, true)) {
				$parts[] = $directive;
			}
		}
		return implode('; ', $parts);
	}

	/**
	 * Data element, never run, so allowed without 'unsafe-inline'.
	 * @param array<string, mixed> $data
	 */
	public static function jsonScript(string $id, array $data): string
	{
		return '<script type="application/json" id="' . htmlspecialchars($id, ENT_QUOTES | ENT_HTML5, 'UTF-8') . '">'
			. (string)json_encode($data, self::JSON_HTML) . '</script>';
	}

	/** Bytes. */
	public const PARAM_MAX = 2000;

	/**
	 * Replaces getParameter() of Providence, which ends the request with die() on a type mismatch.
	 * Same lookup order and, except for POST, same extra rawurldecode().
	 * @param list<string> $sources
	 * @return string|null '' when missing, null when invalid
	 */
	public static function param(object $request, string $name, int $max = self::PARAM_MAX, array $sources = ['GET', 'POST', 'PATH']): ?string
	{
		$value = null;
		$from = null;
		foreach ($sources as $source) {
			$set = method_exists($request, 'getParameters') ? $request->getParameters([$source]) : [];
			if (is_array($set) && isset($set[$name])) {
				$value = $set[$name];
				$from = $source;
				break;
			}
		}
		if ($value === null) {
			return '';
		}
		if (!is_string($value)) {
			return null;
		}
		$value = str_replace("\0", '', $value);
		if ($from !== 'POST') {
			$value = rawurldecode($value);
		}
		if (strlen($value) > $max || preg_match('/[\x00-\x1F\x7F]/', $value)) {
			return null;
		}
		return $value;
	}

	/**
	 * Array parameters (?x[]=1) make ResultContext of Providence end the request with die().
	 * @param list<string> $sources
	 */
	public static function hasArrayParam(object $request, array $sources = ['GET', 'POST', 'PATH']): bool
	{
		foreach ($sources as $source) {
			$set = method_exists($request, 'getParameters') ? $request->getParameters([$source]) : [];
			foreach (is_array($set) ? $set : [] as $value) {
				if (is_array($value)) {
					return true;
				}
			}
		}
		return false;
	}

	/** @return int|false|null null when missing or empty, false when invalid */
	public static function intParam(object $request, string $name, array $sources = ['GET', 'POST', 'PATH']): int|false|null
	{
		$value = self::param($request, $name, 10, $sources);
		if ($value === '') {
			return null;
		}
		if ($value === null || !ctype_digit($value) || (int)$value > 2147483647) {
			return false;
		}
		return (int)$value;
	}

	public static function siteOrigin(): string
	{
		$host = (string)($_SERVER['HTTP_HOST'] ?? (defined('__CA_SITE_HOSTNAME__') ? __CA_SITE_HOSTNAME__ : ''));
		return (self::isHttps() ? 'https' : 'http') . '://' . $host;
	}

	/** X-Forwarded-Proto is only read from trusted_proxies: any other client could choose the expected origin. */
	public static function isHttps(): bool
	{
		if (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off') {
			return true;
		}
		$forwarded = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? null;
		if (!is_string($forwarded) || $forwarded === '') {
			return false;
		}
		// several proxies: the first value comes from the one the browser reached
		$first = strtolower(trim(explode(',', $forwarded)[0]));
		return $first === 'https' && self::fromTrustedProxy();
	}

	public static function fromTrustedProxy(): bool
	{
		$peer = $_SERVER['REMOTE_ADDR'] ?? '';
		if (!is_string($peer) || filter_var($peer, FILTER_VALIDATE_IP) === false) {
			return false;
		}
		foreach (self::trustedProxies() as $entry) {
			if (self::ipInRange($peer, $entry)) {
				return true;
			}
		}
		return false;
	}

	/** @return list<string> */
	public static function trustedProxies(): array
	{
		$conf = Plugin::conf('trusted_proxies');
		if (is_string($conf)) {
			$conf = preg_split('/[\s,;]+/', $conf) ?: [];
		}
		if (!is_array($conf)) {
			return [];
		}
		return array_values(array_filter(array_map(static fn ($v): string => is_string($v) ? trim($v) : '', $conf), static fn (string $v): bool => $v !== ''));
	}

	/** $range: address or CIDR range. */
	public static function ipInRange(string $ip, string $range): bool
	{
		$bits = null;
		if (str_contains($range, '/')) {
			[$range, $len] = explode('/', $range, 2);
			if (!ctype_digit($len)) {
				return false;
			}
			$bits = (int)$len;
		}
		$a = @inet_pton($ip);
		$b = @inet_pton($range);
		if ($a === false || $b === false || strlen($a) !== strlen($b)) {
			return false;
		}
		$max = strlen($a) * 8;
		$bits ??= $max;
		if ($bits < 0 || $bits > $max) {
			return false;
		}
		$bytes = intdiv($bits, 8);
		if (substr($a, 0, $bytes) !== substr($b, 0, $bytes)) {
			return false;
		}
		$rest = $bits % 8;
		if ($rest === 0) {
			return true;
		}
		$mask = (0xFF << (8 - $rest)) & 0xFF;
		return (ord($a[$bytes]) & $mask) === (ord($b[$bytes]) & $mask);
	}

	/** Required on every POST: another site cannot send this type without a preflight request. */
	public static function isJsonContentType(): bool
	{
		$type = $_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? '';
		if (!is_string($type)) {
			return false;
		}
		return strtolower(trim(explode(';', $type, 2)[0])) === 'application/json';
	}

	/** False when the header is missing (older browsers): the other checks apply. */
	public static function crossSiteFetch(): bool
	{
		$site = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
		return is_string($site) && strtolower(trim($site)) === 'cross-site';
	}

	/** Tests only: called just before streamFile() opens the file. */
	public static ?\Closure $beforeOpen = null;

	/**
	 * Sends the headers already set, then the file in chunks. Leave the response content empty.
	 * @return int bytes sent, -1 when the file cannot be opened
	 */
	public static function streamFile(object $response, string $path, int $chunk = 65536): int
	{
		if (self::$beforeOpen !== null) {
			(self::$beforeOpen)($path);
		}
		$fh = @fopen($path, 'rb');
		if ($fh === false) {
			return -1;
		}
		if (method_exists($response, 'sendHeaders')) {
			$response->sendHeaders();
		}
		$sent = 0;
		try {
			while (!feof($fh)) {
				$data = fread($fh, $chunk);
				if ($data === false || $data === '') {
					break;
				}
				echo $data;
				$sent += strlen($data);
				if (connection_aborted()) {
					break;
				}
			}
		} finally {
			fclose($fh);
		}
		return $sent;
	}

	/** True if the Origin header is missing or is the site itself. */
	public static function originAllowed(): bool
	{
		self::noteUndeclaredProxy();
		$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
		if ($origin === null || $origin === '') {
			return true;
		}
		$origin = rtrim((string)$origin, '/');
		if (strcasecmp($origin, self::siteOrigin()) === 0) {
			return true;
		}
		// HTTPS ended by an undeclared proxy: PHP sees http, the browser sends https://<this host>.
		// Safe here: only the real site has that origin.
		$host = self::validHost();
		return $host !== null && strcasecmp($origin, 'https://' . $host) === 0;
	}

	/** Host header when well formed, otherwise null. */
	public static function validHost(): ?string
	{
		$host = $_SERVER['HTTP_HOST'] ?? null;
		if (!is_string($host) || $host === '' || strlen($host) > 255) {
			return null;
		}
		return preg_match('/^(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*|\[[0-9A-Fa-f:.]+\])(?::[0-9]{1,5})?$/D', $host) ? $host : null;
	}

	/** Reported by this process. Public for the tests. */
	public static bool $proxyNoted = false;

	/** Tells the administrator, once a day, that a proxy is missing from trusted_proxies. */
	private static function noteUndeclaredProxy(): void
	{
		$forwarded = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? null;
		if (self::$proxyNoted || !is_string($forwarded) || strtolower(trim(explode(',', $forwarded)[0])) !== 'https'
			|| !empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off' || self::fromTrustedProxy()) {
			return;
		}
		self::$proxyNoted = true;
		$cached = false;
		if (class_exists('\CompositeCache')) {
			try {
				if (\CompositeCache::fetch('undeclared_proxy', 'labelstudio') !== false) {
					return;
				}
				\CompositeCache::save('undeclared_proxy', time(), 'labelstudio', 86400);
				$cached = true;
			} catch (\Throwable $e) {
				// cache unavailable: once per process
			}
		}
		$peer = $_SERVER['REMOTE_ADDR'] ?? '';
		EventLog::sys('proxy.undeclared', 'Undeclared reverse proxy detected: X-Forwarded-Proto https from an address missing from trusted_proxies', [
			'remote_addr' => is_string($peer) ? mb_substr($peer, 0, 64) : null, 'daily' => $cached,
		]);
	}

	/** @return array<string, mixed>|null null if unreadable */
	public static function readJsonBody(?string &$errorCode = null): ?array
	{
		$length = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
		if ($length > self::MAX_BODY) {
			$errorCode = 'TOO_LARGE';
			return null;
		}
		$raw = self::$inputOverride ?? (string)file_get_contents('php://input', false, null, 0, self::MAX_BODY + 1);
		if (strlen($raw) > self::MAX_BODY) {
			$errorCode = 'TOO_LARGE';
			return null;
		}
		self::$lastRaw = $raw;
		if (trim($raw) === '') {
			return [];
		}
		$data = json_decode($raw, true);
		if (!is_array($data)) {
			$errorCode = 'BAD_REQUEST';
			return null;
		}
		return $data;
	}

	/** Decoded as objects: template validation must tell {} from []. */
	public static function rawBodyProperty(string $name): mixed
	{
		if (self::$lastRaw === null) {
			return null;
		}
		$obj = json_decode(self::$lastRaw);
		return ($obj instanceof \stdClass && property_exists($obj, $name)) ? $obj->{$name} : null;
	}

	/** Local path only (not //host), otherwise null. */
	public static function safeReturnPath(?string $value): ?string
	{
		if ($value === null || $value === '') {
			return null;
		}
		if (!preg_match('#^/(?![/\\\\])[^\s<>"\']*$#', $value)) {
			return null;
		}
		return mb_substr($value, 0, 1000);
	}
}
