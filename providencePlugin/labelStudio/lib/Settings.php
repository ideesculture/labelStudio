<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Settings stored as JSON in labelstudio_settings, with defaults when the table is missing. */
final class Settings
{
	/** @return array<string, mixed> */
	public static function defaults(): array
	{
		return [
			'tables' => Plugin::TABLES,
			'openMode' => 'iframe',
			'singlePageEngine' => 'server',
			'pdfTimeoutSeconds' => 300,
			'syncMaxPages' => 2,
			'maxSelection' => 20000,
			'maxLabelsServer' => 20000,
			'maxPagesServer' => 1000,
			'maxConcurrentJobs' => 2,
			'jobMemoryLimit' => '1024M',
			'pdfRetentionHours' => 24,
			'selectionRetentionHours' => 24,
			'dateFormat' => 'dd/MM/yyyy',
			// false: free templates only read the table of the label template
			'allowCrossTableTemplates' => false,
		];
	}

	private const INT_BOUNDS = [
		'pdfTimeoutSeconds' => [30, 1800],
		'syncMaxPages' => [1, 50],
		'maxSelection' => [1, 100000],
		'maxLabelsServer' => [1, 200000],
		'maxPagesServer' => [1, 5000],
		'maxConcurrentJobs' => [1, 8],
		'pdfRetentionHours' => [1, 168],
		'selectionRetentionHours' => [1, 168],
	];

	/** In megabytes. The rendering process gets ADDRESS_SPACE_FACTOR times more address space (Wkhtmltopdf::limits). */
	public const MEMORY_MIN_MB = 128;
	public const MEMORY_MAX_MB = 2048;

	/** Keep in sync with formatDate() in src/lib/fields.js. */
	public const DATE_FORMAT_PATTERN = '#^(?:dd|MM|yyyy|yy|[/. -]){1,30}$#D';

	/** Null when invalid. */
	public static function memoryMegabytes(mixed $value): ?int
	{
		if (!is_string($value) || !preg_match('/^([0-9]{1,5})([MG])$/D', $value, $m)) {
			return null;
		}
		return (int)$m[1] * ($m[2] === 'G' ? 1024 : 1);
	}

	/** @var array<string, mixed>|null */
	private static ?array $cache = null;

	public static function reset(): void
	{
		self::$cache = null;
	}

	/** @return array<string, mixed> */
	public static function all(): array
	{
		if (self::$cache !== null) {
			return self::$cache;
		}
		$values = self::defaults();
		if (Schema::hasTable('labelstudio_settings')) {
			try {
				$db = Schema::db();
				$res = $db->query('SELECT setting_key, value FROM labelstudio_settings');
				if ($res) {
					while ($res->nextRow()) {
						$key = (string)$res->get('setting_key');
						if (!array_key_exists($key, $values)) {
							continue;
						}
						$decoded = json_decode((string)$res->get('value'), true);
						$errors = self::validate($key, $decoded);
						if (!$errors) {
							$values[$key] = $decoded;
						}
					}
				}
			} catch (\Throwable $e) {
				// table unreadable: default values
			}
		}
		return self::$cache = $values;
	}

	public static function get(string $key): mixed
	{
		return self::all()[$key] ?? null;
	}

	/** Settings sent to every user. @return array<string, mixed> */
	public static function publicSettings(): array
	{
		$all = self::all();
		return [
			'openMode' => $all['openMode'],
			'singlePageEngine' => $all['singlePageEngine'],
			'tables' => array_values($all['tables']),
			'dateFormat' => $all['dateFormat'],
			// the client waits for a job at least this long
			'pdfTimeoutSeconds' => (int)$all['pdfTimeoutSeconds'],
		];
	}

	/** @return list<array{path: string, message: string}> */
	public static function validate(string $key, mixed $value): array
	{
		$err = static fn (string $m): array => [['path' => '/' . $key, 'message' => $m]];
		$defaults = self::defaults();
		if (!array_key_exists($key, $defaults)) {
			return $err(I18n::t('settings.unknown'));
		}
		if (isset(self::INT_BOUNDS[$key])) {
			[$min, $max] = self::INT_BOUNDS[$key];
			if (!is_int($value) || $value < $min || $value > $max) {
				return $err(I18n::t('settings.int_range', ['min' => $min, 'max' => $max]));
			}
			return [];
		}
		switch ($key) {
			case 'tables':
				if (!is_array($value) || !array_is_list($value)) {
					return $err(I18n::t('settings.tables_list'));
				}
				foreach ($value as $t) {
					if (!is_string($t) || !in_array($t, Plugin::TABLES, true)) {
						return $err(I18n::t('settings.table_unsupported'));
					}
				}
				return [];
			case 'openMode':
				return in_array($value, ['iframe', 'tab'], true) ? [] : $err(I18n::t('settings.either', ['a' => 'iframe', 'b' => 'tab']));
			case 'singlePageEngine':
				return in_array($value, ['server', 'browser'], true) ? [] : $err(I18n::t('settings.either', ['a' => 'server', 'b' => 'browser']));
			case 'jobMemoryLimit':
				$mb = self::memoryMegabytes($value);
				return ($mb !== null && $mb >= self::MEMORY_MIN_MB && $mb <= self::MEMORY_MAX_MB) ? [] : $err(I18n::t('settings.memory_limit'));
			case 'allowCrossTableTemplates':
				return is_bool($value) ? [] : $err(I18n::t('settings.boolean'));
			case 'dateFormat':
				return (is_string($value) && strlen($value) <= 30 && preg_match(self::DATE_FORMAT_PATTERN, $value) && preg_match('/dd|MM|yy/', $value))
					? [] : $err(I18n::t('settings.date_format'));
		}
		return [];
	}

	/**
	 * Values must have been validated.
	 * @param array<string, mixed> $values
	 * @return list<string> changed keys
	 */
	public static function save(array $values, int $userId): array
	{
		$current = self::all();
		$changed = [];
		$db = Schema::db();
		foreach ($values as $key => $value) {
			if (($current[$key] ?? null) === $value) {
				continue;
			}
			$json = json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
			$db->query(
				'REPLACE INTO labelstudio_settings (setting_key, value, updated_on, updated_by) VALUES (?, ?, ?, ?)',
				[$key, $json, time(), $userId]
			);
			$changed[] = $key;
		}
		self::reset();
		return $changed;
	}
}
