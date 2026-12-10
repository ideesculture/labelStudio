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
/*
 * Import of labelMaker layouts as shared templates (lot L7, CONTRAT.md § j).
 * Run as the web server user, from the Providence root:
 *
 *   php app/plugins/labelStudio/bin/convert-labelmaker.php --utilisateur=<account> [options]
 *
 *   --utilisateur=<account> CollectiveAccess account that will own the templates
 *                           ("manage shared templates" right, in practice an administrator)
 *   --source=<directory>    labelMaker layouts (default: app/plugins/labelMaker/layouts)
 *   --rapport=<file.csv>    report, one line per layout (default: rapport-labelmaker-<date>.csv
 *                           in the labelstudio temporary directory)
 *   --format=<name>         a single layout (file name)
 *   --simuler               dry run: conversion and checks, nothing is written
 *   --retirer               removes the imported templates still at revision 1
 *                           (with --format: only the one of that layout)
 *   --retirer-tout          also removes the imported templates edited since
 *   --aide                  shows this help
 *
 * Run again, the import creates no duplicate: an imported template carries its origin
 * (labelmaker, file name). The list of created templates is in the report
 * (template_id column) and in the database (origin_kind = 'labelmaker', origin_key = file
 * name followed by a fingerprint).
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
// Options parsed without getopt(): getopt silently ignores a misspelt
// option or an empty value (--format=), and --retirer would then apply to
// every layout. Any doubtful option stops the command.
$opts = [];
$withValue = ['utilisateur', 'source', 'rapport', 'format'];
$flags = ['simuler', 'retirer', 'retirer-tout', 'aide'];
$args = array_slice($argv, 1);
for ($i = 0; $i < count($args); $i++) {
	$arg = $args[$i];
	if (!preg_match('/^--([a-z-]+)(?:=(.*))?$/s', $arg, $am)) {
		fwrite(STDERR, "unexpected argument: $arg (--aide)\n");
		exit(2);
	}
	$name = $am[1];
	if (in_array($name, $flags, true) && !isset($am[2])) {
		$opts[$name] = true;
		continue;
	}
	if (!in_array($name, $withValue, true)) {
		fwrite(STDERR, "unknown or misspelt option: $arg (--aide)\n");
		exit(2);
	}
	if (isset($am[2])) {
		$value = $am[2];
	} elseif (isset($args[$i + 1]) && !str_starts_with($args[$i + 1], '--')) {
		$value = $args[++$i];
	} else {
		$value = '';
	}
	if (trim($value) === '' || isset($opts[$name])) {
		fwrite(STDERR, "--$name=<value> expected, only once and not empty\n");
		exit(2);
	}
	$opts[$name] = $value;
}
if (isset($opts['aide'])) {
	$doc = preg_match('~/\*\n( \* Import of.*?)\*/~s', (string)file_get_contents(__FILE__), $m) ? $m[1] : '';
	fwrite(STDOUT, preg_replace('/^ \* ?/m', '', $doc));
	exit(0);
}
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "Providence setup.php not found: $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\LabelMakerImport;
use LabelStudio\Plugin;
use LabelStudio\Schema;

if (!Plugin::isEnabled() || Schema::state()['state'] !== 'ok') {
	fwrite(STDERR, "plugin disabled, or tables missing or in need of an update\n");
	exit(1);
}
$dry = isset($opts['simuler']);

$format = isset($opts['format']) ? (string)$opts['format'] : null;

if (isset($opts['retirer']) || isset($opts['retirer-tout'])) {
	$r = LabelMakerImport::remove(isset($opts['retirer-tout']), $dry, $format);
	if ($format !== null && !$r['removed'] && !$r['kept']) {
		fwrite(STDERR, "no template imported from layout \"$format\"\n");
		exit(1);
	}
	foreach ($r['removed'] as $x) {
		echo ($dry ? 'to be removed' : 'removed') . "\t{$x['id']}\t{$x['name']}\n";
	}
	foreach ($r['kept'] as $x) {
		echo "kept (edited, revision {$x['revision']})\t{$x['id']}\t{$x['name']}\n";
	}
	printf("%d template(s) %s, %d kept\n", count($r['removed']), $dry ? 'to be removed' : 'removed', count($r['kept']));
	exit(0);
}

$userName = (string)($opts['utilisateur'] ?? '');
$user = new ca_users();
if ($userName === '' || !$user->load(['user_name' => $userName]) || (int)$user->get('userclass') === 255) {
	fwrite(STDERR, "--utilisateur=<account> expected (existing account)\n");
	exit(2);
}
$GLOBALS['AUTH_CURRENT_USER_ID'] = (int)$user->getPrimaryKey();
$source = (string)($opts['source'] ?? LabelMakerImport::defaultSource() ?? '');
if ($source === '' || !is_dir($source)) {
	fwrite(STDERR, "labelMaker layouts directory not found (--source)\n");
	exit(2);
}
$files = LabelMakerImport::files($source);
if ($format !== null) {
	$files = array_values(array_filter($files, static fn (string $f): bool => basename($f) === $format));
	if (!$files) {
		fwrite(STDERR, "layout \"$format\" not found in $source\n");
		exit(1);
	}
}
$report = (string)($opts['rapport'] ?? (caGetTempDirPath() . '/labelstudio/rapport-labelmaker-' . date('Ymd-His') . '.csv'));
@mkdir(dirname($report), 0770, true);
$fh = fopen($report, 'w');
if (!$fh) {
	fwrite(STDERR, "unable to write the report: $report\n");
	exit(2);
}
fwrite($fh, "\xEF\xBB\xBF");
fputcsv($fh, ['fichier', 'nom', 'statut', 'action', 'template_id', 'table', 'portee', 'groupe', 'elements', 'champs', 'champs_catalogue_defaut', 'pertes', 'remarques', 'motif_non_converti', 'lit_autres_tables', 'champs_autres_tables', 'detail_autres_tables', 'sha1'], ';', '"', '');
$count = ['converti' => 0, 'partiel' => 0, 'non converti' => 0];
$actions = [];
$foreignTemplates = 0;
foreach ($files as $file) {
	$key = LabelMakerImport::originKey(basename($file));
	try {
		$conv = LabelMakerImport::convert($file);
	} catch (\Throwable $e) {
		$conv = ['status' => 'non converti', 'template' => null, 'warnings' => [], 'losses' => [], 'reason' => 'error: ' . $e->getMessage(), 'region' => null, 'sha1' => '', 'name' => basename($file)];
	}
	$action = '';
	$id = null;
	$msg = '';
	$reads = [];
	if ($conv['template'] !== null) {
		[$action, $id, $msg] = LabelMakerImport::import($user, $key, $conv, $dry);
		if ($action === 'refusé') {
			$conv['status'] = 'non converti';
			$conv['reason'] = $msg;
		}
		$reads = LabelMakerImport::foreignReads($conv['template']);
	}
	$count[$conv['status']]++;
	$actions[$action ?: '-'] = ($actions[$action ?: '-'] ?? 0) + 1;
	$tpl = $conv['template'];
	if ($reads && $conv['status'] !== 'non converti') {
		$foreignTemplates++;
	}
	$catalogFields = 0;
	if ($tpl) {
		foreach ($tpl['fields'] as $k => $def) {
			if (LabelStudio\FieldCatalog::isDefaultDefinition((string)$tpl['table'], $def)) {
				$catalogFields++;
			}
		}
	}
	fputcsv($fh, [
		basename($file), $conv['name'], $conv['status'], $action, $id, $tpl['table'] ?? '', $tpl['scope'] ?? '', $tpl['group'] ?? ($conv['region'] ?? ''),
		$tpl ? count($tpl['elements']) : 0, $tpl ? count($tpl['fields']) : 0, $catalogFields,
		implode(' | ', $conv['losses']), implode(' | ', $conv['warnings']) . ($msg !== '' && $action !== 'refusé' ? ' | ' . $msg : ''), (string)($conv['reason'] ?? ''),
		$reads ? 'oui' : 'non', count($reads),
		implode(' | ', array_map(static fn (array $r): string => $r['key'] . ' → ' . implode(', ', $r['tables']) . ($r['refused'] ? ' (refused at render time)' : ($r['catalog'] ? ' (default catalogue, related records not filtered by ACL)' : '')), $reads)),
		$conv['sha1'],
	], ';', '"', '');
	printf("%-16s %-34s %s%s\n", $conv['status'], $action, $key, $id ? " (#$id)" : '');
}
fclose($fh);
printf("\n%d layouts: %d converted, %d partially, %d not converted; %d imported templates read another table\n", count($files), $count['converti'], $count['partiel'], $count['non converti'], $foreignTemplates);
foreach ($actions as $a => $n) {
	printf("  %s : %d\n", $a, $n);
}
echo "report: $report\n";
