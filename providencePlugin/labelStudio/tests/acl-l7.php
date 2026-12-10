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
 * Tests of the ACL safeguard (lot L7, CONTRAT.md § e.6): reading of other
 * tables refused when item-level access control is enabled. Reads the database
 * (catalogue, one record) and writes to the event log; changes neither template nor
 * setting. Access control is simulated (Access::$itemCheckingOverride),
 * app.conf is not touched.
 *
 *   sudo -u www-data php app/plugins/labelStudio/tests/acl-l7.php --utilisateur=<administrator> --table=ca_objects --id=<record>
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$opts = getopt('', ['utilisateur:', 'table:', 'id:']);
$setup = getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "Providence setup.php not found: $setup\n");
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
	echo ($ok ? 'ok   ' : 'FAIL ') . ' ' . $name . "\n";
}

$table = (string)($opts['table'] ?? 'ca_objects');
$id = (int)($opts['id'] ?? 0);
$user = new ca_users();
if (!$user->load(['user_name' => (string)($opts['utilisateur'] ?? '')]) || $id < 1) {
	fwrite(STDERR, "--utilisateur=<account> and --id=<record> expected\n");
	exit(2);
}

// a default field that reads another table without filtering, and a filtered field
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
check("catalogue $table: a default field that reads another table without filtering", $cross !== null);
check("catalogue $table: a filtered default field (related records)", $filtered !== null);
if ($cross === null || $filtered === null) {
	echo "$count tests, $fails failure(s)\n";
	exit(1);
}
[$ck, $cd] = $cross;
[$fk, $fd] = $filtered;
$free = ['label' => 'Test', 'kind' => 'template', 'template' => $cd['template'] . ' '];

// item-level checking off: behaviour of labelMaker (and of Q-L2-1)
Access::$itemCheckingOverride = false;
check('ACL off: default field of another table allowed', FieldCatalog::freeTemplateRefusal($table, $cd, $ck) === null);
check('ACL off: custom display template of another table refused (Q-L2-1)', FieldCatalog::freeTemplateRefusal($table, $free, 't_essai') !== null);

// item-level checking on
Access::$itemCheckingOverride = true;
$msg = FieldCatalog::freeTemplateRefusal($table, $cd, $ck);
check("ACL on: default field $ck refused", $msg !== null && str_starts_with($msg, FieldCatalog::aclRefusalPrefix()));
check("ACL on: same definition under a t_lm_ key refused", FieldCatalog::freeTemplateRefusal($table, $cd, 't_lm_essai') !== null);
check("ACL on: filtered field $fk allowed", FieldCatalog::freeTemplateRefusal($table, $fd, $fk) === null);
check('ACL on: definition of the filtered field under another key refused', FieldCatalog::freeTemplateRefusal($table, $fd, 't_lm_essai') !== null);
check('ACL on: bundle of the table allowed', FieldCatalog::freeTemplateRefusal($table, ['label' => 'N', 'kind' => 'bundle', 'bundle' => $table . '.idno'], $table . '.idno') === null);
if ($local !== null) {
	check('ACL on: display template reading only the table of the template allowed', FieldCatalog::freeTemplateRefusal($table, $local[1], (string)$local[0]) === null);
}
$keys = array_column(FieldCatalog::forEditor($user, $table, null), 'key');
check("ACL on: $ck absent from the palette of the editor", !in_array($ck, $keys, true));

// explicit refusal (authorize) and empty value at render time, with a log entry
[$ok, $errors] = RecordData::authorize($user, $table, [$ck => $cd, $table . '.idno' => ['label' => 'N', 'kind' => 'bundle', 'bundle' => $table . '.idno']]);
check('ACL on: authorize refuses the field, with the message', isset($errors[$ck]) && str_starts_with($errors[$ck], FieldCatalog::aclRefusalPrefix()) && !isset($ok[$ck]));
check('ACL on: authorize keeps the other fields', isset($ok[$table . '.idno']));
$before = Schema::db()->query("SELECT COUNT(*) AS n FROM ca_eventlog WHERE source = 'labelstudio' AND message LIKE '[acl.cross_table_refused]%'");
$n0 = ($before && $before->nextRow()) ? (int)$before->get('n') : -1;
$res = RecordData::fetch($user, $table, [$id], [$ck . '_rendu' => $cd]);
$v = $res['records'][0]['values'][$ck . '_rendu'] ?? null;
check('ACL on: empty value at render time (job created before the change)', $v === '');
$after = Schema::db()->query("SELECT COUNT(*) AS n FROM ca_eventlog WHERE source = 'labelstudio' AND message LIKE '[acl.cross_table_refused]%'");
$n1 = ($after && $after->nextRow()) ? (int)$after->get('n') : -1;
check("ACL on: acl.cross_table_refused log entry ($n0 -> $n1)", $n1 > $n0);

// back to the real state
Access::$itemCheckingOverride = false;
$res = RecordData::fetch($user, $table, [$id], [$ck => $cd]);
check('ACL off: the same field is evaluated', isset($res['records'][0]['values'][$ck]));
Access::$itemCheckingOverride = null;

echo "$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
