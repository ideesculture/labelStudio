<?php
/* ----------------------------------------------------------------------
 * labelstudio, greffon CollectiveAccess Providence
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
 * Réglages du greffon (table labelstudio_settings, valeur en JSON).
 * Table absente ou vide : valeurs par défaut (exigence E5).
 */
final class Settings
{
	/** @return array<string, mixed> */
	public static function defaults(): array
	{
		return [
			'tables' => Plugin::TABLES,
			'openMode' => 'iframe',
			'singlePageEngine' => 'server',
			'wkhtmltopdfPath' => '',
			'pdfTimeoutSeconds' => 300,
			'syncMaxPages' => 2,
			'maxSelection' => 20000,
			'maxLabelsServer' => 20000,
			'maxPagesServer' => 1000,
			'maxConcurrentJobs' => 2,
			'jobMemoryLimit' => '1024M',
			'pdfRetentionHours' => 24,
			'selectionRetentionHours' => 24,
			'assetsMode' => 'controller',
			'dateFormat' => 'dd/MM/yyyy',
			// Q-L2-1 (GM, 09/12) : un gabarit libre ne lit que la table du modèle, sauf si l'administrateur lève l'interdiction
			'allowCrossTableTemplates' => false,
		];
	}

	/** Bornes des entiers (openapi.yaml, Settings). */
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
				// table illisible : valeurs par défaut
			}
		}
		return self::$cache = $values;
	}

	public static function get(string $key): mixed
	{
		return self::all()[$key] ?? null;
	}

	/** Réglages utiles au client (PublicSettings). @return array<string, mixed> */
	public static function publicSettings(): array
	{
		$all = self::all();
		return [
			'openMode' => $all['openMode'],
			'singlePageEngine' => $all['singlePageEngine'],
			'tables' => array_values($all['tables']),
			'dateFormat' => $all['dateFormat'],
		];
	}

	/**
	 * Valide une valeur. @return list<array{path: string, message: string}>
	 */
	public static function validate(string $key, mixed $value): array
	{
		$err = static fn (string $m): array => [['path' => '/' . $key, 'message' => $m]];
		$defaults = self::defaults();
		if (!array_key_exists($key, $defaults)) {
			return $err('réglage inconnu');
		}
		if (isset(self::INT_BOUNDS[$key])) {
			[$min, $max] = self::INT_BOUNDS[$key];
			if (!is_int($value) || $value < $min || $value > $max) {
				return $err("entier entre $min et $max attendu");
			}
			return [];
		}
		switch ($key) {
			case 'tables':
				if (!is_array($value) || !array_is_list($value)) {
					return $err('liste de tables attendue');
				}
				foreach ($value as $t) {
					if (!is_string($t) || !in_array($t, Plugin::TABLES, true)) {
						return $err('table non prise en charge');
					}
				}
				return [];
			case 'openMode':
				return in_array($value, ['iframe', 'tab'], true) ? [] : $err('iframe ou tab attendu');
			case 'singlePageEngine':
				return in_array($value, ['server', 'browser'], true) ? [] : $err('server ou browser attendu');
			case 'assetsMode':
				return in_array($value, ['controller', 'direct'], true) ? [] : $err('controller ou direct attendu');
			case 'wkhtmltopdfPath':
				if (!is_string($value) || strlen($value) > 500) {
					return $err('chemin de 500 caractères au plus attendu');
				}
				if ($value !== '' && $value[0] !== '/') {
					return $err('chemin absolu attendu');
				}
				return [];
			case 'jobMemoryLimit':
				return (is_string($value) && preg_match('/^[0-9]+[MG]$/', $value)) ? [] : $err('valeur du type 1024M attendue');
			case 'allowCrossTableTemplates':
				return is_bool($value) ? [] : $err('booléen attendu');
			case 'dateFormat':
				return (is_string($value) && $value !== '' && strlen($value) <= 50) ? [] : $err('format de date attendu');
		}
		return [];
	}

	/**
	 * Enregistre des réglages déjà validés. @param array<string, mixed> $values
	 * @return list<string> clés modifiées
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
