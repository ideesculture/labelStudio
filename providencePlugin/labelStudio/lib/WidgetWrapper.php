<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * AppNavigation::getHTMLWidgets() renders only the first widget matching the page. On results
 * pages, its handler is replaced by LsWidget/Block, which renders the original, then our block.
 */
final class WidgetWrapper
{
	/** Suffix of the find/Search* and find/Browse* controllers. */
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

	/** @var array<string, array<string, mixed>|null> original handlers (null: our block only) */
	public static array $originals = [];

	private static ?string $currentKey = null;
	private static ?string $currentTable = null;
	private static bool $active = false;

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

	/** @param array<string, mixed> $config @return array<string, mixed> */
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
			// Same test as AppNavigation::getHTMLWidgets().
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
				return $config; // already wrapped
			}
			self::$originals[$key] = is_array($handler) ? $handler : null;
			$config[$key]['handler'] = self::HANDLER;
		}
		self::$currentKey = $key;
		self::$currentTable = $table;
		self::$active = true;
		return $config;
	}

	/** False when LsWidget is called directly through its URL. */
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
