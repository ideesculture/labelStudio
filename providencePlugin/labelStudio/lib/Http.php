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
 * JSON envelopes, errors, CSRF and reading of the body (CONTRAT.md § e.1 to e.3, e.8).
 */
final class Http
{
	public const MAX_BODY = 6 * 1024 * 1024;

	/** Last JSON body read (raw text), for a second decoding into objects. */
	public static ?string $lastRaw = null;

	/** Tests only: body of the request (null: php://input, which the command line cannot fill). */
	public static ?string $inputOverride = null;

	/** Header carrying a new CSRF token in the answers to a POST (plan 1.1). */
	public const CSRF_HEADER = 'X-CSRF-Token';

	/**
	 * Content Security Policy of the HTML pages of the plugin: Vue
	 * application, fallback and message pages. Nothing inline: the start-up
	 * data are a JSON data element, scripts and styles are files of LsAssets.
	 */
	public const CSP_PAGE = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'";

	/** Policy of the answers that are not pages: JSON, static files, plain text, redirections. */
	public const CSP_DATA = "default-src 'none'; frame-ancestors 'self'";

	/**
	 * Policy of the PDF files. The built-in viewers of the browsers show a PDF
	 * (tab or frame) through a plugin document governed by object-src: the
	 * file itself is allowed there, nothing else.
	 */
	public const CSP_PDF = "default-src 'none'; object-src 'self'; frame-ancestors 'self'";

	/** Directives added to the policy of Providence on its own pages (installation screen). */
	private const CSP_CORE_EXTRA = ["object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'"];

	/** Browser features the plugin never uses, denied to its pages and to their frames. */
	public const PERMISSIONS_POLICY = 'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), usb=(), xr-spatial-tracking=()';

	/** Flags of the JSON written inside an HTML element: no value can close the element or the attribute. */
	public const JSON_HTML = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE;

	/** Error code -> HTTP status (§ e.8). */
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
		'RATE_LIMITED' => 429,
		'INTERNAL_ERROR' => 500,
		'NOT_IMPLEMENTED' => 501,
		'NOT_INSTALLED' => 503,
		'SCHEMA_OUTDATED' => 503,
		'SCHEMA_NEWER' => 503,
		'ENGINE_UNAVAILABLE' => 503,
	];

	private const REASONS = [
		200 => 'OK', 202 => 'Accepted', 303 => 'See Other', 400 => 'Bad Request', 403 => 'Forbidden',
		404 => 'Not Found', 405 => 'Method Not Allowed', 409 => 'Conflict', 410 => 'Gone',
		413 => 'Payload Too Large', 422 => 'Unprocessable Entity', 429 => 'Too Many Requests',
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

	/**
	 * Envelope carrying a new CSRF token in meta.csrfToken (answer to a POST
	 * whose token was accepted, success or error alike).
	 * @param array<string, mixed> $payload @return array<string, mixed>
	 */
	public static function withCsrfToken(array $payload, string $token): array
	{
		$meta = is_array($payload['meta'] ?? null) ? $payload['meta'] : [];
		$meta['csrfToken'] = $token;
		$payload['meta'] = $meta;
		return $payload;
	}

	/**
	 * Security headers of an answer of the plugin (plan 1.4).
	 * @param string|null $csp Content-Security-Policy, null to leave it to the caller
	 * @param bool $isolate Cross-Origin-Opener-Policy: same-origin. False for
	 *   the pages that the launcher opens in a tab: Providence pages send no
	 *   such policy, and a page that does is cut from its opener, even of the
	 *   same origin (window.opener null, see src/lib/host.js closeApp).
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

	/**
	 * Sets the security headers on the Providence response (ResponseHTTP),
	 * replacing those that index.php of the core sets for every request.
	 */
	public static function applySecurityHeaders(object $response, ?string $csp, bool $isolate = true): void
	{
		foreach (self::securityHeaders($csp, $isolate) as $name => $value) {
			$response->addHeader($name, $value, true);
		}
		if (method_exists($response, 'clearHeader')) {
			// legacy header of the core (Internet Explorer), with its permissive policy
			$response->clearHeader('X-Content-Security-Policy');
			if (!$isolate) {
				$response->clearHeader('Cross-Origin-Opener-Policy');
			}
		}
	}

	/**
	 * Policy of Providence, for its own pages rendered by the plugin, completed
	 * with the directives it lacks (objects, base address, framing).
	 */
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
	 * JSON data element (<script type="application/json">): read by the
	 * scripts, never run, so allowed by a policy without 'unsafe-inline'.
	 * @param array<string, mixed> $data
	 */
	public static function jsonScript(string $id, array $data): string
	{
		return '<script type="application/json" id="' . htmlspecialchars($id, ENT_QUOTES | ENT_HTML5, 'UTF-8') . '">'
			. (string)json_encode($data, self::JSON_HTML) . '</script>';
	}

	/** Longest value of a request parameter read by the plugin (bytes). */
	public const PARAM_MAX = 2000;

	/**
	 * Request parameter read as a string, without the getParameter() of the
	 * core: when the type does not match (an array, ?x[]=1, or a non-integer
	 * for pInteger), it ends the request with die(), the value echoed in a
	 * text/html answer without any of the plugin headers. Looked up in the
	 * order of the core: query string, form, then path parameters
	 * (.../name/value of the URL, set by the request dispatcher). NUL bytes
	 * removed; query string and path values decoded once more by rawurldecode,
	 * as the getParameter() of the core did for them (pString); form values
	 * (POST) taken as they are, as LsHost/Open always read them.
	 * @param list<string> $sources parameter sets of the core request, in order
	 * @return string|null '' when missing; null when not a string, longer than
	 *   $max or holding control characters (the caller answers with its usual
	 *   error)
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
	 * True when a parameter of the request is an array (?x[]=1): the plugin
	 * never takes one, and the core functions it calls (ResultContext, for the
	 * selections of a search) would end the request with die() on reading it.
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

	/**
	 * Request parameter read as a whole number (digits only, at most
	 * 2,147,483,647), with the rules of param().
	 * @return int|false|null null when missing or empty, false when invalid
	 */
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

	/** Origin of the site (scheme, host, port). */
	public static function siteOrigin(): string
	{
		$https = (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off')
			|| (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
		$host = (string)($_SERVER['HTTP_HOST'] ?? (defined('__CA_SITE_HOSTNAME__') ? __CA_SITE_HOSTNAME__ : ''));
		return ($https ? 'https' : 'http') . '://' . $host;
	}

	/** True if the Origin header is missing or equal to the origin of the site. */
	public static function originAllowed(): bool
	{
		$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
		if ($origin === null || $origin === '') {
			return true;
		}
		return strcasecmp(rtrim((string)$origin, '/'), self::siteOrigin()) === 0;
	}

	/** Reads and decodes the JSON body. @return array<string, mixed>|null null if unreadable */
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

	/**
	 * Property of the last JSON body, decoded into objects (stdClass): empty
	 * objects stay objects, as required by the validation of templates.
	 */
	public static function rawBodyProperty(string $name): mixed
	{
		if (self::$lastRaw === null) {
			return null;
		}
		$obj = json_decode(self::$lastRaw);
		return ($obj instanceof \stdClass && property_exists($obj, $name)) ? $obj->{$name} : null;
	}

	/** Same-origin return path (starts with / but not //), otherwise null. */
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
