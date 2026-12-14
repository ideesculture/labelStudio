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

use LabelStudio\Print\Engine;

/**
 * Launcher (CONTRAT.md § g.3): HTML of the inspector buttons and of the
 * results block, shared script (host/launcher.js, once per page, without
 * jQuery) that opens the application in a full-screen iframe or in a tab,
 * and postMessage v1 protocol on the Providence page side (§ g.5).
 */
final class Launcher
{
	private static bool $scriptDone = false;

	/** @var array<string, bool>|null */
	private static ?array $activeTables = null;

	/**
	 * May the hooks add anything for this user?
	 * Plugin enabled, user logged in, tables installed and up to date, engine
	 * usable (§ i.2, D12; decision of 2026-12-09 for the tables).
	 * Printing is open to any logged-in user (D1).
	 */
	public static function allowed($request): bool
	{
		if (!Plugin::isEnabled() || !$request || !isset($request->user) || !$request->user || !$request->user->getPrimaryKey()) {
			return false;
		}
		return self::ready();
	}

	/**
	 * Is the plugin ready to print for everyone: tables up to date (schema ok)
	 * and engine usable? Otherwise nothing is added to the pages, and only the
	 * holders of the configure right see "Install labelStudio" in Manage.
	 */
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

	/** Tests only: class standing for the Session of the core (null: \Session). */
	public static ?string $sessionClass = null;

	/**
	 * Clears the menu cache that Providence keeps in the session
	 * (AppNavigation, do_menu_bar_caching) when the entries of the plugin
	 * change, so that "Install labelStudio" and "Label configuration" never
	 * show up together. The variables of the core are written only when the
	 * Session class and its getVar and setVar methods exist (plan P3): if the
	 * core changes, the cache simply expires on its own (ten minutes). True
	 * when the cache was cleared.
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

	/** Active tables (§ g.1), same rule as the API (FieldCatalog). */
	public static function isActiveTable(string $table): bool
	{
		if (self::$activeTables === null) {
			self::$activeTables = array_fill_keys(FieldCatalog::activeTables(), true);
		}
		return isset(self::$activeTables[$table]);
	}

	/** Button below the inspector of a record (ctx=record) or of a set (ctx=set). */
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
		$logo = self::logo($label);
		return self::styles()
			. '<div class="labelstudio-inspector" id="labelstudio-inspector">'
			. self::link($params, $opts, $returnUrl, $label, 'labelstudio-logo', $logo)
			. '</div>' . self::script();
	}

	/** "Labels" block of the left column of the results (ctx=find, or ids for the checked records). */
	public static function resultsBlock(string $table, int $count, ?string $findType, ?string $returnUrl, string $csrfToken = ''): string
	{
		$params = ['ctx' => 'find', 'table' => $table];
		$opts = ['ctx' => 'find', 'table' => $table];
		if ($findType !== null) {
			$params['find_type'] = $findType;
			$opts['findType'] = $findType;
		}
		$html = self::styles() . '<div class="labelstudio-results" id="labelstudio-results" data-table="' . self::e($table) . '" data-count="' . $count . '">';
		if ($count > 0) {
			// same logo as below the inspector; the full label (with the number of results) stays as a tooltip
			$all = I18n::t('launcher.print_all', ['count' => $count]);
			$html .= '<div class="labelstudio-all">'
				. self::link($params, $opts, $returnUrl, $all, 'labelstudio-logo', self::logo($all))
				. '</div>'
				. '<div class="labelstudio-checked" hidden>'
				. '<a href="#" class="labelstudio-launch-ids labelstudio-button" data-table="' . self::e($table) . '" data-csrf="' . self::e($csrfToken) . '" data-label="'
				. self::e(I18n::t('launcher.print_checked')) . '"></a></div>';
		} else {
			$html .= '<p class="labelstudio-empty">' . self::e(I18n::t('launcher.no_results')) . '</p>';
		}
		return $html . '</div>' . self::script();
	}

	/** Plugin logo, centred, without border or background; the label stays as a tooltip and as alternative text. */
	private static function logo(string $label): string
	{
		return '<img src="' . self::e(Plugin::assetsBase('image') . '/logo-labelstudio.png') . '" alt="' . self::e($label) . '">';
	}

	/** Path of the current page, used as the return address (same origin, starts with /). */
	public static function currentPath(): ?string
	{
		$uri = (string)($_SERVER['REQUEST_URI'] ?? '');
		return Http::safeReturnPath($uri !== '' ? $uri : null);
	}

	/**
	 * Real link to the host page: a plain click opens the iframe (if
	 * openMode = iframe), Ctrl, Cmd or a middle click open a tab.
	 * @param array<string, string|int> $params @param array<string, mixed> $opts
	 */
	private static function link(array $params, array $opts, ?string $returnUrl, string $label, string $class, ?string $html = null): string
	{
		$params['route'] = 'imprimer';
		if ($returnUrl !== null) {
			$params['return'] = $returnUrl;
		}
		$opts['route'] = 'imprimer';
		$href = Plugin::hostUrl() . '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
		$data = json_encode($opts, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
		return '<a href="' . self::e($href) . '" target="_blank" rel="opener" class="labelstudio-launch ' . self::e($class) . '" data-labelstudio="' . self::e((string)$data) . '"'
			. ($html !== null ? ' title="' . self::e($label) . '">' . $html : '>' . self::e($label)) . '</a>';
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
		// host/launcher.css: no inline style in the Providence pages (plan 1.4)
		return '<link rel="stylesheet" id="labelstudio-launcher-style" href="' . self::e(Plugin::hostAsset('launcher.css')) . '">';
	}

	/**
	 * Shared script (host/launcher.js), inserted only once per page, after its
	 * settings in a JSON data element: no inline script in the Providence pages.
	 */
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
			// new CSRF token after each submission of the checked records (LsHost/Open spends it)
			'statusUrl' => Plugin::apiBase() . '/Status',
		];
		return Http::jsonScript('labelstudio-launcher-conf', $conf)
			. '<script src="' . self::e(Plugin::hostAsset('launcher.js')) . '"></script>';
	}
}
