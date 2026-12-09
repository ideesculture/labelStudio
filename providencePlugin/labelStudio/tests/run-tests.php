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
/*
 * Essais unitaires du lot L1, en ligne de commande, sans Providence :
 *   php tests/run-tests.php [chemin de wkhtmltopdf]
 * Grille (grid-cases.json), découpage des migrations, journal, réglages,
 * chemins de retour, candidats wkhtmltopdf, options d'appel, rendu réel
 * avec le moteur de rendu (render.js ou bouchon).
 */
declare(strict_types=1);

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\EventLog;
use LabelStudio\Http;
use LabelStudio\Plugin;
use LabelStudio\Schema;
use LabelStudio\Settings;
use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

$fails = 0;
$count = 0;
function check(string $name, bool $ok): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'ÉCHEC ') . $name . "\n";
}

// grille
$cases = json_decode((string)file_get_contents(__DIR__ . '/fixtures/grid-cases.json'), true);
foreach ($cases['cases'] as $c) {
	$l = SheetGrid::layout($c['sheet'], $c['label']);
	$n = SheetGrid::count($c['sheet'], $c['label'], $c['records']);
	$e = $c['expect'];
	check('grille : ' . $c['name'], $l['cols'] === $e['cols'] && $l['rows'] === $e['rows'] && $n['perPage'] === $e['perPage'] && $n['pages'] === $e['pages'] && $n['labels'] === $e['labels']);
}

// migrations
$sql = (string)file_get_contents(Plugin::path('migrations/001_initial.sql'));
$stmts = Schema::splitSql($sql);
check('001_initial.sql : 6 instructions CREATE TABLE', count($stmts) === 6 && count(array_filter($stmts, fn ($s) => str_starts_with($s, 'CREATE TABLE IF NOT EXISTS'))) === 6);
check('aucune clé étrangère', stripos($sql, 'FOREIGN KEY') === false);
check('migrations numérotées depuis 001', array_column(Schema::migrations(), 'version') === range(1, Schema::latest()));

// journal
$msg = EventLog::format('print.server', 'essai <b>&', ['x' => str_repeat('é', 3000), 'a' => '<script>']);
check('journal : 2 000 caractères au plus', mb_strlen($msg) <= 2000);
check('journal : JSON final extractible et valide', (bool)preg_match('/\{.*\}$/', $msg, $m) && is_array(json_decode($m[0], true)));
check('journal : < > & encodés dans le JSON', !str_contains($m[0], '<') && !str_contains($m[0], '>'));
check('journal : préfixe [événement]', str_starts_with($msg, '[print.server] '));

// réglages
check('réglages : défaut valides', !array_filter(array_map(fn ($k) => Settings::validate($k, Settings::defaults()[$k]), array_keys(Settings::defaults()))));
check('réglages : chemin relatif refusé', (bool)Settings::validate('wkhtmltopdfPath', 'bin/wkhtmltopdf'));
check('réglages : borne pdfTimeoutSeconds', (bool)Settings::validate('pdfTimeoutSeconds', 5000));
check('réglages : clé inconnue refusée', (bool)Settings::validate('inconnu', 1));

// chemins de retour
check('retour : chemin local accepté', Http::safeReturnPath('/index.php/find/SearchObjects/Index') !== null);
check('retour : //hôte refusé', Http::safeReturnPath('//evil.example/x') === null);
check('retour : https:// refusé', Http::safeReturnPath('https://evil.example/') === null);

// candidats wkhtmltopdf
check('candidat : /bin/sh refusé', !Engine::isValidCandidate('/bin/sh'));
check('candidat : chemin relatif refusé', !Engine::isValidCandidate('wkhtmltopdf'));
check('candidat : absent refusé', !Engine::isValidCandidate('/opt/absent/wkhtmltopdf'));

// options d'appel
$args = Wkhtmltopdf::arguments('/usr/local/bin/wkhtmltopdf', 70, 37, 'Titre', '/tmp/x');
$flat = implode(' ', $args);
check('options : jamais --enable-local-file-access, --page-size, --orientation', !preg_match('/--enable-local-file-access|--page-size|--orientation/', $flat));
check('options : --disable-local-file-access, relais fermé, dpi 300', str_contains($flat, '--disable-local-file-access') && str_contains($flat, '--proxy http://127.0.0.1:1') && str_contains($flat, '--dpi 300'));
check('options : dimensions en mm', str_contains($flat, '--page-width 70mm --page-height 37mm'));

// document
$doc = Document::selftestDocument();
$doc['records'][0]['values']['ca_objects.idno'] = '</script><script>alert(1)</script>';
$html = Document::html($doc, 'x');
check('document : une valeur ne ferme pas <script>', substr_count(strtolower($html), '</script>') === 3);

// rendu réel
$bin = $argv[1] ?? '/usr/local/bin/wkhtmltopdf';
if (Engine::isValidCandidate($bin)) {
	$v = Wkhtmltopdf::version($bin);
	check('wkhtmltopdf : version lue ' . $v['version'] . ($v['patchedQt'] ? ' (Qt patché)' : ''), $v['version'] !== null);
	$dir = sys_get_temp_dir() . '/labelstudio-tests-' . bin2hex(random_bytes(4));
	mkdir($dir, 0700);
	file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'essai'));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'essai', 10);
	check('rendu : essai 30 × 20 mm, 1 page, 1 étiquette (' . $r['durationMs'] . ' ms)', $r['ok'] && $r['pages'] === 1 && $r['labels'] === 1);
	// pages de 210 mm de haut (A4 paysage, A5 portrait) : une page par planche (lot L7)
	foreach ([['A4', 'landscape', 297, 210], ['A5', 'portrait', 148, 210]] as [$paper, $orient, $pw, $ph]) {
		$doc = Document::selftestDocument();
		$doc['template']['sheet'] = array_merge($doc['template']['sheet'], ['paper' => $paper, 'orientation' => $orient, 'cols' => 1, 'rows' => 1]);
		$doc['template']['label'] = array_merge($doc['template']['label'], ['width' => $pw, 'height' => $ph]);
		$doc['sheet'] = $doc['template']['sheet'];
		$doc['records'][] = $doc['records'][0];
		$doc['limits']['maxPages'] = 10;
		file_put_contents($dir . '/document.html', Document::html($doc, 'x'));
		$r = Wkhtmltopdf::render($bin, $dir, $pw, $ph, 'x', 20);
		check("rendu : $paper $orient pleine page, 2 fiches, 2 pages (" . ($r['errorCode'] ?? $r['pages']) . ')', $r['ok'] && $r['pages'] === 2);
	}
	$bad = Document::selftestDocument();
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="http://example.org/x.jpg">', Document::html($bad, 'x')));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('sécurité : image http:// refusée (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok'] && $r['errorCode'] === 'ENGINE_RESOURCE_BLOCKED');
	file_put_contents($dir . '/document.html', str_replace('<body class="ls-pdf">', '<body class="ls-pdf"><img src="file:///etc/hostname">', Document::html($bad, 'x')));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('sécurité : file:///etc/hostname refusé (' . ($r['errorCode'] ?? 'ok') . ')', !$r['ok']);
	// délai
	file_put_contents($dir . '/document.html', '<html><body><script>var a=1;</script></body></html>');
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 2);
	check('délai : sans window.status, ENGINE_TIMEOUT (' . $r['durationMs'] . ' ms)', $r['errorCode'] === 'ENGINE_TIMEOUT');
	// erreur du moteur de rendu
	$big = Document::selftestDocument();
	$big['limits']['maxPages'] = 1;
	$big['records'][] = $big['records'][0];
	file_put_contents($dir . '/document.html', Document::html($big, 'x'));
	$r = Wkhtmltopdf::render($bin, $dir, 30, 20, 'x', 10);
	check('rendu : LSERR TOO_MANY_PAGES -> ENGINE_RENDER_ERROR', $r['errorCode'] === 'ENGINE_RENDER_ERROR' && $r['renderCode'] === 'TOO_MANY_PAGES');
	Engine::removeDir($dir);
} else {
	echo "(wkhtmltopdf absent : essais de rendu sautés)\n";
}

echo "\n$count essais, $fails échec(s)\n";
exit($fails ? 1 : 0);
