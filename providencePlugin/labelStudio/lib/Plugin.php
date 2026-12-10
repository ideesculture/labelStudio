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
	public const VERSION = '1.0.0-rc.13';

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

	public static function dir(): string
	{
		return dirname(__DIR__);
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

	public static function disabledReason(): ?string
	{
		self::isEnabled();
		return self::$disabledReason;
	}

	/** Temporary directory of the plugin: caGetTempDirPath()/labelstudio. */
	public static function tempDir(): string
	{
		$base = function_exists('caGetTempDirPath') ? (string)caGetTempDirPath() : sys_get_temp_dir();
		$dir = rtrim($base, '/') . '/labelstudio';
		if (!is_dir($dir)) {
			@mkdir($dir, 0700, true);
		}
		return $dir;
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
