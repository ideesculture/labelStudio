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
/*
 * Reprise des formats labelMaker en modèles partagés (lot L7, CONTRAT.md § j).
 * Lancer sous l'utilisateur du serveur web, depuis la racine de Providence :
 *
 *   php app/plugins/labelStudio/bin/convert-labelmaker.php --utilisateur=<compte> [options]
 *
 *   --utilisateur=<compte>  compte CollectiveAccess propriétaire des modèles (droit
 *                           « gérer les modèles partagés », en pratique un administrateur)
 *   --source=<répertoire>   formats labelMaker (défaut : app/plugins/labelMaker/layouts)
 *   --rapport=<fichier.csv> rapport par format (défaut : rapport-labelmaker-<date>.csv
 *                           dans le répertoire temporaire de labelstudio)
 *   --format=<nom>          un seul format (nom du fichier)
 *   --simuler               conversion et contrôles sans rien écrire
 *   --retirer               supprime les modèles repris restés en révision 1
 *                           (avec --format : seulement celui de ce format)
 *   --retirer-tout          supprime aussi les modèles repris retouchés depuis
 *
 * Relancé, l'import ne crée aucun doublon : un modèle repris porte l'origine
 * (labelmaker, nom du fichier). La liste des modèles créés est dans le rapport
 * (colonne template_id) et en base (origin_kind = 'labelmaker', origin_key = nom
 * du fichier suivi d'une empreinte).
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
// Analyse des options sans getopt() : getopt ignore sans rien dire une option
// mal écrite ou une valeur vide (--format=), et --retirer porterait alors sur
// tous les formats. Toute option douteuse arrête la commande.
$opts = [];
$withValue = ['utilisateur', 'source', 'rapport', 'format'];
$flags = ['simuler', 'retirer', 'retirer-tout', 'aide'];
$args = array_slice($argv, 1);
for ($i = 0; $i < count($args); $i++) {
	$arg = $args[$i];
	if (!preg_match('/^--([a-z-]+)(?:=(.*))?$/s', $arg, $am)) {
		fwrite(STDERR, "argument inattendu : $arg (--aide)\n");
		exit(2);
	}
	$name = $am[1];
	if (in_array($name, $flags, true) && !isset($am[2])) {
		$opts[$name] = true;
		continue;
	}
	if (!in_array($name, $withValue, true)) {
		fwrite(STDERR, "option inconnue ou mal écrite : $arg (--aide)\n");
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
		fwrite(STDERR, "--$name=<valeur> attendu, une seule fois et non vide\n");
		exit(2);
	}
	$opts[$name] = $value;
}
if (isset($opts['aide'])) {
	$doc = preg_match('~/\*\n( \* Reprise.*?)\*/~s', (string)file_get_contents(__FILE__), $m) ? $m[1] : '';
	fwrite(STDOUT, preg_replace('/^ \* ?/m', '', $doc));
	exit(0);
}
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "setup.php de Providence introuvable : $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\LabelMakerImport;
use LabelStudio\Plugin;
use LabelStudio\Schema;

if (!Plugin::isEnabled() || Schema::state()['state'] !== 'ok') {
	fwrite(STDERR, "greffon désactivé, ou tables absentes ou à mettre à jour\n");
	exit(1);
}
$dry = isset($opts['simuler']);

$format = isset($opts['format']) ? (string)$opts['format'] : null;

if (isset($opts['retirer']) || isset($opts['retirer-tout'])) {
	$r = LabelMakerImport::remove(isset($opts['retirer-tout']), $dry, $format);
	if ($format !== null && !$r['removed'] && !$r['kept']) {
		fwrite(STDERR, "aucun modèle repris du format « $format »\n");
		exit(1);
	}
	foreach ($r['removed'] as $x) {
		echo ($dry ? 'à supprimer' : 'supprimé') . "\t{$x['id']}\t{$x['name']}\n";
	}
	foreach ($r['kept'] as $x) {
		echo "gardé (retouché, révision {$x['revision']})\t{$x['id']}\t{$x['name']}\n";
	}
	printf("%d modèle(s) %s, %d gardé(s)\n", count($r['removed']), $dry ? 'à supprimer' : 'supprimé(s)', count($r['kept']));
	exit(0);
}

$userName = (string)($opts['utilisateur'] ?? '');
$user = new ca_users();
if ($userName === '' || !$user->load(['user_name' => $userName]) || (int)$user->get('userclass') === 255) {
	fwrite(STDERR, "--utilisateur=<compte> attendu (compte existant)\n");
	exit(2);
}
$GLOBALS['AUTH_CURRENT_USER_ID'] = (int)$user->getPrimaryKey();
$source = (string)($opts['source'] ?? LabelMakerImport::defaultSource() ?? '');
if ($source === '' || !is_dir($source)) {
	fwrite(STDERR, "répertoire des formats labelMaker introuvable (--source)\n");
	exit(2);
}
$files = LabelMakerImport::files($source);
if ($format !== null) {
	$files = array_values(array_filter($files, static fn (string $f): bool => basename($f) === $format));
	if (!$files) {
		fwrite(STDERR, "format « $format » introuvable dans $source\n");
		exit(1);
	}
}
$report = (string)($opts['rapport'] ?? (caGetTempDirPath() . '/labelstudio/rapport-labelmaker-' . date('Ymd-His') . '.csv'));
@mkdir(dirname($report), 0770, true);
$fh = fopen($report, 'w');
if (!$fh) {
	fwrite(STDERR, "rapport impossible à écrire : $report\n");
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
		$conv = ['status' => 'non converti', 'template' => null, 'warnings' => [], 'losses' => [], 'reason' => 'erreur : ' . $e->getMessage(), 'region' => null, 'sha1' => '', 'name' => basename($file)];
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
		implode(' | ', array_map(static fn (array $r): string => $r['key'] . ' → ' . implode(', ', $r['tables']) . ($r['refused'] ? ' (refusé au rendu)' : ($r['catalog'] ? ' (catalogue par défaut, fiches liées non filtrées par ACL)' : '')), $reads)),
		$conv['sha1'],
	], ';', '"', '');
	printf("%-16s %-34s %s%s\n", $conv['status'], $action, $key, $id ? " (#$id)" : '');
}
fclose($fh);
printf("\n%d formats : %d convertis, %d partiellement, %d non convertis ; %d modèles repris lisent une autre table\n", count($files), $count['converti'], $count['partiel'], $count['non converti'], $foreignTemplates);
foreach ($actions as $a => $n) {
	printf("  %s : %d\n", $a, $n);
}
echo "rapport : $report\n";
