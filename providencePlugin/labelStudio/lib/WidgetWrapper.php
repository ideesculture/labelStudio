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
 * Wrapping of the widgets of the left column (CONTRAT.md § g.2).
 *
 * AppNavigation::getHTMLWidgets() only renders the first widget whose
 * domain matches the page. For the current results page (find/Search<T>,
 * Search<T>Advanced, Search<T>Builder, Browse<T> of an active table), the
 * plugin replaces the handler of that first widget with LsWidget/Block,
 * which renders the original widget and then adds the "Labels" block.
 * Without a widget for the page, it adds one, with its own block only.
 * The original handler is kept for the duration of the request.
 */
final class WidgetWrapper
{
	/** Suffix of the find/Search<suffix>… and find/Browse<suffix> controllers, per table. */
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

	/** @var array<string, array<string, mixed>|null> original handler per widget key (null: block only) */
	public static array $originals = [];

	/** Key of the wrapped widget for the current page, table and active state. */
	private static ?string $currentKey = null;
	private static ?string $currentTable = null;
	private static bool $active = false;

	/**
	 * Table of a find/<controller> results page, or null.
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
	 * Changes the widget configuration for the current page.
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
			// same test as AppNavigation::getHTMLWidgets()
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
				return $config; // already wrapped in this request
			}
			self::$originals[$key] = is_array($handler) ? $handler : null;
			$config[$key]['handler'] = self::HANDLER;
		}
		self::$currentKey = $key;
		self::$currentTable = $table;
		self::$active = true;
		return $config;
	}

	/** True only while the widgets of a wrapped page are rendered (LsWidget is not routed). */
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
