<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

use LabelStudio\Print\Engine;

/** Buttons added to the Providence pages, and the script that opens the application. */
final class Launcher
{
	private static bool $scriptDone = false;

	/** @var array<string, bool>|null */
	private static ?array $activeTables = null;

	/** Any logged-in user may print, once the plugin is ready. */
	public static function allowed($request): bool
	{
		if (!Plugin::isEnabled() || !$request || !isset($request->user) || !$request->user || !$request->user->getPrimaryKey()) {
			return false;
		}
		return self::ready();
	}

	/** Tables up to date and engine usable; otherwise nothing is added to the pages. */
	public static function ready(): bool
	{
		try {
			if ((Schema::state()['state'] ?? '') !== 'ok') {
				return false;
			}
		} catch (\Throwable $e) {
			return false;
		}
		return Engine::launchersAllowed();
	}

	/** Tests only: replaces \Session. */
	public static ?string $sessionClass = null;

	/**
	 * Clears the menu that Providence keeps in the session when our entries change.
	 * If the core changes, the cache expires on its own after ten minutes.
	 */
	public static function syncMenuCache(string $signature): bool
	{
		$session = self::$sessionClass ?? '\Session';
		if (!class_exists($session) || !method_exists($session, 'getVar') || !method_exists($session, 'setVar')) {
			return false;
		}
		if ((string)$session::getVar('labelstudio_menu_entries') === $signature) {
			return false;
		}
		$session::setVar('labelstudio_menu_entries', $signature);
		$session::setVar('ca_nav_menubar_cache_lasttime', 0);
		$session::setVar('ca_nav_menubar_cache', null);
		$session::setVar('ca_nav_menubar_link_cache', null);
		return true;
	}

	public static function isActiveTable(string $table): bool
	{
		if (self::$activeTables === null) {
			self::$activeTables = array_fill_keys(FieldCatalog::activeTables(), true);
		}
		return isset(self::$activeTables[$table]);
	}

	public static function inspectorButton(string $ctx, string $table, int $id, ?string $returnUrl): string
	{
		$params = ['ctx' => $ctx, 'table' => $table];
		$opts = ['ctx' => $ctx, 'table' => $table];
		if ($ctx === 'set') {
			$params['set_id'] = $id;
			$opts['setId'] = $id;
			$label = I18n::t('launcher.set_button');
		} else {
			$params['id'] = $id;
			$opts['id'] = $id;
			$label = I18n::t('launcher.record_button');
		}
		// One bordered line: label on the left, button on the right.
		return self::styles()
			. '<div class="labelstudio-inspector" id="labelstudio-inspector">'
			. '<span class="labelstudio-inspector-label">' . self::e($label) . '</span>'
			. self::link($params, $opts, $returnUrl, $label, 'labelstudio-inspector-button', self::e(I18n::t('launcher.generate')))
			. '</div>' . self::script();
	}

	public static function resultsBlock(string $table, int $count, ?string $findType, ?string $returnUrl, string $csrfToken): string
	{
		$params = ['ctx' => 'find', 'table' => $table];
		$opts = ['ctx' => 'find', 'table' => $table];
		if ($findType !== null) {
			$params['find_type'] = $findType;
			$opts['findType'] = $findType;
		}
		$html = self::styles() . '<div class="labelstudio-results" id="labelstudio-results" data-table="' . self::e($table) . '" data-count="' . $count . '">';
		if ($count > 0) {
			$all = I18n::t('launcher.print_all', ['count' => $count]);
			// Same line as in the inspector of a record: label on the left, button on the right.
			$html .= '<div class="labelstudio-all labelstudio-inspector">'
				. '<span class="labelstudio-inspector-label">' . self::e(I18n::t('launcher.results_label')) . '</span>'
				. self::link($params, $opts, $returnUrl, $all, 'labelstudio-inspector-button', self::e(I18n::t('launcher.generate')))
				. '</div>'
				. '<div class="labelstudio-checked" hidden>'
				. '<a href="#" class="labelstudio-launch-ids labelstudio-button" data-table="' . self::e($table) . '" data-csrf="' . self::e($csrfToken) . '" data-label="'
				. self::e(I18n::t('launcher.print_checked')) . '"></a></div>';
		} else {
			$html .= '<p class="labelstudio-empty">' . self::e(I18n::t('launcher.no_results')) . '</p>';
		}
		return $html . '</div>' . self::script();
	}

	public static function currentPath(): ?string
	{
		$uri = (string)($_SERVER['REQUEST_URI'] ?? '');
		return Http::safeReturnPath($uri !== '' ? $uri : null);
	}

	/**
	 * Plain click: iframe or tab, as set by openMode. Ctrl, Cmd or middle click: tab.
	 * @param array<string, string|int> $params @param array<string, mixed> $opts
	 */
	private static function link(array $params, array $opts, ?string $returnUrl, string $label, string $class, string $html): string
	{
		$params['route'] = 'imprimer';
		if ($returnUrl !== null) {
			$params['return'] = $returnUrl;
		}
		$opts['route'] = 'imprimer';
		$href = Plugin::hostUrl() . '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
		$data = json_encode($opts, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
		return '<a href="' . self::e($href) . '" target="_blank" rel="opener" class="labelstudio-launch ' . self::e($class) . '" data-labelstudio="' . self::e((string)$data) . '"'
			. ' title="' . self::e($label) . '">' . $html . '</a>';
	}

	private static function e(string $s): string
	{
		return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
	}

	private static bool $stylesDone = false;

	private static function styles(): string
	{
		if (self::$stylesDone) {
			return '';
		}
		self::$stylesDone = true;
		return '<link rel="stylesheet" id="labelstudio-launcher-style" href="' . self::e(Plugin::hostAsset('launcher.css')) . '">';
	}

	/** Inserted once per page. Settings go in a JSON element: no inline script. */
	public static function script(): string
	{
		if (self::$scriptDone) {
			return '';
		}
		self::$scriptDone = true;
		$conf = [
			'hostUrl' => Plugin::hostUrl(),
			'openUrl' => Plugin::urlRoot() . '/index.php/labelStudio/LsHost/Open',
			'openMode' => (Settings::get('openMode') === 'tab') ? 'tab' : 'iframe',
			'texts' => [
				'loading' => I18n::t('launcher.loading'),
				'close' => I18n::t('host.close'),
			],
			// LsHost/Open spends the CSRF token: the script asks Status for a new one.
			'statusUrl' => Plugin::apiBase() . '/Status',
		];
		return Http::jsonScript('labelstudio-launcher-conf', $conf)
			. '<script src="' . self::e(Plugin::hostAsset('launcher.js')) . '"></script>';
	}
}
