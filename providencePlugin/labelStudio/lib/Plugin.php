<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Version, enabled state, configuration and paths of the plugin. */
final class Plugin
{
	public const VERSION = '1.0.0-rc.20';

	public const MIN_PROVIDENCE = '2.0';

	public const MIN_PHP = '8.1.0';

	public const LOG_SOURCE = 'labelstudio';

	public const TABLES = [
		'ca_objects', 'ca_object_lots', 'ca_entities', 'ca_places', 'ca_occurrences',
		'ca_collections', 'ca_storage_locations', 'ca_loans', 'ca_movements',
	];

	private static ?bool $enabled = null;
	private static ?string $disabledReason = null;

	/** Tests only. */
	public static ?string $dirOverride = null;

	/** Tests only. @var array<string, mixed>|null */
	public static ?array $confOverride = null;

	/** Tests only. */
	public static ?string $confFileOverride = null;

	/** Tests only. */
	public static ?string $tempOverride = null;

	public const TEMP_HTACCESS = "# labelstudio: job files (PDF, print documents), never served directly.\n"
		. "<IfModule mod_authz_core.c>\n\tRequire all denied\n</IfModule>\n"
		. "<IfModule !mod_authz_core.c>\n\tOrder allow,deny\n\tDeny from all\n</IfModule>\n";

	public static function dir(): string
	{
		return self::$dirOverride ?? dirname(__DIR__);
	}

	public static function path(string $relative): string
	{
		return self::dir() . '/' . ltrim($relative, '/');
	}

	public static function isEnabled(): bool
	{
		if (self::$enabled !== null) {
			return self::$enabled;
		}
		self::$disabledReason = null;
		if (!defined('__CollectiveAccess__') || version_compare((string)__CollectiveAccess__, self::MIN_PROVIDENCE, '<')) {
			self::$disabledReason = I18n::t('plugin.requires_providence', ['version' => self::MIN_PROVIDENCE]);
		} elseif (version_compare(PHP_VERSION, self::MIN_PHP, '<')) {
			self::$disabledReason = I18n::t('plugin.requires_php');
		} else {
			$conf = self::path('conf/labelstudio.conf');
			if (is_file($conf) && class_exists('\Configuration')) {
				$config = \Configuration::load($conf);
				$value = $config->get('enabled');
				if ($value !== null && $value !== '' && !(bool)(int)$value) {
					self::$disabledReason = I18n::t('plugin.disabled_by_conf');
				}
			}
		}
		return self::$enabled = (self::$disabledReason === null);
	}

	/** Scope labels set in conf/labelstudio.conf; the interface has defaults for the others. @return array<string, string> */
	public static function scopeLabels(): array
	{
		$keys = [
			'group' => 'scope_group_label', 'groupBadge' => 'scope_group_badge', 'groupHint' => 'scope_group_hint',
			'all' => 'scope_global_label', 'allBadge' => 'scope_global_badge', 'allHint' => 'scope_global_hint',
		];
		$out = [];
		$conf = self::path('conf/labelstudio.conf');
		if (!is_file($conf) || !class_exists('\Configuration')) {
			return $out;
		}
		try {
			$config = \Configuration::load($conf);
			foreach ($keys as $name => $key) {
				$value = $config->get($key);
				if (is_string($value) && trim($value) !== '') {
					$out[$name] = mb_substr(trim(strip_tags($value)), 0, 80);
				}
			}
		} catch (\Throwable $e) {
			return [];
		}
		return $out;
	}

	/** Keys that interface users must never change are read here only, never from labelstudio_settings. */
	public static function conf(string $key): mixed
	{
		if (self::$confOverride !== null) {
			return self::$confOverride[$key] ?? null;
		}
		$file = self::path('conf/labelstudio.conf');
		if (!is_file($file) || !class_exists('\Configuration')) {
			return null;
		}
		try {
			$value = \Configuration::load($file)->get($key);
		} catch (\Throwable $e) {
			return null;
		}
		return ($value === null || $value === false || $value === '') ? null : $value;
	}

	public static function confFile(): string
	{
		return self::$confFileOverride ?? self::path('conf/labelstudio.conf');
	}

	/** Default value when missing or out of bounds. */
	public static function confInt(string $key, int $default, int $min, int $max): int
	{
		$value = self::conf($key);
		if (is_int($value) || (is_string($value) && preg_match('/^\s*[0-9]{1,9}\s*$/', $value))) {
			$value = (int)$value;
			if ($value >= $min && $value <= $max) {
				return $value;
			}
		}
		return $default;
	}

	public static function disabledReason(): ?string
	{
		self::isEnabled();
		return self::$disabledReason;
	}

	/** Inside the web root by default (app/tmp/labelstudio), hence protectDir(). */
	public static function tempDir(): string
	{
		if (self::$tempOverride !== null) {
			$dir = self::$tempOverride;
		} else {
			$base = function_exists('caGetTempDirPath') ? (string)caGetTempDirPath() : sys_get_temp_dir();
			$dir = rtrim($base, '/') . '/labelstudio';
		}
		if (!is_dir($dir)) {
			@mkdir($dir, 0700, true);
		}
		self::protectDir($dir);
		return $dir;
	}

	/** Resolved path of a file of the temporary directory, or null. Paths read from the database are not trusted. */
	public static function safeTempFile(string $path): ?string
	{
		if ($path === '' || str_contains($path, "\0")) {
			return null;
		}
		$base = realpath(self::tempDir());
		$real = realpath($path);
		if ($base === false || $real === false || !is_file($real)) {
			return null;
		}
		return str_starts_with($real, rtrim($base, '/') . '/') ? $real : null;
	}

	public static function protectDir(string $dir): void
	{
		if (!is_dir($dir) || is_link($dir)) {
			return;
		}
		foreach (['.htaccess' => self::TEMP_HTACCESS, 'index.html' => ''] as $name => $content) {
			$file = $dir . '/' . $name;
			if (!is_file($file) && !is_link($file)) {
				@file_put_contents($file, $content, LOCK_EX);
				@chmod($file, 0644);
			}
		}
	}

	public static function urlRoot(): string
	{
		return defined('__CA_URL_ROOT__') ? rtrim((string)__CA_URL_ROOT__, '/') : '';
	}

	public static function apiBase(): string
	{
		return self::urlRoot() . '/index.php/labelStudio/LsApi';
	}

	public static function hostUrl(): string
	{
		return self::urlRoot() . '/index.php/labelStudio/LsHost/Index';
	}

	public static function assetsBase(string $dir = 'assets'): string
	{
		return self::urlRoot() . '/index.php/labelStudio/LsAssets/Get/' . $dir;
	}

	/** Versioned by content: LsAssets lets the browser cache it. */
	public static function hostAsset(string $name): string
	{
		return self::assetsBase('host') . '/' . $name . '?v=' . self::fileVersion(self::path('host/' . $name));
	}

	public static function fileVersion(string $file): string
	{
		static $cache = [];
		if (!isset($cache[$file])) {
			$hash = is_file($file) ? sha1_file($file) : false;
			$cache[$file] = is_string($hash) ? substr($hash, 0, 12) : '';
		}
		return $cache[$file];
	}

	/** Repeated in the errors and in the event log. */
	public static function requestId(): string
	{
		static $id = null;
		if ($id === null) {
			$id = bin2hex(random_bytes(8));
		}
		return $id;
	}

	public static function isoDate(?int $timestamp): ?string
	{
		if (!$timestamp) {
			return null;
		}
		return date('c', $timestamp);
	}
}
