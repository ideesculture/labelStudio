<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */

/*
 * Renders a template and fixed data to PDF, with the same engine options as the jobs. From the plugin directory:
 *   php bin/render-fixture.php tests/fixtures/modele-essai.json tests/fixtures/records.json /tmp/essai.pdf [program]
 * A program named chromium or google-chrome selects the Chromium engine.
 * The data is a list of {id, type, values}.
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Plugin;
use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\Renderer;
use LabelStudio\Print\SheetGrid;

if ($argc < 4) {
	fwrite(STDERR, "usage: php bin/render-fixture.php <template.json> <records.json> <output.pdf> [program]\n");
	exit(2);
}
$template = json_decode((string)file_get_contents($argv[1]), true);
$records = json_decode((string)file_get_contents($argv[2]), true);
if (!is_array($template) || !is_array($records)) {
	fwrite(STDERR, "unreadable template or records\n");
	exit(2);
}
$binary = $argv[4] ?? Engine::DEFAULT_PATH;
if (!str_contains(basename($binary), 'wkhtmltopdf')) {
	Plugin::$confOverride = ['pdf_engine' => 'chromium'];
}
if (($why = Engine::refusal($binary)) !== null) {
	fwrite(STDERR, "$binary refused: $why\n");
	exit(2);
}
$sheet = $template['sheet'];
$grid = SheetGrid::count($sheet, $template['label'], count($records));
$paper = SheetGrid::paperSize($sheet);
$dir = sys_get_temp_dir() . '/labelstudio-fixture-' . bin2hex(random_bytes(6));
mkdir($dir, 0700, true);
try {
	$doc = Document::printDocument($template, $sheet, $records, date('d/m/Y'), 1000);
	file_put_contents($dir . '/document.html', Document::html($doc, (string)($template['name'] ?? 'labelstudio')));
	$r = Renderer::render($binary, $dir, $paper['w'], $paper['h'], (string)($template['name'] ?? ''), 300);
	if (!$r['ok']) {
		fwrite(STDERR, ($r['errorCode'] ?? 'ENGINE_FAILED') . ' ' . ($r['message'] ?? '') . "\n" . $r['stderrTail'] . "\n");
		exit(1);
	}
	if (!copy($r['pdf'], $argv[3])) {
		exit(1);
	}
	printf("pages=%d (grid %d) labels=%d (grid %d) paper=%sx%s mm duration=%d ms\n",
		$r['pages'], $grid['pages'], $r['labels'], $grid['labels'], $paper['w'], $paper['h'], $r['durationMs']);
} finally {
	Engine::removeDir($dir);
}
