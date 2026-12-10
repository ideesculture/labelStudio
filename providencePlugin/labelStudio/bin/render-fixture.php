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
 * PDF rendering of a template and of a fixed data set (CONTRAT.md § i.9),
 * through the real wkhtmltopdf call (same options as the jobs).
 *
 *   php bin/render-fixture.php <template.json> <data.json|number> <output.pdf> [wkhtmltopdf]
 *
 * data: array of {id, type, values}; or a number N of generated records
 * (value "<key> N" for each field of the template).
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
	fwrite(STDERR, "usage: php bin/render-fixture.php <template.json> <data.json|N> <output.pdf> [wkhtmltopdf]\n");
	exit(2);
}
$template = json_decode((string)file_get_contents($argv[1]), true);
if (!is_array($template)) {
	fwrite(STDERR, "unreadable template\n");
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
		fwrite(STDERR, "unreadable data\n");
		exit(2);
	}
}
$binary = $argv[4] ?? '/usr/local/bin/wkhtmltopdf';
if (!Engine::isValidCandidate($binary)) {
	fwrite(STDERR, "wkhtmltopdf not found: $binary\n");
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
	printf("pages=%d (grid %d) labels=%d (grid %d) paper=%sx%s mm duration=%d ms engine=%s\n",
		$r['pages'], $grid['pages'], $r['labels'], $grid['labels'], $paper['w'], $paper['h'], $r['durationMs'],
		Document::usesStub() ? 'stub' : 'render.js');
} finally {
	Engine::removeDir($dir);
}
