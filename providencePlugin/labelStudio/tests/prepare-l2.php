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
 * Preparation of the L2 API tests (tests/api-l2.php) on a
 * STAGING instance (never in production): ls_* roles, groups ls_region_a and
 * ls_region_b, ls* accounts, EXEMPLE records, sets and ACL. Idempotent.
 *
 *   sudo -u www-data LS_RECETTE=1 php tests/prepare-l2.php < password-file
 *
 * The password shared by the staging accounts is read from standard
 * input and is never displayed. LS_SETUP: path of the targeted setup.php.
 */
if (PHP_SAPI !== 'cli') { exit(1); }
if (getenv('LS_RECETTE') !== '1') { fwrite(STDERR, "Staging instance only: LS_RECETTE=1 expected.\n"); exit(2); }
require_once(getenv('LS_SETUP') ?: dirname(__DIR__, 4) . '/setup.php');
require_once(__CA_LIB_DIR__.'/Auth/AuthenticationManager.php');
$db = new Db();
$GLOBALS['AUTH_CURRENT_USER_ID'] = 1; // admin: without it, load() leaves out the ACL-protected records and the script would create duplicates
$pw = trim(stream_get_contents(STDIN)); if (strlen($pw) < 12) { echo "password missing\n"; exit(1); }
function role($code, $name, $actions, $typeAccess) {
  $r = new ca_user_roles();
  if (!$r->load(['code'=>$code])) { $r->set(['code'=>$code,'name'=>$name,'description'=>'EXEMPLE essais labelstudio L2']); $r->insert(); }
  $r->setRoleActions($actions);
  $vars = $r->get('vars'); if (!is_array($vars)) $vars = [];
  $vars['type_access_settings'] = $typeAccess; $r->set('vars', $vars);
  $r->update(); if ($r->numErrors()) { echo "ERR role $code ", join(';',$r->getErrors()),"\n"; }
  return (int)$r->getPrimaryKey();
}
function grp($code, $name) {
  $g = new ca_user_groups();
  if (!$g->load(['code'=>$code])) { $g->set(['code'=>$code,'name'=>$name,'description'=>'EXEMPLE essais labelstudio L2','user_id'=>1,'parent_id'=>1]); $g->insert(); if ($g->numErrors()) echo "ERR grp $code ",join(';',$g->getErrors()),"\n"; }
  return (int)$g->getPrimaryKey();
}
$roles = [
  'ls_imprimeur' => role('ls_imprimeur', 'EXEMPLE LS imprimeur (sans peinture)', ['can_search_ca_objects'], ['ca_objects.26' => 0]),
  'ls_editeur' => role('ls_editeur', 'EXEMPLE LS éditeur', ['can_edit_labelstudio_templates'], []),
  'ls_gestionnaire' => role('ls_gestionnaire', 'EXEMPLE LS gestionnaire des partagés', ['can_edit_labelstudio_templates','can_manage_shared_labelstudio_templates'], []),
  'ls_configurateur' => role('ls_configurateur', 'EXEMPLE LS configurateur', ['can_configure_labelstudio'], []),
];
$gA = grp('ls_region_a', 'EXEMPLE région A'); $gB = grp('ls_region_b', 'EXEMPLE région B');
$users = [
  'lsimprimeur' => ['ls_imprimeur', $gA], 'lsediteur' => ['ls_editeur', $gA],
  'lsgestionnaire' => ['ls_gestionnaire', $gA], 'lsgestionnaireb' => ['ls_gestionnaire', $gB],
  'lsconfigurateur' => ['ls_configurateur', null],
];
$uids = [];
foreach ($users as $un => [$role, $g]) {
  $u = new ca_users();
  if (!$u->load(['user_name'=>$un])) { $u->set(['user_name'=>$un,'fname'=>'EXEMPLE','lname'=>$un,'email'=>"$un@example.invalid",'active'=>1,'userclass'=>0,'password'=>bin2hex(random_bytes(20))]); $u->insert(); if ($u->numErrors()) { echo "ERR user $un ",join(';',$u->getErrors()),"\n"; continue; } }
  $u->removeAllRoles(); $u->addRoles([$role]); if ($g) $u->addToGroups([$g]);
  $h = AuthenticationManager::updatePassword($un, $pw);
  $db->query("UPDATE ca_users SET password=? WHERE user_name=?", [$h, $un]);
  $uids[$un] = (int)$u->getPrimaryKey();
}
// lsutilisateur: no role, no group; only its password is aligned with the shared password
$db->query("UPDATE ca_users SET password=? WHERE user_name='lsutilisateur'", [AuthenticationManager::updatePassword('lsutilisateur', $pw)]);
function relType($rel) { global $db; $r = $db->query("SELECT type_id FROM ca_relationship_types WHERE table_num=? AND parent_id IS NOT NULL ORDER BY type_id LIMIT 1", [Datamodel::getTableNum($rel)]); return $r->nextRow() ? (int)$r->get('type_id') : null; }
function rec($table, $idno, $type, $label, $extra = []) {
  $t = Datamodel::getInstance($table);
  if ($t->load(['idno'=>$idno, 'deleted'=>0])) return $t;
  $t->set(array_merge(['idno'=>$idno,'type_id'=>$type,'access'=>1,'status'=>0], $extra));
  $t->insert(); if ($t->numErrors()) { echo "ERR $table $idno ",join(';',$t->getErrors()),"\n"; return null; }
  $lf = $table === 'ca_entities' ? ['displayname'=>$label,'surname'=>$label] : ['name'=>$label];
  $t->addLabel($lf, 'fr_FR', null, true); if ($t->numErrors()) echo "ERR label ",join(';',$t->getErrors()),"\n";
  return $t;
}
$loc = ca_locales::codeToID('fr_FR') ?: ca_locales::codeToID('en_US');
$coll = rec('ca_collections', 'EXEMPLE.LS.COLL.1', 121, 'EXEMPLE collection labelstudio');
$sl = rec('ca_storage_locations', 'EXEMPLE.LS.LOC.1', $db->query("SELECT item_id FROM ca_list_items i JOIN ca_lists l ON l.list_id=i.list_id WHERE l.list_code='storage_location_types' AND i.parent_id IS NOT NULL LIMIT 1")->getAllFieldValues('item_id')[0] ?? null, 'EXEMPLE salle 1 étagère A', ['parent_id' => $db->query("SELECT location_id FROM ca_storage_locations WHERE parent_id IS NULL LIMIT 1")->getAllFieldValues('location_id')[0] ?? null]);
$ent = rec('ca_entities', 'EXEMPLE.LS.ENT.1', 88, 'EXEMPLE Dupont');
$ids = []; $first = null;
for ($i = 1; $i <= 25; $i++) {
  $n = sprintf('%03d', $i); $type = in_array($i, [5, 6, 7]) ? 26 : 24;
  $o = rec('ca_objects', "EXEMPLE.LS.$n", $type, "EXEMPLE objet labelstudio $n" . ($type == 26 ? ' (peinture)' : ''), ($i == 2 && $first) ? ['parent_id' => $first] : []);
  if (!$o) continue; $id = (int)$o->getPrimaryKey(); $ids[$i] = $id; if ($i == 1) $first = $id;
  if (!$o->get('ca_objects.description')) { $o->addAttribute(['description' => "Description EXEMPLE $n", 'locale_id'=>$loc], 'description'); $o->update(); }
  if ($i <= 10 && $coll && !$o->get('ca_collections.collection_id')) $o->addRelationship('ca_collections', $coll->getPrimaryKey(), relType('ca_objects_x_collections'));
  if ($i <= 10 && $sl && !$o->get('ca_storage_locations.location_id')) $o->addRelationship('ca_storage_locations', $sl->getPrimaryKey(), relType('ca_objects_x_storage_locations'));
  if ($i <= 3 && $ent && !$o->get('ca_entities.entity_id')) $o->addRelationship('ca_entities', $ent->getPrimaryKey(), relType('ca_objects_x_entities'));
  if ($o->numErrors()) echo "ERR obj $n ",join(';',$o->getErrors()),"\n";
}
// ACL: 008 = world 0, group A read; 009 = world 0 (admin only)
$tn = Datamodel::getTableNum('ca_objects');
foreach ([8, 9] as $i) { $db->query("DELETE FROM ca_acl WHERE table_num=? AND row_id=?", [$tn, $ids[$i]]);
  $db->query("INSERT INTO ca_acl (group_id,user_id,table_num,row_id,access,notes) VALUES (NULL,NULL,?,?,0,'')", [$tn, $ids[$i]]); }
$db->query("INSERT INTO ca_acl (group_id,user_id,table_num,row_id,access,notes) VALUES (?,NULL,?,?,1,'')", [$gA, $tn, $ids[8]]);
// Unreadable related records: collection 2 (world 0) related to 011; parent of 020 = 009 (world 0)
$coll2 = rec('ca_collections', 'EXEMPLE.LS.COLL.2', 121, 'EXEMPLE collection restreinte');
$tc = Datamodel::getTableNum('ca_collections');
$db->query("DELETE FROM ca_acl WHERE table_num=? AND row_id=?", [$tc, $coll2->getPrimaryKey()]);
$db->query("INSERT INTO ca_acl (group_id,user_id,table_num,row_id,access,notes) VALUES (NULL,NULL,?,?,0,'')", [$tc, $coll2->getPrimaryKey()]);
$o11 = new ca_objects($ids[11]); if (!in_array((int)$coll2->getPrimaryKey(), array_map('intval', (array)$o11->get('ca_collections.collection_id', ['returnAsArray'=>true])), true)) { $o11->addRelationship('ca_collections', $coll2->getPrimaryKey(), relType('ca_objects_x_collections')); }
$db->query("UPDATE ca_objects SET parent_id=? WHERE object_id=?", [$ids[9], $ids[20]]);
// EXEMPLE set: 001-010 (including paintings 005-007, ACL 008-009), owned by admin, readable by both groups
$s = new ca_sets();
if (!$s->load(['set_code'=>'EXEMPLE_LS_SET'])) { $s->set(['set_code'=>'EXEMPLE_LS_SET','table_num'=>$tn,'type_id'=>$db->query("SELECT item_id FROM ca_list_items i JOIN ca_lists l ON l.list_id=i.list_id WHERE l.list_code='set_types' AND i.parent_id IS NOT NULL LIMIT 1")->getAllFieldValues('item_id')[0],'user_id'=>1,'access'=>1,'status'=>0]); $s->insert(); $s->addLabel(['name'=>'EXEMPLE ensemble labelstudio'], $loc, null, true);
  foreach (range(1, 10) as $i) $s->addItem($ids[$i], null, 1); $s->addUserGroups([$gA=>1, $gB=>1]); }
if ($s->numErrors()) echo "ERR set ",join(';',$s->getErrors()),"\n";
echo json_encode(['roles'=>$roles,'groups'=>[$gA,$gB],'users'=>$uids,'objects'=>$ids,'coll'=>$coll?->getPrimaryKey(),'loc'=>$sl?->getPrimaryKey(),'ent'=>$ent?->getPrimaryKey(),'set'=>$s->getPrimaryKey(),'coll2'=>$coll2->getPrimaryKey()]), "\n";
