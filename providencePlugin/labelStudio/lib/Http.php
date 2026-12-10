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
		$raw = (string)file_get_contents('php://input', false, null, 0, self::MAX_BODY + 1);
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
