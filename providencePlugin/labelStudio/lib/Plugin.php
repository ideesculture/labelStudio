<?php
/* ----------------------------------------------------------------------
 * labelstudio, plugin CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Version, état activé et chemins du plugin (CONTRAT.md § a, b.1).
 */
final class Plugin
{
	/** Version du plugin (SemVer), distincte de la version du schéma. */
	public const VERSION = '1.0.0-rc.10';

	/** Version minimale de Providence. */
	public const MIN_PROVIDENCE = '2.0';

	/** Version minimale de PHP. */
	public const MIN_PHP = '8.1.0';

	/** Source des entrées de ca_eventlog. */
	public const LOG_SOURCE = 'labelstudio';

	/** Tables prises en charge (§ g.1, D13). */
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
	 * Faux si conf/labelstudio.conf existe avec enabled = 0, ou si Providence
	 * ou PHP sont trop anciens. Le fichier de configuration est facultatif.
	 */
	public static function isEnabled(): bool
	{
		if (self::$enabled !== null) {
			return self::$enabled;
		}
		self::$disabledReason = null;
		if (!defined('__CollectiveAccess__') || version_compare((string)__CollectiveAccess__, self::MIN_PROVIDENCE, '<')) {
			self::$disabledReason = 'Providence ' . self::MIN_PROVIDENCE . ' ou plus récent est exigé.';
		} elseif (version_compare(PHP_VERSION, self::MIN_PHP, '<')) {
			self::$disabledReason = 'PHP 8.1 ou plus récent est exigé.';
		} else {
			$conf = self::path('conf/labelstudio.conf');
			if (is_file($conf) && class_exists('\Configuration')) {
				$config = \Configuration::load($conf);
				$value = $config->get('enabled');
				if ($value !== null && $value !== '' && !(bool)(int)$value) {
					self::$disabledReason = 'Plugin désactivé (enabled = 0 dans conf/labelstudio.conf).';
				}
			}
		}
		return self::$enabled = (self::$disabledReason === null);
	}

	/**
	 * Vocabulaire des portées partagées, lu dans conf/labelstudio.conf
	 * (facultatif). Sans réglage, l'interface dit « Mon groupe » et « Toute la
	 * base ». Seules les clés renseignées sont rendues.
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

	/** Répertoire temporaire du plugin : caGetTempDirPath()/labelstudio. */
	public static function tempDir(): string
	{
		$base = function_exists('caGetTempDirPath') ? (string)caGetTempDirPath() : sys_get_temp_dir();
		$dir = rtrim($base, '/') . '/labelstudio';
		if (!is_dir($dir)) {
			@mkdir($dir, 0700, true);
		}
		return $dir;
	}

	/** Racine des adresses de Providence (__CA_URL_ROOT__). */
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

	/** Identifiant de requête, repris dans les erreurs et le journal. */
	public static function requestId(): string
	{
		static $id = null;
		if ($id === null) {
			$id = bin2hex(random_bytes(8));
		}
		return $id;
	}

	/** Date ISO 8601 avec fuseau, ou null. */
	public static function isoDate(?int $timestamp): ?string
	{
		if (!$timestamp) {
			return null;
		}
		return date('c', $timestamp);
	}
}
