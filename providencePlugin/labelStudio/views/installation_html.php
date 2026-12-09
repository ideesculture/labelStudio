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
 *
 * Écran d'installation, rendu dans la page classique de Providence (menu,
 * en-tête, pied de page) : tables du plugin et moteur PDF. Les boutons
 * appellent l'API du plugin (Migrate, SettingsSave, EngineCheck).
 */

use LabelStudio\I18n;

$boot = (array)$this->getVar('boot');
$schema = (array)($boot['schema'] ?? []);
$engine = (array)($boot['engine'] ?? []);
$rights = (array)($boot['rights'] ?? []);
$canConfigure = !empty($rights['configure']);
$schemaState = (string)($schema['state'] ?? '');
$engineState = (string)($engine['state'] ?? '');
$needsInstall = in_array($schemaState, ['absent', 'error', 'outdated'], true);
$upgrade = ($schemaState === 'outdated');
$e = static fn ($s): string => htmlspecialchars((string)$s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
$button = static fn (string $id, string $label, string $attrs = ''): string =>
	'<a href="#" class="form-button" id="' . $id . '" ' . $attrs . '><span class="form-button">' . htmlspecialchars($label, ENT_QUOTES | ENT_HTML5, 'UTF-8') . '</span></a>';
$js = [
	'apiBase' => (string)($boot['apiBase'] ?? ''),
	'csrfToken' => (string)($boot['csrfToken'] ?? ''),
	'target' => (int)($schema['latest'] ?? 0),
];
?>
<div class="sectionBox" id="labelstudio-installation">
	<h1><?= $e($upgrade ? I18n::t('host.upgrade_title') : I18n::t('host.install_title')); ?></h1>
	<p><?= $e(I18n::t('host.versions', ['plugin' => (string)($boot['pluginVersion'] ?? ''), 'schema' => (int)($schema['version'] ?? 0), 'latest' => (int)($schema['latest'] ?? 0)])); ?></p>

	<h2><?= $e(I18n::t('host.tables')); ?></h2>
<?php if ($needsInstall) { ?>
<?php 	if ($canConfigure) { ?>
	<p><?= $e(I18n::t($upgrade ? 'host.tables_outdated' : 'host.tables_absent')); ?></p>
	<ul>
<?php 		foreach ((array)($schema['pending'] ?? []) as $m) { ?>
		<li><?= $e(I18n::t('host.migration', ['version' => sprintf('%03d', (int)$m['version']), 'name' => (string)$m['name']])); ?></li>
<?php 		} ?>
<?php 		foreach ((array)($schema['missingTables'] ?? []) as $t) { ?>
		<li><code><?= $e($t); ?></code></li>
<?php 		} ?>
	</ul>
	<p><?= $button('labelstudio-migrate', I18n::t($upgrade ? 'host.upgrade_button' : 'host.install_button')); ?></p>
<?php 	} else { ?>
	<p id="labelstudio-not-installed"><?= $e(I18n::t('host.not_installed')); ?></p>
<?php 	} ?>
<?php } elseif ($schemaState === 'newer') { ?>
	<p id="labelstudio-schema-newer"><?= $e(I18n::t('error.SCHEMA_NEWER')); ?></p>
<?php } else { ?>
	<p id="labelstudio-schema-ok"><?= $e(I18n::t('host.schema_ok', ['version' => (int)($schema['version'] ?? 0)])); ?></p>
<?php } ?>

<?php if ($canConfigure) { ?>
	<h2><?= $e(I18n::t('host.engine')); ?></h2>
	<p id="labelstudio-engine" data-state="<?= $e($engineState); ?>">
		<strong><?= $e(I18n::t('host.engine_state.' . ($engineState !== '' ? $engineState : 'missing'))); ?></strong>
<?php 	if (!empty($engine['version']) || !empty($engine['path'])) { ?>
		: wkhtmltopdf <?= $e($engine['version'] ?? ''); ?> <code><?= $e($engine['path'] ?? ''); ?></code>
<?php 	} ?>
<?php 	if (!empty($engine['reason'])) { ?>
		<br/><?= $e($engine['reason']); ?>
<?php 	} ?>
	</p>
<?php 	if ($engineState !== 'ok') { ?>
	<p><?= $e(I18n::t('host.engine_message')); ?></p>
	<p>
		<label for="labelstudio-path"><?= $e(I18n::t('host.engine_path')); ?></label>
		<input type="text" id="labelstudio-path" size="50" placeholder="/usr/local/bin/wkhtmltopdf"/>
	</p>
<?php 	} ?>
	<p><?= $button('labelstudio-recheck', I18n::t('host.recheck_button')); ?></p>
<?php } ?>

	<p id="labelstudio-result" style="display:none"></p>
</div>
<div class="editorBottomPadding"><!-- empty --></div>

<script type="text/javascript">
(function () {
	var B = <?= json_encode($js, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES); ?>;
	var busy = false;
	function show(text) {
		var r = document.getElementById('labelstudio-result');
		r.textContent = text;
		r.style.display = '';
	}
	// POST to the plugin API; calls done() on success, shows the server message otherwise
	function post(action, body, done) {
		var x = new XMLHttpRequest();
		x.open('POST', B.apiBase + '/' + action);
		x.setRequestHeader('Content-Type', 'application/json');
		x.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
		x.setRequestHeader('X-CSRF-Token', B.csrfToken);
		x.onload = function () {
			var data = null;
			try { data = JSON.parse(x.responseText); } catch (err) { data = null; }
			if (x.status >= 200 && x.status < 300 && data && data.ok !== false) { done(); return; }
			busy = false;
			show((data && data.error && data.error.message) ? data.error.message : ('HTTP ' + x.status));
		};
		x.onerror = function () { busy = false; show('HTTP 0'); };
		x.send(JSON.stringify(body));
	}
	function reload() { window.location.reload(); }
	function bind(id, handler) {
		var el = document.getElementById(id);
		if (!el) { return; }
		el.addEventListener('click', function (ev) {
			ev.preventDefault();
			if (busy) { return; }
			busy = true;
			handler();
		});
	}
	bind('labelstudio-migrate', function () { post('Migrate', { target: B.target }, reload); });
	bind('labelstudio-recheck', function () {
		var p = document.getElementById('labelstudio-path');
		var path = p ? p.value.trim() : '';
		var check = function () { post('EngineCheck', {}, reload); };
		if (path !== '') { post('SettingsSave', { wkhtmltopdfPath: path }, check); } else { check(); }
	});
}());
</script>
