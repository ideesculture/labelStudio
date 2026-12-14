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
 * Version, enabled state and paths of the plugin (CONTRAT.md § a, b.1).
 */
final class Plugin
{
	/** Plugin version (SemVer), distinct from the schema version. */
	public const VERSION = '1.0.0-rc.18';

	/** Minimum Providence version. */
	public const MIN_PROVIDENCE = '2.0';

	/** Minimum PHP version. */
	public const MIN_PHP = '8.1.0';

	/** Source of the ca_eventlog entries. */
	public const LOG_SOURCE = 'labelstudio';

	/** Supported tables (§ g.1, D13). */
	public const TABLES = [
		'ca_objects', 'ca_object_lots', 'ca_entities', 'ca_places', 'ca_occurrences',
		'ca_collections', 'ca_storage_locations', 'ca_loans', 'ca_movements',
	];

	private static ?bool $enabled = null;
	private static ?string $disabledReason = null;

	/** Tests only: another root directory for the files of the plugin (null: the plugin directory). */
	public static ?string $dirOverride = null;

	/**
	 * Tests only: values of conf/labelstudio.conf (null: the file is read).
	 * @var array<string, mixed>|null
	 */
	public static ?array $confOverride = null;

	/** Tests only: another configuration file whose safety is checked (null: conf/labelstudio.conf). */
	public static ?string $confFileOverride = null;

	/** Tests only: another temporary directory (null: caGetTempDirPath()/labelstudio). */
	public static ?string $tempOverride = null;

	/** Files written in the temporary directory so that the web server never serves it (plan 1.5). */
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

	/**
	 * False if conf/labelstudio.conf exists with enabled = 0, or if Providence
	 * or PHP are too old. The configuration file is optional.
	 */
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

	/**
	 * Vocabulary of the shared scopes, read from conf/labelstudio.conf
	 * (optional). Without any setting, the interface uses its own default
	 * labels (group scope and whole-database scope). Only the keys that are
	 * set are returned.
	 * @return array<string, string>
	 */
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

	/**
	 * Value of a key of conf/labelstudio.conf (optional file): string, list,
	 * or null when the file or the key is missing. Settings that a user of the
	 * interface must never change (path of wkhtmltopdf, sandbox, quotas) are
	 * read here only, never from the labelstudio_settings table.
	 */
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

	/** Path of the configuration file of the plugin (optional). */
	public static function confFile(): string
	{
		return self::$confFileOverride ?? self::path('conf/labelstudio.conf');
	}

	/** Whole number of conf/labelstudio.conf within bounds, or the default value. */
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

	/**
	 * Temporary directory of the plugin: caGetTempDirPath()/labelstudio
	 * (app/tmp/labelstudio by default, inside the web root). On creation, and
	 * whenever they are missing, a .htaccess that refuses every access
	 * (Apache 2.4 and 2.2) and an empty index.html are written there (plan 1.5).
	 */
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

	/**
	 * Resolved path of a regular file inside the temporary directory of the
	 * plugin, or null (security plan 2.2): a path read from the database (PDF
	 * of a job) is never trusted as it is. Links are resolved by realpath
	 * before the comparison, so a link pointing outside is refused.
	 */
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

	/** Writes the refusal .htaccess and the empty index.html of a directory when they are missing. */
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

	/** Root of the Providence URLs (__CA_URL_ROOT__). */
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

	/**
	 * Address of a file of the host/ directory (scripts and styles of the
	 * plugin pages and of the launcher), with the version of its content:
	 * LsAssets lets the browser keep it as long as the version matches.
	 */
	public static function hostAsset(string $name): string
	{
		return self::assetsBase('host') . '/' . $name . '?v=' . self::fileVersion(self::path('host/' . $name));
	}

	/** Version of the content of a file: start of its SHA-1 ('' when unreadable). */
	public static function fileVersion(string $file): string
	{
		static $cache = [];
		if (!isset($cache[$file])) {
			$hash = is_file($file) ? sha1_file($file) : false;
			$cache[$file] = is_string($hash) ? substr($hash, 0, 12) : '';
		}
		return $cache[$file];
	}

	/** Request identifier, repeated in the errors and in the log. */
	public static function requestId(): string
	{
		static $id = null;
		if ($id === null) {
			$id = bin2hex(random_bytes(8));
		}
		return $id;
	}

	/** ISO 8601 date with time zone, or null. */
	public static function isoDate(?int $timestamp): ?string
	{
		if (!$timestamp) {
			return null;
		}
		return date('c', $timestamp);
	}
}
