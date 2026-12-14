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
 *
 * Installation screen, rendered inside the classic Providence page (menu,
 * header, footer): plugin tables and PDF engine. The buttons call the
 * plugin API (Migrate, EngineCheck) through host/install.js,
 * whose settings sit in a JSON data element: no inline script or style.
 */

use LabelStudio\Http;
use LabelStudio\I18n;
use LabelStudio\Plugin;

$boot = (array)$this->getVar('boot');
$schema = (array)($boot['schema'] ?? []);
$engine = (array)($boot['engine'] ?? []);
$rights = (array)($boot['rights'] ?? []);
$canConfigure = !empty($rights['configure']);
$schemaState = (string)($schema['state'] ?? '');
$engineState = (string)($engine['state'] ?? '');
$exposure = is_array($boot['exposure'] ?? null) ? $boot['exposure'] : null;
$aclRefused = is_array($boot['aclRefusedFields'] ?? null) ? $boot['aclRefusedFields'] : [];
$sandbox = is_array($engine['sandbox'] ?? null) ? $engine['sandbox'] : null;
$ignored = is_string($engine['ignoredSetting'] ?? null) ? $engine['ignoredSetting'] : '';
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
<?php if ($canConfigure) { ?>
	<p><?= $e(I18n::t('host.versions', ['plugin' => (string)($boot['pluginVersion'] ?? ''), 'schema' => (int)($schema['version'] ?? 0), 'latest' => (int)($schema['latest'] ?? 0)])); ?></p>
<?php } ?>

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
<?php } elseif ($canConfigure) { ?>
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
<?php 	if (!empty($engine['source'])) { ?>
	<p id="labelstudio-engine-source"><?= $e(I18n::t('host.engine_source.' . (string)$engine['source'])); ?></p>
<?php 	} ?>
<?php 	if ($sandbox) { ?>
	<p id="labelstudio-sandbox" data-isolated="<?= $e(var_export($sandbox['networkIsolated'] ?? null, true)); ?>"><?= $e(I18n::t('host.sandbox.' . (($sandbox['networkIsolated'] ?? null) === true ? 'isolated' : (($sandbox['networkIsolated'] ?? null) === false ? 'open' : 'unknown')), ['program' => (string)($sandbox['program'] ?? '')])); ?></p>
<?php 	} ?>
<?php 	if ($ignored !== '') { ?>
	<p id="labelstudio-ignored-setting"><strong><?= $e(I18n::t('host.ignored_setting', ['path' => $ignored])); ?></strong><br/><code>wkhtmltopdf_path = <?= $e($ignored); ?></code></p>
<?php 	} ?>
<?php 	if ($engineState !== 'ok') { ?>
	<p><?= $e(I18n::t('host.engine_message')); ?></p>
<?php 	} ?>

	<h2><?= $e(I18n::t('host.exposure')); ?></h2>
<?php 	$exposureState = (string)($exposure['state'] ?? 'unverified'); ?>
	<p id="labelstudio-exposure" data-state="<?= $e($exposureState); ?>">
		<strong><?= $e(I18n::t('host.exposure_state.' . (in_array($exposureState, ['protected', 'exposed', 'unverified'], true) ? $exposureState : 'unverified'))); ?></strong>
<?php 	if (!empty($exposure['reason'])) { ?>
		<br/><?= $e($exposure['reason']); ?>
<?php 	} ?>
	</p>
<?php 	if ($exposure && !empty($exposure['items'])) { ?>
	<ul>
<?php 		foreach ((array)$exposure['items'] as $item) { ?>
		<li><code><?= $e($item['path'] ?? '—'); ?></code> : <?= $e(I18n::t('host.exposure_state.' . (in_array($item['state'] ?? '', ['protected', 'exposed', 'unverified', 'reachable'], true) ? $item['state'] : 'unverified'))); ?><?= isset($item['status']) ? ' (HTTP ' . (int)$item['status'] . ')' : ''; ?></li>
<?php 		} ?>
	</ul>
<?php 	} ?>
<?php 	if ($exposureState === 'exposed') { ?>
	<p id="labelstudio-exposure-fix"><?= $e(I18n::t('host.exposure_fix')); ?></p>
<?php 	} ?>
<?php 	$outside = array_filter((array)($exposure['paths'] ?? []), 'is_string'); ?>
	<p id="labelstudio-exposure-scope"><?= $e(I18n::t('host.exposure_scope')); ?></p>
<?php 	if ($outside) { ?>
	<pre id="labelstudio-exposure-curl"><?php foreach ($outside as $p) { echo $e("curl -s -o /dev/null -w '%{http_code}\n' --max-redirs 0 " . Http::siteOrigin() . $p) . "\n"; } ?></pre>
<?php 	} ?>
	<p><?= $button('labelstudio-recheck', I18n::t('host.recheck_button')); ?></p>
<?php 	if ($aclRefused) { ?>

	<h2><?= $e(I18n::t('host.acl_fields')); ?></h2>
	<p id="labelstudio-acl-fields"><?= $e(I18n::t('host.acl_fields_intro')); ?></p>
	<ul>
<?php 		foreach ($aclRefused as $f) { ?>
		<li><code><?= $e(($f['table'] ?? '') . ' · ' . ($f['key'] ?? '')); ?></code> <?= $e($f['label'] ?? ''); ?> : <?= $e($f['reason'] ?? ''); ?></li>
<?php 		} ?>
	</ul>
<?php 	} ?>
<?php } ?>

	<p id="labelstudio-result" hidden></p>
</div>
<div class="editorBottomPadding"><!-- empty --></div>

<?= Http::jsonScript('labelstudio-install-conf', $js); ?>
<script src="<?= $e(Plugin::hostAsset('install.js')); ?>"></script>
