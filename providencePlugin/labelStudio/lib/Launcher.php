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

use LabelStudio\Print\Engine;

/**
 * Lanceur (CONTRAT.md § g.3) : HTML des boutons de l'inspecteur et du bloc
 * des résultats, script commun (une fois par page, sans jQuery) qui ouvre
 * l'application dans une iframe plein écran ou dans un onglet, et protocole
 * postMessage v1 côté page Providence (§ g.5).
 */
final class Launcher
{
	private static bool $scriptDone = false;

	/** @var array<string, bool>|null */
	private static ?array $activeTables = null;

	/**
	 * Les accroches peuvent-elles ajouter quelque chose pour cet utilisateur ?
	 * Plugin actif, utilisateur connecté, tables installées et à jour, moteur
	 * utilisable (§ i.2, D12 ; décision du 09/12/2026 pour les tables).
	 * L'impression est ouverte à tout utilisateur connecté (D1).
	 */
	public static function allowed($request): bool
	{
		if (!Plugin::isEnabled() || !$request || !isset($request->user) || !$request->user || !$request->user->getPrimaryKey()) {
			return false;
		}
		return self::ready();
	}

	/**
	 * Le plugin est-il prêt à imprimer pour tous : tables à jour (schéma ok)
	 * et moteur utilisable ? Sinon rien n'est ajouté aux pages, et seuls les
	 * titulaires du droit configure voient « Installer labelStudio » dans Gérer.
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

	/** Tables actives (§ g.1), même règle que l'API (FieldCatalog). */
	public static function isActiveTable(string $table): bool
	{
		if (self::$activeTables === null) {
			self::$activeTables = array_fill_keys(FieldCatalog::activeTables(), true);
		}
		return isset(self::$activeTables[$table]);
	}

	/** Bouton sous l'inspecteur d'une fiche (ctx=record) ou d'un ensemble (ctx=set). */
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

	/** Bloc « Étiquettes » de la colonne de gauche des résultats (ctx=find, ou ids pour les fiches cochées). */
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
			// même logo que sous l'inspecteur ; le libellé complet (avec le nombre de résultats) reste en info-bulle
			$all = I18n::t('launcher.print_all', ['count' => $count]);
			$html .= '<div class="labelstudio-all">'
				. self::link($params, $opts, $returnUrl, $all, 'labelstudio-logo', self::logo($all))
				. '</div>'
				. '<div class="labelstudio-checked" style="display:none">'
				. '<a href="#" class="labelstudio-launch-ids labelstudio-button" data-table="' . self::e($table) . '" data-csrf="' . self::e($csrfToken) . '" data-label="'
				. self::e(I18n::t('launcher.print_checked')) . '"></a></div>';
		} else {
			$html .= '<p class="labelstudio-empty">' . self::e(I18n::t('launcher.no_results')) . '</p>';
		}
		return $html . '</div>' . self::script();
	}

	/** Logo du plugin, centré, sans bordure ni fond ; le libellé reste en info-bulle et en texte de remplacement. */
	private static function logo(string $label): string
	{
		return '<img src="' . self::e(Plugin::assetsBase('image') . '/logo-labelstudio.png') . '" alt="' . self::e($label) . '">';
	}

	/** Chemin de la page courante, comme adresse de retour (même origine, commence par /). */
	public static function currentPath(): ?string
	{
		$uri = (string)($_SERVER['REQUEST_URI'] ?? '');
		return Http::safeReturnPath($uri !== '' ? $uri : null);
	}

	/**
	 * Lien réel vers la page hôte : un clic simple ouvre l'iframe (si
	 * openMode = iframe), Ctrl, Cmd ou le clic du milieu ouvrent un onglet.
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
		return '<style id="labelstudio-launcher-style">'
			. '.labelstudio-inspector{margin:8px 0 4px 0;text-align:center;}'
			. 'a.labelstudio-logo,a.labelstudio-logo:hover{display:inline-block;padding:0;border:0;background:none;box-shadow:none;text-decoration:none;line-height:0;}'
			. 'a.labelstudio-logo img{display:block;height:22px;width:auto;border:0;}'
			. '.labelstudio-results{margin:10px 0 6px 0;padding-top:8px;border-top:1px solid #ddd;text-align:center;}'
			. '.labelstudio-results .labelstudio-checked{margin-top:4px;}'
			. '.labelstudio-results .labelstudio-empty{font-size:11px;color:#666;margin:0;}'
			. 'a.labelstudio-button{display:inline-block;padding:3px 8px;border:1px solid #8a8a8a;border-radius:3px;background:#f4f4f4;color:#222;font-size:11px;text-decoration:none;white-space:normal;}'
			. 'a.labelstudio-button:hover{background:#e6e6e6;text-decoration:none;}'
			. '#labelstudio-overlay{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100000;background:#fff;}'
			. '#labelstudio-overlay iframe{border:0;width:100%;height:100%;display:block;}'
			. '#labelstudio-overlay .labelstudio-loading{position:absolute;top:45%;left:0;right:0;text-align:center;font:14px sans-serif;color:#555;}'
			. '#labelstudio-overlay .labelstudio-close{position:absolute;top:8px;right:12px;z-index:1;font:13px sans-serif;padding:4px 10px;cursor:pointer;}'
			. '</style>';
	}

	/** Script commun, inséré une seule fois par page. */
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
		];
		$json = json_encode($conf, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);
		return '<script>window.LABELSTUDIO_LAUNCHER_CONF = ' . $json . ';' . self::JS . '</script>';
	}

	/** ES5, sans jQuery ; le protocole est celui de § g.5. */
	private const JS = <<<'JS'
(function () {
  if (window.LabelStudioLauncher) { return; }
  var C = window.LABELSTUDIO_LAUNCHER_CONF || {};
  var NS = 'labelstudio', V = 1, FRAME = 'labelstudio-frame';
  var overlay = null, frame = null, savedOverflow = null, savedTitle = null;

  function qs(o) {
    var out = [];
    for (var k in o) { if (o.hasOwnProperty(k) && o[k] !== null && o[k] !== undefined && o[k] !== '') { out.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); } }
    return out.join('&');
  }
  function here() { return location.pathname + location.search; }
  function safePath(u) { return typeof u === 'string' && u.charAt(0) === '/' && u.charAt(1) !== '/' && u.charAt(1) !== '\\'; }

  function hostUrl(o, embed) {
    var p = { ctx: o.ctx || 'none', table: o.table, route: o.route || 'imprimer', embed: embed ? 1 : 0, 'return': o.returnUrl || here() };
    if (o.ctx === 'record') { p.id = o.id; }
    if (o.ctx === 'set') { p.set_id = o.setId; }
    if (o.ctx === 'find' && o.findType) { p.find_type = o.findType; }
    return C.hostUrl + '?' + qs(p);
  }

  function closeOverlay(refresh) {
    if (!overlay) { return; }
    overlay.parentNode.removeChild(overlay);
    overlay = null; frame = null;
    document.documentElement.style.overflow = savedOverflow || '';
    if (savedTitle !== null) { document.title = savedTitle; savedTitle = null; }
    if (refresh) { location.reload(); }
  }

  function requestClose() {
    if (!frame) { return; }
    var loading = overlay && overlay.getAttribute('data-ready') !== '1';
    if (loading) { closeOverlay(false); return; }
    try { frame.contentWindow.postMessage({ ns: NS, v: V, type: 'close-request' }, location.origin); } catch (e) { closeOverlay(false); }
  }

  function openOverlay(src) {
    closeOverlay(false);
    savedOverflow = document.documentElement.style.overflow;
    savedTitle = document.title;
    document.documentElement.style.overflow = 'hidden';
    overlay = document.createElement('div');
    overlay.id = 'labelstudio-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    var loading = document.createElement('div');
    loading.className = 'labelstudio-loading';
    loading.textContent = (C.texts && C.texts.loading) || '…';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'labelstudio-close';
    btn.textContent = (C.texts && C.texts.close) || 'Fermer';
    btn.onclick = function () { closeOverlay(false); }; // secours, retiré à « ready »
    frame = document.createElement('iframe');
    frame.name = FRAME;
    frame.title = 'labelstudio';
    overlay.appendChild(loading);
    overlay.appendChild(btn);
    overlay.appendChild(frame);
    document.body.appendChild(overlay);
    if (src) { frame.src = src; }
    return frame;
  }

  function onReady() {
    if (!overlay) { return; }
    overlay.setAttribute('data-ready', '1');
    var l = overlay.querySelector('.labelstudio-loading'); if (l) { l.parentNode.removeChild(l); }
    var b = overlay.querySelector('.labelstudio-close'); if (b) { b.parentNode.removeChild(b); }
  }

  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin || !frame || ev.source !== frame.contentWindow) { return; }
    var m = ev.data;
    if (!m || m.ns !== NS || m.v !== V) { return; }
    switch (m.type) {
      case 'ready': onReady(); break;
      case 'close': closeOverlay(!!m.refresh); break;
      case 'navigate':
        if (safePath(m.url)) { closeOverlay(false); location.href = m.url; }
        break;
      case 'session-expired': closeOverlay(false); location.reload(); break;
      case 'title': if (typeof m.title === 'string') { document.title = m.title; } break;
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (overlay && (ev.key === 'Escape' || ev.keyCode === 27)) { requestClose(); }
  });

  function postIds(table, ids, mode, token) {
    var target = '_blank';
    if (mode === 'iframe') { openOverlay(null); target = FRAME; }
    var f = document.createElement('form');
    f.method = 'post';
    f.action = C.openUrl;
    f.target = target;
    f.style.display = 'none';
    var fields = { csrfToken: token || '', table: table, ids: ids.join(','), embed: mode === 'iframe' ? '1' : '0', 'return': here(), route: 'imprimer' };
    for (var k in fields) {
      if (fields.hasOwnProperty(k)) { var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = fields[k]; f.appendChild(i); }
    }
    document.body.appendChild(f);
    f.submit();
    f.parentNode.removeChild(f);
  }

  function open(o) {
    o = o || {};
    var mode = o.mode || C.openMode || 'iframe';
    if (o.ctx === 'ids') { postIds(o.table, o.ids || [], mode, o.csrfToken); return; }
    if (mode === 'tab') { window.open(hostUrl(o, false), '_blank'); return; }
    openOverlay(hostUrl(o, true));
  }

  function checkedIds() {
    // même sélecteur que Providence (« Ajouter à un ensemble ») ; la page peut contenir plusieurs #caFindResultsForm
    var boxes = document.querySelectorAll('#caFindResultsForm input.addItemToSetControl:checked'), ids = [];
    for (var i = 0; i < boxes.length; i++) {
      var v = parseInt(boxes[i].value, 10);
      if (!(v > 0)) { var mm = /(\d+)$/.exec(boxes[i].name || boxes[i].id || ''); v = mm ? parseInt(mm[1], 10) : 0; }
      if (v > 0 && ids.indexOf(v) < 0) { ids.push(v); }
    }
    return ids;
  }

  function refreshChecked() {
    var blocks = document.querySelectorAll('.labelstudio-results');
    var n = checkedIds().length;
    for (var i = 0; i < blocks.length; i++) {
      var box = blocks[i].querySelector('.labelstudio-checked');
      var a = blocks[i].querySelector('.labelstudio-launch-ids');
      if (!box || !a) { continue; }
      box.style.display = n > 0 ? '' : 'none';
      a.textContent = (a.getAttribute('data-label') || '').replace('{count}', String(n));
    }
  }

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t && t.className && String(t.className).indexOf('addItemToSetControl') >= 0) { refreshChecked(); }
  }, true);
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== document && !(t.className && (/\blabelstudio-launch(-ids)?\b/).test(String(t.className)))) { t = t.parentNode; }
    if (!t || t === document) {
      // « tout cocher » de Providence : relire les cases après son traitement
      setTimeout(refreshChecked, 0);
      return;
    }
    var newTab = ev.ctrlKey || ev.metaKey || ev.shiftKey || (ev.button && ev.button !== 0);
    if (/\blabelstudio-launch-ids\b/.test(String(t.className))) {
      ev.preventDefault();
      var ids = checkedIds();
      if (ids.length) { postIds(t.getAttribute('data-table'), ids, newTab ? 'tab' : (C.openMode || 'iframe'), t.getAttribute('data-csrf')); }
      return;
    }
    if (newTab || C.openMode === 'tab') { return; }
    var o = null;
    try { o = JSON.parse(t.getAttribute('data-labelstudio') || 'null'); } catch (e) { o = null; }
    if (!o) { return; }
    ev.preventDefault();
    o.mode = 'iframe';
    o.returnUrl = here();
    open(o);
  });

  window.LabelStudioLauncher = { open: open, close: requestClose, refreshChecked: refreshChecked };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', refreshChecked); } else { refreshChecked(); }
}());
JS;
}
