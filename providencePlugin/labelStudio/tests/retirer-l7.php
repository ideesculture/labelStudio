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
 * Tests of the removal of the templates imported from labelMaker (--retirer, --format).
 * Creates three test templates (labelmaker origin, layouts "__essai_lm_…"),
 * removes them one by one and checks that the other imported templates stay in
 * place. No other template is modified: the refused options are
 * tried with --simuler, and the real deletions by the command only
 * start if the dry run listed the test template only.
 *
 *   sudo -u www-data php app/plugins/labelStudio/tests/retirer-l7.php --utilisateur=<account>
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$opts = getopt('', ['utilisateur:']);
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "Providence setup.php not found: $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\LabelMakerImport;
use LabelStudio\Schema;

$fails = 0;
$count = 0;
function check(string $name, bool $ok): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'FAIL ') . ' ' . $name . "\n";
}

$user = new ca_users();
if (!$user->load(['user_name' => (string)($opts['utilisateur'] ?? '')])) {
	fwrite(STDERR, "--utilisateur=<account> expected\n");
	exit(2);
}
$uid = (int)$user->getPrimaryKey();
$db = Schema::db();
$names = ['a' => '__essai_lm_a', 'b' => '__essai_lm_b', 'c' => '__essai_lm_c'];

$countOthers = static function () use ($db, $names): int {
	$keys = array_map([LabelMakerImport::class, 'originKey'], array_values($names));
	$res = $db->query('SELECT COUNT(*) AS n FROM labelstudio_templates WHERE origin_kind = ? AND origin_key NOT IN (?, ?, ?)', array_merge([LabelMakerImport::ORIGIN], $keys));
	return ($res && $res->nextRow()) ? (int)$res->get('n') : -1;
};
$exists = static function (string $name) use ($db): bool {
	$res = $db->query('SELECT COUNT(*) AS n FROM labelstudio_templates WHERE origin_kind = ? AND origin_key = ?', [LabelMakerImport::ORIGIN, LabelMakerImport::originKey($name)]);
	return ($res && $res->nextRow()) && (int)$res->get('n') === 1;
};
$cleanup = static function () use ($db, $names): void {
	foreach ($names as $n) {
		$db->query('DELETE FROM labelstudio_templates WHERE origin_kind = ? AND origin_key = ?', [LabelMakerImport::ORIGIN, LabelMakerImport::originKey($n)]);
	}
};

$cleanup();
$now = time();
foreach ($names as $k => $n) {
	$db->query(
		'INSERT INTO labelstudio_templates (table_num, name, scope, user_id, json, revision, origin_kind, origin_key, created_on, created_by, updated_on, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
		[(int)\Datamodel::getTableNum('ca_objects'), 'Essai retrait ' . $k, 'user', $uid, '{}', $k === 'c' ? 2 : 1, LabelMakerImport::ORIGIN, LabelMakerImport::originKey($n), $now, $uid, $now, $uid]
	);
}
$others = $countOthers();
check("3 test templates created ($others other imported templates)", $exists($names['a']) && $exists($names['b']) && $exists($names['c']));

$r = LabelMakerImport::remove(false, true, $names['a']);
check('--retirer --format --simuler: a single template listed', count($r['removed']) === 1 && $r['removed'][0]['name'] === 'Essai retrait a' && !$r['kept']);
check('--simuler: nothing deleted', $exists($names['a']));
if ($fails) {
	$cleanup();
	echo "stopped before the real deletions: the dry run goes beyond the layout\n$count tests, $fails failure(s)\n";
	exit(1);
}

$r = LabelMakerImport::remove(false, false, $names['a']);
check('--retirer --format: only the template of the layout deleted', count($r['removed']) === 1 && !$exists($names['a']) && $exists($names['b']) && $exists($names['c']));
check('--retirer --format: other imported templates untouched', $countOthers() === $others);

$r = LabelMakerImport::remove(false, false, $names['c']);
check('--retirer --format: edited template (revision 2) kept', !$r['removed'] && count($r['kept']) === 1 && $exists($names['c']));
$r = LabelMakerImport::remove(true, false, $names['c']);
check('--retirer-tout --format: edited template deleted, alone', count($r['removed']) === 1 && !$exists($names['c']) && $exists($names['b']));

$r = LabelMakerImport::remove(false, false, '__essai_lm_absent');
check('--retirer --format unknown: nothing', !$r['removed'] && !$r['kept'] && $exists($names['b']));
check('other imported templates still untouched', $countOthers() === $others);

// the command itself (the bug that was fixed was in the option parsing)
$cmd = static function (string $args): array {
	$out = [];
	exec(escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg(dirname(__DIR__) . '/bin/convert-labelmaker.php') . ' ' . $args . ' 2>&1', $out, $code);
	return [$code, implode("\n", $out)];
};
[$code, $out] = $cmd('--retirer --simuler --format=' . escapeshellarg($names['b']));
check('command --retirer --simuler --format: one line, this layout only', $code === 0 && str_contains($out, '1 template(s) to be removed') && substr_count($out, "to be removed\t") === 1);
if ($fails) {
	// never run the real deletion if the dry run goes beyond the layout
	$cleanup();
	echo "stopped before the real deletions by the command\n$count tests, $fails failure(s)\n";
	exit(1);
}
[$code, $out] = $cmd('--retirer --format=' . escapeshellarg($names['b']));
check('command --retirer --format: this layout only deleted', $code === 0 && !$exists($names['b']) && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --format=' . escapeshellarg('__essai_lm_absent'));
check('command --retirer --format unknown: code 1, nothing deleted', $code === 1 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --formats=x');
check('command: misspelt option refused (code 2)', $code === 2 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --format=');
check('command: empty --format refused (code 2)', $code === 2 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --format');
check('command: --format without a value refused (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer --simuler --format=' . escapeshellarg($names['a']) . ' --format=' . escapeshellarg($names['b']));
check('command: repeated --format refused (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer=1 --simuler');
check('command: --retirer=… refused (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer --simuler retirer');
check('command: argument without dashes refused (code 2)', $code === 2);

$cleanup();
echo "$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
