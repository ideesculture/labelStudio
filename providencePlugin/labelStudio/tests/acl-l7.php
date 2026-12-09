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
 * Essais du garde-fou ACL (lot L7, CONTRAT.md § e.6) : lecture d'autres
 * tables refusée quand le contrôle d'accès par fiche est actif. Lit la base
 * (catalogue, une fiche) et écrit dans le journal ; ne modifie ni modèle ni
 * réglage. Le contrôle d'accès est simulé (Access::$itemCheckingOverride),
 * app.conf n'est pas touché.
 *
 *   sudo -u www-data php app/plugins/labelStudio/tests/acl-l7.php --utilisateur=<administrateur> --table=ca_objects --id=<fiche>
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$opts = getopt('', ['utilisateur:', 'table:', 'id:']);
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "setup.php de Providence introuvable : $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\FieldCatalog;
use LabelStudio\RecordData;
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

$table = (string)($opts['table'] ?? 'ca_objects');
$id = (int)($opts['id'] ?? 0);
$user = new ca_users();
if (!$user->load(['user_name' => (string)($opts['utilisateur'] ?? '')]) || $id < 1) {
	fwrite(STDERR, "--utilisateur=<compte> et --id=<fiche> attendus\n");
	exit(2);
}

// un champ par défaut qui lit une autre table sans filtrage, et un champ filtré
$cross = null;
$filtered = null;
$local = null;
foreach (FieldCatalog::defaults($table, null) as $f) {
	if ($f['kind'] !== 'template') {
		continue;
	}
	$def = FieldCatalog::definitionOf($f);
	$foreign = FieldCatalog::foreignTables($table, (string)$f['template']);
	if (!$foreign) {
		$local ??= [$f['key'], $def];
	} elseif (FieldCatalog::isAclFilteredDefault($table, (string)$f['key'], $def)) {
		$filtered ??= [$f['key'], $def];
	} else {
		$cross ??= [$f['key'], $def];
	}
}
check("catalogue $table : un champ par défaut qui lit une autre table sans filtrage", $cross !== null);
check("catalogue $table : un champ par défaut filtré (fiches liées)", $filtered !== null);
if ($cross === null || $filtered === null) {
	echo "$count essais, $fails échec(s)\n";
	exit(1);
}
[$ck, $cd] = $cross;
[$fk, $fd] = $filtered;
$free = ['label' => 'Essai', 'kind' => 'template', 'template' => $cd['template'] . ' '];

// contrôle par fiche inactif : comportement de labelMaker (et de Q-L2-1)
Access::$itemCheckingOverride = false;
check('ACL inactive : champ par défaut d\'une autre table permis', FieldCatalog::freeTemplateRefusal($table, $cd, $ck) === null);
check('ACL inactive : gabarit libre d\'une autre table refusé (Q-L2-1)', FieldCatalog::freeTemplateRefusal($table, $free, 't_essai') !== null);

// contrôle par fiche actif
Access::$itemCheckingOverride = true;
$msg = FieldCatalog::freeTemplateRefusal($table, $cd, $ck);
check("ACL active : champ par défaut $ck refusé", $msg !== null && str_starts_with($msg, FieldCatalog::ACL_REFUSAL_PREFIX));
check("ACL active : même définition sous une clé t_lm_ refusée", FieldCatalog::freeTemplateRefusal($table, $cd, 't_lm_essai') !== null);
check("ACL active : champ filtré $fk permis", FieldCatalog::freeTemplateRefusal($table, $fd, $fk) === null);
check('ACL active : définition du champ filtré sous une autre clé refusée', FieldCatalog::freeTemplateRefusal($table, $fd, 't_lm_essai') !== null);
check('ACL active : bundle de la table permis', FieldCatalog::freeTemplateRefusal($table, ['label' => 'N', 'kind' => 'bundle', 'bundle' => $table . '.idno'], $table . '.idno') === null);
if ($local !== null) {
	check('ACL active : gabarit de la seule table du modèle permis', FieldCatalog::freeTemplateRefusal($table, $local[1], (string)$local[0]) === null);
}
$keys = array_column(FieldCatalog::forEditor($user, $table, null), 'key');
check("ACL active : $ck absent de la palette de l'éditeur", !in_array($ck, $keys, true));

// refus explicite (authorize) et valeur vide au rendu, avec une entrée de journal
[$ok, $errors] = RecordData::authorize($user, $table, [$ck => $cd, $table . '.idno' => ['label' => 'N', 'kind' => 'bundle', 'bundle' => $table . '.idno']]);
check('ACL active : authorize refuse le champ, avec le message', isset($errors[$ck]) && str_starts_with($errors[$ck], FieldCatalog::ACL_REFUSAL_PREFIX) && !isset($ok[$ck]));
check('ACL active : authorize garde les autres champs', isset($ok[$table . '.idno']));
$before = Schema::db()->query("SELECT COUNT(*) AS n FROM ca_eventlog WHERE source = 'labelstudio' AND message LIKE '[acl.cross_table_refused]%'");
$n0 = ($before && $before->nextRow()) ? (int)$before->get('n') : -1;
$res = RecordData::fetch($user, $table, [$id], [$ck . '_rendu' => $cd]);
$v = $res['records'][0]['values'][$ck . '_rendu'] ?? null;
check('ACL active : valeur vide au rendu (travail créé avant le changement)', $v === '');
$after = Schema::db()->query("SELECT COUNT(*) AS n FROM ca_eventlog WHERE source = 'labelstudio' AND message LIKE '[acl.cross_table_refused]%'");
$n1 = ($after && $after->nextRow()) ? (int)$after->get('n') : -1;
check("ACL active : entrée de journal acl.cross_table_refused ($n0 -> $n1)", $n1 > $n0);

// retour à l'état réel
Access::$itemCheckingOverride = false;
$res = RecordData::fetch($user, $table, [$id], [$ck => $cd]);
check('ACL inactive : le même champ est évalué', isset($res['records'][0]['values'][$ck]));
Access::$itemCheckingOverride = null;

echo "$count essais, $fails échec(s)\n";
exit($fails ? 1 : 0);
