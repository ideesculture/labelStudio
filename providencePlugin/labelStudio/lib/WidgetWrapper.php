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
 * Enrobage des widgets de la colonne de gauche (CONTRAT.md § g.2).
 *
 * AppNavigation::getHTMLWidgets() ne rend que le premier widget dont le
 * domaine correspond à la page. Pour la page de résultats courante
 * (find/Search<T>, Search<T>Advanced, Search<T>Builder, Browse<T> d'une
 * table active), le greffon remplace le handler de ce premier widget par
 * LsWidget/Block, qui rend le widget d'origine puis ajoute le bloc
 * « Étiquettes ». Sans widget pour la page, il en ajoute un, avec son seul
 * bloc. Le handler d'origine est gardé pour la durée de la requête.
 */
final class WidgetWrapper
{
	/** Suffixe des contrôleurs find/Search<suffixe>… et find/Browse<suffixe> par table. */
	public const FIND_SUFFIXES = [
		'ca_objects' => 'Objects',
		'ca_object_lots' => 'ObjectLots',
		'ca_entities' => 'Entities',
		'ca_places' => 'Places',
		'ca_occurrences' => 'Occurrences',
		'ca_collections' => 'Collections',
		'ca_storage_locations' => 'StorageLocations',
		'ca_loans' => 'Loans',
		'ca_movements' => 'Movements',
	];

	public const HANDLER = ['module' => 'labelStudio', 'controller' => 'LsWidget', 'action' => 'Block', 'isplugin' => 1];

	/** @var array<string, array<string, mixed>|null> handler d'origine par clé de widget (null : bloc seul) */
	public static array $originals = [];

	/** Clé du widget enrobé pour la page courante, table et état actif. */
	private static ?string $currentKey = null;
	private static ?string $currentTable = null;
	private static bool $active = false;

	/**
	 * Table d'une page de résultats find/<contrôleur>, ou null.
	 */
	public static function tableForFindController(string $module, string $controller): ?string
	{
		if (strtolower(trim($module, '/')) !== 'find') {
			return null;
		}
		foreach (self::FIND_SUFFIXES as $table => $suffix) {
			foreach (['Search' . $suffix, 'Search' . $suffix . 'Advanced', 'Search' . $suffix . 'Builder', 'Browse' . $suffix] as $c) {
				if (strcasecmp($c, $controller) === 0) {
					return $table;
				}
			}
		}
		return null;
	}

	/**
	 * Modifie la configuration des widgets pour la page courante.
	 * @param array<string, mixed> $config @return array<string, mixed>
	 */
	public static function wrap(array $config, string $module, string $controller): array
	{
		$table = self::tableForFindController($module, $controller);
		if ($table === null || !Launcher::isActiveTable($table)) {
			return $config;
		}
		$destination = '/' . trim($module, '/') . '/' . $controller;
		$key = null;
		foreach ($config as $k => $info) {
			if (!is_array($info) || !isset($info['domain']['module'], $info['domain']['controller'])) {
				continue;
			}
			// même test que AppNavigation::getHTMLWidgets()
			if (@preg_match('!^/' . $info['domain']['module'] . '/' . $info['domain']['controller'] . '$!i', $destination)) {
				$key = (string)$k;
				break;
			}
		}
		if ($key === null) {
			$key = 'labelstudio_' . strtolower($controller);
			$config[$key] = [
				'domain' => ['module' => trim($module, '/'), 'controller' => $controller],
				'handler' => self::HANDLER,
				'requires' => [],
				'parameters' => [],
			];
			self::$originals[$key] = null;
		} else {
			$handler = $config[$key]['handler'] ?? null;
			if (is_array($handler) && ($handler['module'] ?? '') === self::HANDLER['module'] && ($handler['controller'] ?? '') === self::HANDLER['controller']) {
				return $config; // déjà enrobé dans cette requête
			}
			self::$originals[$key] = is_array($handler) ? $handler : null;
			$config[$key]['handler'] = self::HANDLER;
		}
		self::$currentKey = $key;
		self::$currentTable = $table;
		self::$active = true;
		return $config;
	}

	/** Vrai seulement pendant le rendu des widgets d'une page enrobée (LsWidget n'est pas routé). */
	public static function isActive(): bool
	{
		return self::$active;
	}

	public static function currentTable(): ?string
	{
		return self::$currentTable;
	}

	/** @return array<string, mixed>|null */
	public static function currentOriginal(): ?array
	{
		return self::$currentKey !== null ? (self::$originals[self::$currentKey] ?? null) : null;
	}
}
