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
 * Essais du retrait des modèles repris de labelMaker (--retirer, --format).
 * Crée trois modèles d'essai (origine labelmaker, formats « __essai_lm_… »),
 * les retire un par un et vérifie que les autres modèles repris restent en
 * place. Aucun autre modèle n'est modifié : les options refusées sont
 * essayées avec --simuler, et les suppressions réelles par la commande ne
 * partent que si la simulation n'a listé que le modèle d'essai.
 *
 *   sudo -u www-data php app/plugins/labelStudio/tests/retirer-l7.php --utilisateur=<compte>
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$opts = getopt('', ['utilisateur:']);
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "setup.php de Providence introuvable : $setup\n");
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
	echo ($ok ? 'ok   ' : 'ÉCHEC') . ' ' . $name . "\n";
}

$user = new ca_users();
if (!$user->load(['user_name' => (string)($opts['utilisateur'] ?? '')])) {
	fwrite(STDERR, "--utilisateur=<compte> attendu\n");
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
check("3 modèles d'essai créés ($others autres modèles repris)", $exists($names['a']) && $exists($names['b']) && $exists($names['c']));

$r = LabelMakerImport::remove(false, true, $names['a']);
check('--retirer --format --simuler : un seul modèle listé', count($r['removed']) === 1 && $r['removed'][0]['name'] === 'Essai retrait a' && !$r['kept']);
check('--simuler : rien supprimé', $exists($names['a']));
if ($fails) {
	$cleanup();
	echo "arrêt avant les suppressions réelles : la simulation déborde du format\n$count essais, $fails échec(s)\n";
	exit(1);
}

$r = LabelMakerImport::remove(false, false, $names['a']);
check('--retirer --format : seul le modèle du format supprimé', count($r['removed']) === 1 && !$exists($names['a']) && $exists($names['b']) && $exists($names['c']));
check('--retirer --format : autres modèles repris intacts', $countOthers() === $others);

$r = LabelMakerImport::remove(false, false, $names['c']);
check('--retirer --format : modèle retouché (révision 2) gardé', !$r['removed'] && count($r['kept']) === 1 && $exists($names['c']));
$r = LabelMakerImport::remove(true, false, $names['c']);
check('--retirer-tout --format : modèle retouché supprimé, seul', count($r['removed']) === 1 && !$exists($names['c']) && $exists($names['b']));

$r = LabelMakerImport::remove(false, false, '__essai_lm_absent');
check('--retirer --format inconnu : rien', !$r['removed'] && !$r['kept'] && $exists($names['b']));
check('autres modèles repris toujours intacts', $countOthers() === $others);

// la commande elle-même (le défaut corrigé était dans l'analyse des options)
$cmd = static function (string $args): array {
	$out = [];
	exec(escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg(dirname(__DIR__) . '/bin/convert-labelmaker.php') . ' ' . $args . ' 2>&1', $out, $code);
	return [$code, implode("\n", $out)];
};
[$code, $out] = $cmd('--retirer --simuler --format=' . escapeshellarg($names['b']));
check('commande --retirer --simuler --format : une ligne, ce format seul', $code === 0 && str_contains($out, '1 modèle(s) à supprimer') && substr_count($out, "à supprimer\t") === 1);
if ($fails) {
	// ne jamais lancer la vraie suppression si la simulation déborde du format
	$cleanup();
	echo "arrêt avant les suppressions réelles par la commande\n$count essais, $fails échec(s)\n";
	exit(1);
}
[$code, $out] = $cmd('--retirer --format=' . escapeshellarg($names['b']));
check('commande --retirer --format : ce format seul supprimé', $code === 0 && !$exists($names['b']) && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --format=' . escapeshellarg('__essai_lm_absent'));
check('commande --retirer --format inconnu : code 1, rien supprimé', $code === 1 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --formats=x');
check('commande : option mal écrite refusée (code 2)', $code === 2 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --format=');
check('commande : --format vide refusé (code 2)', $code === 2 && $countOthers() === $others);
[$code, $out] = $cmd('--retirer --simuler --format');
check('commande : --format sans valeur refusé (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer --simuler --format=' . escapeshellarg($names['a']) . ' --format=' . escapeshellarg($names['b']));
check('commande : --format répété refusé (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer=1 --simuler');
check('commande : --retirer=… refusé (code 2)', $code === 2);
[$code, $out] = $cmd('--retirer --simuler retirer');
check('commande : argument sans tirets refusé (code 2)', $code === 2);

$cleanup();
echo "$count essais, $fails échec(s)\n";
exit($fails ? 1 : 0);
