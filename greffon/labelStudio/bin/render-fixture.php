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
 *
 * Rendu PDF d'un modèle et d'un jeu de données fixe (CONTRAT.md § i.9),
 * par le vrai appel de wkhtmltopdf (mêmes options que les travaux).
 *
 *   php bin/render-fixture.php <modèle.json> <données.json|nombre> <sortie.pdf> [wkhtmltopdf]
 *
 * données : tableau de {id, type, values} ; ou un nombre N de fiches générées
 * (valeur « <clé> N » pour chaque champ du modèle).
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

if ($argc < 4) {
	fwrite(STDERR, "usage : php bin/render-fixture.php <modèle.json> <données.json|N> <sortie.pdf> [wkhtmltopdf]\n");
	exit(2);
}
$template = json_decode((string)file_get_contents($argv[1]), true);
if (!is_array($template)) {
	fwrite(STDERR, "modèle illisible\n");
	exit(2);
}
if (ctype_digit($argv[2])) {
	$records = [];
	for ($i = 1; $i <= (int)$argv[2]; $i++) {
		$values = [];
		foreach (array_keys($template['fields'] ?? []) as $k) {
			$values[$k] = $k . ' ' . $i;
		}
		$records[] = ['id' => $i, 'type' => null, 'values' => $values];
	}
} else {
	$records = json_decode((string)file_get_contents($argv[2]), true);
	if (!is_array($records)) {
		fwrite(STDERR, "données illisibles\n");
		exit(2);
	}
}
$binary = $argv[4] ?? '/usr/local/bin/wkhtmltopdf';
if (!Engine::isValidCandidate($binary)) {
	fwrite(STDERR, "wkhtmltopdf introuvable : $binary\n");
	exit(2);
}
$sheet = $template['sheet'];
$grid = SheetGrid::count($sheet, $template['label'], count($records));
$paper = SheetGrid::paperSize($sheet);
$dir = sys_get_temp_dir() . '/labelstudio-fixture-' . bin2hex(random_bytes(6));
mkdir($dir, 0700, true);
try {
	$doc = Document::printDocument($template, $sheet, $records, [], date('d/m/Y'), 1000);
	file_put_contents($dir . '/document.html', Document::html($doc, (string)($template['name'] ?? 'labelstudio')));
	$r = Wkhtmltopdf::render($binary, $dir, $paper['w'], $paper['h'], (string)($template['name'] ?? ''), 300);
	if (!$r['ok']) {
		fwrite(STDERR, ($r['errorCode'] ?? 'ENGINE_FAILED') . ' ' . ($r['message'] ?? '') . "\n" . $r['stderrTail'] . "\n");
		exit(1);
	}
	if (!copy($r['pdf'], $argv[3])) {
		exit(1);
	}
	printf("pages=%d (grille %d) etiquettes=%d (grille %d) papier=%sx%s mm duree=%d ms moteur=%s\n",
		$r['pages'], $grid['pages'], $r['labels'], $grid['labels'], $paper['w'], $paper['h'], $r['durationMs'],
		Document::usesStub() ? 'bouchon' : 'render.js');
} finally {
	Engine::removeDir($dir);
}
