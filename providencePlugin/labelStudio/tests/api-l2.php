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
 * API tests of lot L2 (rights, data, templates, selections, limits,
 * event log), over HTTP, on a staging instance holding the EXEMPLE records
 * of the preparation script (ls_* roles, groups ls_region_a and ls_region_b).
 *
 *   php tests/api-l2.php <base address> <password file> [JSON file of identifiers]
 *
 * Optional environment variable LS_ADMIN_PASSWORD_FILE: password
 * specific to the admin account (otherwise the shared password).
 *
 * The password (shared by the staging accounts) is never displayed.
 * The default identifiers are those of the preparation of 09/12/2026.
 * The script modifies the instance: EXEMPLE templates, field configuration
 * (restored at the end), settings (restored), selections and PDF jobs.
 */
declare(strict_types=1);

$base = rtrim($argv[1] ?? 'http://127.0.0.1:8742', '/');
$password = trim((string)@file_get_contents($argv[2] ?? ''));
if ($password === '') {
	fwrite(STDERR, "Unreadable password.\n");
	exit(2);
}
$ids = [
	'o001' => 6, 'o002' => 7, 'o005p' => 10, 'o008acl' => 13, 'o009acl' => 14, 'o011' => 16, 'o020' => 25,
	'set' => 2, 'setPrive' => 3, 'groupA' => 4, 'groupB' => 5, 'supprime' => 31,
];
if (isset($argv[3])) {
	$ids = array_merge($ids, (array)json_decode((string)file_get_contents($argv[3]), true));
}

$fails = 0;
$count = 0;
function check(string $name, bool $ok, string $extra = ''): void
{
	global $fails, $count;
	$count++;
	if (!$ok) {
		$fails++;
	}
	echo ($ok ? 'ok   ' : 'FAIL ') . ' ' . $name . ($ok || $extra === '' ? '' : ' -- ' . mb_substr($extra, 0, 400)) . "\n";
}

final class Client
{
	private string $jar;
	public ?string $token = null;
	public int $status = 0;
	public string $raw = '';

	public function __construct(private string $base, public string $user, string $password)
	{
		$this->jar = tempnam(sys_get_temp_dir(), 'lsjar');
		$page = $this->http('GET', '/index.php/system/auth/login');
		preg_match("/name='csrfToken' value='([^']+)'/", $page, $m);
		$this->http('POST', '/index.php/system/auth/DoLogin', http_build_query([
			'csrfToken' => $m[1] ?? '', 'username' => $user, 'password' => $password, '_formName' => 'login', 'local' => 0,
		]), ['Content-Type: application/x-www-form-urlencoded']);
		$s = $this->get('Status');
		$this->token = $s['data']['csrfToken'] ?? null;
	}

	public function __destruct()
	{
		@unlink($this->jar);
	}

	private function http(string $method, string $path, ?string $body = null, array $headers = []): string
	{
		$ch = curl_init($this->base . $path);
		curl_setopt_array($ch, [
			CURLOPT_RETURNTRANSFER => true, CURLOPT_COOKIEJAR => $this->jar, CURLOPT_COOKIEFILE => $this->jar,
			CURLOPT_CUSTOMREQUEST => $method, CURLOPT_HTTPHEADER => $headers, CURLOPT_TIMEOUT => 120,
		]);
		if ($body !== null) {
			curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
		}
		$this->raw = (string)curl_exec($ch);
		$this->status = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
		return $this->raw;
	}

	/** @return array<string, mixed> */
	public function get(string $action): array
	{
		$this->http('GET', '/index.php/labelStudio/LsApi/' . $action, null, ['X-Requested-With: XMLHttpRequest']);
		return (array)json_decode($this->raw, true);
	}

	/** @return array<string, mixed> */
	public function post(string $action, mixed $body, bool $withToken = true): array
	{
		$h = ['X-Requested-With: XMLHttpRequest', 'Content-Type: application/json'];
		if ($withToken && $this->token) {
			$h[] = 'X-CSRF-Token: ' . $this->token;
		}
		$this->http('POST', '/index.php/labelStudio/LsApi/' . $action, is_string($body) ? $body : json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), $h);
		return (array)json_decode($this->raw, true);
	}

	public function page(string $path): string
	{
		return $this->http('GET', $path);
	}
}

$c = [];
foreach (['admin', 'lsutilisateur', 'lsimprimeur', 'lsediteur', 'lsgestionnaire', 'lsgestionnaireb', 'lsconfigurateur'] as $u) {
	$pw = $password;
	if ($u === 'admin' && ($f = getenv('LS_ADMIN_PASSWORD_FILE'))) {
		$pw = trim((string)@file_get_contents($f));
	}
	$c[$u] = new Client($base, $u, $pw);
	check("login $u", $c[$u]->token !== null);
}
$code = static fn (array $r): ?string => $r['error']['code'] ?? null;

// ------------------------------------------------------------------ rights announced
$r = $c['lsutilisateur']->get('Status');
check('Status without a role: print only', ($r['data']['rights'] ?? []) == ['print' => true, 'editTemplates' => false, 'manageShared' => false, 'configure' => false, 'administrator' => false]);
$r = $c['lsgestionnaire']->get('Status');
check('Status manager: edit + shared', ($r['data']['rights']['manageShared'] ?? false) && ($r['data']['rights']['editTemplates'] ?? false) && !($r['data']['rights']['configure'] ?? true));

// ------------------------------------------------------------------ tables and types
$types = static function (array $r, string $table): array {
	foreach ((array)($r['data'] ?? []) as $t) {
		if ($t['table'] === $table) {
			return array_column($t['types'], 'code');
		}
	}
	return [];
};
$r = $c['lsimprimeur']->get('Tables');
check('Tables printer: painting type removed (type restriction)', !in_array('painting', $types($r, 'ca_objects'), true) && in_array('drawing', $types($r, 'ca_objects'), true));
$r = $c['admin']->get('Tables');
check('Tables admin: painting present', in_array('painting', $types($r, 'ca_objects'), true));

// ------------------------------------------------------------------ catalogue
$r = $c['lsutilisateur']->get('Fields?table=ca_objects&type=drawing');
$keys = array_column((array)($r['data']['fields'] ?? []), 'key');
check('Fields (editor) without a role: default catalogue', in_array('ca_objects.idno', $keys, true) && in_array('t_ca_collections_preferred_labels', $keys, true) && in_array('t_emplacement', $keys, true) && in_array('t_parent_idno', $keys, true));
$c['lsutilisateur']->get('Fields?table=ca_objects&mode=config');
check('Fields mode=config without the right: 403', $c['lsutilisateur']->status === 403);
$c['lsutilisateur']->get('Fields?table=ca_tours');
check('Fields table outside the list: 400', $c['lsutilisateur']->status === 400);
$c['lsutilisateur']->get('Fields?table=ca_objects&type=inexistant');
check('Fields unknown type: 400', $c['lsutilisateur']->status === 400);
$r = $c['lsconfigurateur']->get('Fields?table=ca_objects&mode=config');
check('Fields mode=config configurator: 200', $c['lsconfigurateur']->status === 200 && count($r['data']['fields'] ?? []) > 10);

// ------------------------------------------------------------------ Records: denied records
$fields = [['key' => 'ca_objects.idno'], ['key' => 'ca_objects.preferred_labels'], ['key' => 't_ca_collections_preferred_labels'], ['key' => 't_parent_idno'], ['key' => 't_emplacement']];
$ask = [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o009acl'], $ids['o005p'], $ids['o011'], $ids['o020'], $ids['supprime'], 999999];
$recIds = static fn (array $r): array => array_column((array)($r['data']['records'] ?? []), 'id');
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => $ask, 'fields' => $fields]);
check('Records printer: readable ones only', $recIds($r) === [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o011'], $ids['o020']], json_encode($recIds($r)));
check('Records printer: denied (ACL, type)', ($r['data']['denied'] ?? null) === [$ids['o009acl'], $ids['o005p']], json_encode($r['data']['denied'] ?? null));
check('Records printer: missing (deleted, nonexistent)', ($r['data']['missing'] ?? null) === [$ids['supprime'], 999999], json_encode($r['data']['missing'] ?? null));
check('Records printer: no value from the denied records', !str_contains($c['lsimprimeur']->raw, 'EXEMPLE.LS.009') && !str_contains($c['lsimprimeur']->raw, 'EXEMPLE.LS.005'));
check('Records printer: unreadable related collection not returned', !str_contains($c['lsimprimeur']->raw, 'collection restreinte'));
$byId = [];
foreach ((array)($r['data']['records'] ?? []) as $rec) {
	$byId[$rec['id']] = $rec['values'];
}
check('Records printer: unreadable parent returned empty', ($byId[$ids['o020']]['t_parent_idno'] ?? 'x') === '');
check('Records printer: readable parent returned', ($byId[$ids['o002']]['t_parent_idno'] ?? '') === 'EXEMPLE.LS.001');
check('Records printer: storage location', ($byId[$ids['o001']]['t_emplacement'] ?? '') !== '');
$r = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => $ask, 'fields' => $fields]);
check('Records admin: all existing records', count($recIds($r)) === 7 && ($r['data']['missing'] ?? []) === [$ids['supprime'], 999999]);
check('Records admin: restricted collection visible', str_contains($c['admin']->raw, 'collection restreinte'));
$r = $c['lsgestionnaireb']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o008acl'], $ids['o009acl'], $ids['o005p']], 'fields' => $fields]);
check('Records manager of region B: 008 (ACL group A) denied, painting readable', $recIds($r) === [$ids['o005p']] && ($r['data']['denied'] ?? []) === [$ids['o008acl'], $ids['o009acl']], json_encode($r['data'] ?? $r));
$r = $c['lsutilisateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o008acl']], 'fields' => $fields]);
check('Records without a role: ACL record denied', $recIds($r) === [] && ($r['data']['denied'] ?? []) === [$ids['o008acl']]);
// custom display template
$free = ['key' => 't_libre', 'definition' => ['label' => 'Libre', 'kind' => 'template', 'template' => '^ca_objects.idno / ^ca_objects.preferred_labels']];
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$free]]);
check('Records: custom display template refused without configure (fieldErrors, empty value)', isset($r['data']['fieldErrors']['t_libre']) && ($r['data']['records'][0]['values']['t_libre'] ?? 'x') === '');
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$free]]);
check('Records: custom display template accepted with configure', ($r['data']['records'][0]['values']['t_libre'] ?? '') === 'EXEMPLE.LS.001 / EXEMPLE objet labelstudio 001');
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 'ca_objects.parent.idno', 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_objects.parent.idno']]]]);
check('Records: bundle outside the catalogue (parent) refused without configure', isset($r['data']['fieldErrors']['ca_objects.parent.idno']));
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 'ca_entities.idno', 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_entities.idno']]]]);
check('Records: bundle of another table refused', isset($r['data']['fieldErrors']['ca_entities.idno']));
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => range(1, 1001), 'fields' => $fields]);
check('Records: 1,001 identifiers -> 413', $c['lsimprimeur']->status === 413);
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => $fields], false);
check('Records without CSRF token -> 403 CSRF_INVALID', $c['lsimprimeur']->status === 403 && str_contains($c['lsimprimeur']->raw, 'CSRF_INVALID'));
$c['lsimprimeur']->get('Records');
check('Records with GET -> 405', $c['lsimprimeur']->status === 405);

// ------------------------------------------------------------------ selections
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['set']]);
check('Selection set (printer): 6 readable, 4 removed', ($r['data']['count'] ?? 0) === 6 && ($r['data']['denied'] ?? 0) === 4 && !in_array($ids['o009acl'], $r['data']['ids'] ?? [], true));
$sel = $r['data']['sel'] ?? '';
$r = $c['lsimprimeur']->get('Selection?sel=' . $sel);
check('Selection read back by its creator', ($r['data']['count'] ?? 0) === 6);
$c['lsediteur']->get('Selection?sel=' . $sel);
check('Selection read back by someone else: 404', $c['lsediteur']->status === 404);
$c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['setPrive']]);
check('Selection private set of someone else: 404', $c['lsimprimeur']->status === 404);
$r = $c['lsediteur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['setPrive']]);
check('Selection private set by its owner: 200', $c['lsediteur']->status === 200 && ($r['data']['count'] ?? 0) === 3);
$c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_entities', 'setId' => $ids['set']]);
check('Selection set of another table: 400', $c['lsimprimeur']->status === 400);
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'record', 'table' => 'ca_objects', 'id' => $ids['o009acl']]);
check('Selection unreadable record: 0 records, empty title', ($r['data']['count'] ?? 1) === 0 && ($r['data']['denied'] ?? 0) === 1 && ($r['data']['title'] ?? 'x') === '');
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'ids', 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o005p'], $ids['o001'], $ids['supprime']]]);
check('Selection ids: duplicate removed, painting and deleted record removed', ($r['data']['ids'] ?? []) === [$ids['o001']] && ($r['data']['denied'] ?? 0) === 2);
// search: a search is run in Providence, then kind=find
$c['lsimprimeur']->page('/index.php/find/SearchObjects/Index?search=EXEMPLE');
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'find', 'table' => 'ca_objects']);
$found = $r['data']['ids'] ?? [];
check('Selection search: readable results only', $c['lsimprimeur']->status === 200 && count($found) > 5 && !in_array($ids['o009acl'], $found, true) && !in_array($ids['o005p'], $found, true), substr($c['lsimprimeur']->raw, 0, 300));
// maxSelection limit
$old = $c['admin']->get('Settings')['data']['maxSelection'] ?? 20000;
$c['admin']->post('SettingsSave', ['maxSelection' => 3]);
$c['lsimprimeur']->post('Selection', ['kind' => 'ids', 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o011']]]);
check('Selection beyond maxSelection (3): 413', $c['lsimprimeur']->status === 413 && str_contains($c['lsimprimeur']->raw, '"limit":3'));
$c['admin']->post('SettingsSave', ['maxSelection' => $old]);

// ------------------------------------------------------------------ templates
$tpl = json_decode((string)file_get_contents(__DIR__ . '/fixtures/l2-template.json'), true);
$save = static function (Client $cl, array $tpl, string $scope, ?int $group = null, ?int $id = null, ?int $rev = null): array {
	$body = ['scope' => $scope, 'template' => $tpl];
	if ($group !== null) {
		$body['groupId'] = $group;
	}
	if ($id !== null) {
		$body['id'] = $id;
		$body['revision'] = $rev;
	}
	return $cl->post('TemplateSave', $body);
};
$t = $tpl;
$t['name'] = 'EXEMPLE L2 personnel éditeur';
$r = $save($c['lsutilisateur'], $t, 'user');
check('TemplateSave without a role: 403', $c['lsutilisateur']->status === 403);
$r = $save($c['lsediteur'], $t, 'user');
$tUser = $r['data']['id'] ?? 0;
check('TemplateSave editor, user scope: 200', $c['lsediteur']->status === 200 && $tUser > 0 && ($r['data']['revision'] ?? 0) === 1);
$save($c['lsediteur'], $t, 'global');
check('TemplateSave editor, global scope: 403', $c['lsediteur']->status === 403);
$save($c['lsediteur'], $t, 'group', $ids['groupA']);
check('TemplateSave editor, group scope: 403', $c['lsediteur']->status === 403);
$bad = $t;
$bad['fields']['t_libre'] = ['label' => 'Libre', 'kind' => 'template', 'template' => '^ca_objects.idno'];
$bad['elements'][0]['source'] = 't_libre';
$save($c['lsediteur'], $bad, 'user');
check('TemplateSave editor, display template outside the catalogue: 422', $c['lsediteur']->status === 422);
$inv = $t;
$inv['label']['width'] = 'large';
$r = $save($c['lsediteur'], $inv, 'user');
check('TemplateSave invalid template: 422 with path', $c['lsediteur']->status === 422 && str_contains($c['lsediteur']->raw, '/template/label/width'));
$t['name'] = 'EXEMPLE L2 groupe A';
$r = $save($c['lsgestionnaire'], $t, 'group', $ids['groupA']);
$tGroupA = $r['data']['id'] ?? 0;
check('TemplateSave manager, group A (member): 200', $c['lsgestionnaire']->status === 200 && ($r['data']['group']['code'] ?? '') === 'ls_region_a');
$save($c['lsgestionnaire'], $t, 'group', $ids['groupB']);
check('TemplateSave manager, group B (not a member): 403', $c['lsgestionnaire']->status === 403);
$t['name'] = 'EXEMPLE L2 commun';
$r = $save($c['lsgestionnaire'], $t, 'global');
$tGlobal = $r['data']['id'] ?? 0;
check('TemplateSave manager, global: 200', $c['lsgestionnaire']->status === 200);
// visibility
$list = static fn (Client $cl, string $q = ''): array => array_column((array)($cl->get('Templates?table=ca_objects&q=EXEMPLE%20L2' . $q)['data'] ?? []), 'id');
check('Templates printer (group A): group A + shared, not the personal one', ($v = $list($c['lsimprimeur'])) && in_array($tGroupA, $v, true) && in_array($tGlobal, $v, true) && !in_array($tUser, $v, true));
check('Templates without role or group: shared only', ($v = $list($c['lsutilisateur'])) && in_array($tGlobal, $v, true) && !in_array($tGroupA, $v, true) && !in_array($tUser, $v, true));
check('Templates manager B: group A visible (shared right)', in_array($tGroupA, $list($c['lsgestionnaireb']), true));
check('Templates editor: own personal template visible', in_array($tUser, $list($c['lsediteur']), true));
check('Templates admin: personal template of someone else visible', in_array($tUser, $list($c['admin']), true));
$c['lsutilisateur']->get('Template?id=' . $tGroupA);
check('Template group A by a non-member without the right: 404', $c['lsutilisateur']->status === 404);
$c['lsimprimeur']->get('Template?id=' . $tUser);
check('Template personal template of someone else: 404', $c['lsimprimeur']->status === 404);
$r = $c['lsgestionnaireb']->get('Template?id=' . $tGroupA);
check('Template group A by manager B: visible, not editable', ($r['data']['editable'] ?? true) === false);
$t2 = $t;
$t2['name'] = 'EXEMPLE L2 groupe A modifié par B';
$save($c['lsgestionnaireb'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave group A by manager B: 403', $c['lsgestionnaireb']->status === 403);
$r = $c['lsimprimeur']->get('Templates?table=ca_objects&q=EXEMPLE%20L2&types=painting');
check('Templates type filter (template without restriction: kept)', in_array($tGlobal, array_column((array)($r['data'] ?? []), 'id'), true));
// revision and conflict
$t2['name'] = 'EXEMPLE L2 groupe A révisé';
$r = $save($c['lsgestionnaire'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave update: revision 2', ($r['data']['revision'] ?? 0) === 2);
$save($c['lsgestionnaire'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave stale revision: 409 CONFLICT', $c['lsgestionnaire']->status === 409 && str_contains($c['lsgestionnaire']->raw, '"revision":2'));
$r = $save($c['lsgestionnaire'], $t2, 'global', null, $tGroupA, 2);
check('TemplateSave scope change (group -> global): 200', ($r['data']['scope'] ?? '') === 'global');
// deletion and copy
$c['lsimprimeur']->post('TemplateDelete', ['id' => $tGlobal, 'revision' => 1]);
check('TemplateDelete without the right: 403', $c['lsimprimeur']->status === 403);
$c['lsediteur']->post('TemplateDelete', ['id' => $tGlobal, 'revision' => 1]);
check('TemplateDelete of a shared template by an editor: 403', $c['lsediteur']->status === 403);
$r = $c['lsediteur']->post('TemplateDuplicate', ['id' => $tGlobal, 'name' => 'EXEMPLE L2 copie']);
$tCopy = $r['data']['id'] ?? 0;
check('TemplateDuplicate editor: personal copy', ($r['data']['scope'] ?? '') === 'user' && ($r['data']['origin']->kind ?? $r['data']['origin']['kind'] ?? '') === 'copy');
$c['lsimprimeur']->post('TemplateDuplicate', ['id' => $tGlobal]);
check('TemplateDuplicate without the right: 403', $c['lsimprimeur']->status === 403);
$r = $c['lsediteur']->post('TemplateDelete', ['id' => $tCopy, 'revision' => 1]);
check('TemplateDelete of own copy: 200', $c['lsediteur']->status === 200);
$c['lsediteur']->get('Template?id=' . $tCopy);
check('Template deleted: 404', $c['lsediteur']->status === 404);
$r = $c['lsgestionnaire']->get('Groups');
check('Groups manager: own groups only', array_column((array)($r['data'] ?? []), 'code') === ['ls_region_a']);
$c['lsediteur']->get('Groups');
check('Groups without the shared right: 403', $c['lsediteur']->status === 403);

// ------------------------------------------------------------------ Records by template
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o009acl']], 'templateId' => $tGlobal]);
check('Records by visible templateId: 1 record, 1 denied', $recIds($r) === [$ids['o001']] && ($r['data']['denied'] ?? []) === [$ids['o009acl']]);
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'templateId' => $tUser]);
check('Records by invisible templateId: 404', $c['lsimprimeur']->status === 404);

// ------------------------------------------------------------------ field configuration
$cfg = [
	['key' => 'ca_objects.idno', 'enabled' => true, 'rank' => 0, 'label' => 'N° inventaire'],
	['key' => 'ca_objects.description', 'enabled' => false, 'rank' => 1],
	['key' => 't_titre_numero', 'enabled' => true, 'rank' => 2, 'label' => 'Titre et numéro', 'group' => 'Ajoutés',
		'definition' => ['label' => 'Titre et numéro', 'kind' => 'template', 'template' => '^ca_objects.preferred_labels (^ca_objects.idno)']],
];
$c['lsediteur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => $cfg]);
check('FieldsSave without configure: 403', $c['lsediteur']->status === 403);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => [['key' => 't_x', 'enabled' => true, 'rank' => 0]]]);
check('FieldsSave added field without a definition: 422', $c['lsconfigurateur']->status === 422);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => [['key' => 'ca_objects.idno', 'enabled' => true, 'rank' => 0, 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_objects.idno']]]]);
check('FieldsSave definition on a default field: 422', $c['lsconfigurateur']->status === 422);
$r = $c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => $cfg]);
check('FieldsSave configurator: 200', $c['lsconfigurateur']->status === 200, $c['lsconfigurateur']->raw);
$f = array_column((array)($c['lsimprimeur']->get('Fields?table=ca_objects&type=drawing')['data']['fields'] ?? []), null, 'key');
check('Fields drawing: description disabled, label changed, field added', !isset($f['ca_objects.description']) && ($f['ca_objects.idno']['label'] ?? '') === 'N° inventaire' && ($f['t_titre_numero']['source'] ?? '') === 'custom');
$f = array_column((array)($c['lsimprimeur']->get('Fields?table=ca_objects&type=painting')['data']['fields'] ?? []), null, 'key');
check('Fields painting: unchanged', isset($f['ca_objects.description']) && !isset($f['t_titre_numero']));
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 't_titre_numero', 'definition' => $cfg[2]['definition']]]]);
check('Records: field added to the catalogue authorised without configure', ($r['data']['records'][0]['values']['t_titre_numero'] ?? '') === 'EXEMPLE objet labelstudio 001 (EXEMPLE.LS.001)');
$r = $c['lsconfigurateur']->post('FieldPreview', ['table' => 'ca_objects', 'id' => $ids['o002'], 'definition' => ['label' => 'x', 'kind' => 'template', 'template' => '^ca_objects.idno']]);
check('FieldPreview configurator: value', ($r['data']['value'] ?? '') === 'EXEMPLE.LS.002');
$c['lsediteur']->post('FieldPreview', ['table' => 'ca_objects', 'definition' => ['label' => 'x', 'kind' => 'template', 'template' => '^ca_objects.idno']]);
check('FieldPreview without configure: 403', $c['lsediteur']->status === 403);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => []]);
check('FieldsSave empty: back to the default catalogue', $c['lsconfigurateur']->status === 200);

// ------------------------------------------------------------------ PDF jobs
$r = $c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002'], $ids['o009acl'], $ids['o005p']], 'context' => 'ids', 'device' => 'desktop']);
$job = $r['data']['id'] ?? '';
check('Jobs printer: PDF produced, 2 labels (2 records denied)', ($r['data']['status'] ?? '') === 'done' && ($r['data']['labelsDone'] ?? 0) === 2, $c['lsimprimeur']->raw);
$c['lsimprimeur']->get('JobFile?id=' . $job);
check('JobFile creator: PDF', $c['lsimprimeur']->status === 200 && str_starts_with($c['lsimprimeur']->raw, '%PDF-'));
$c['lsediteur']->get('JobFile?id=' . $job);
check('JobFile of another user: 404', $c['lsediteur']->status === 404);
$c['lsediteur']->get('Job?id=' . $job);
check('Job of another user: 404', $c['lsediteur']->status === 404);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tUser, 'table' => 'ca_objects', 'ids' => [$ids['o001']]]);
check('Jobs with an invisible template: 404', $c['lsimprimeur']->status === 404);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'revision' => 99, 'table' => 'ca_objects', 'ids' => [$ids['o001']]]);
check('Jobs stale revision: 409', $c['lsimprimeur']->status === 409);
$old = $c['admin']->get('Settings')['data'];
$c['admin']->post('SettingsSave', ['maxLabelsServer' => 5]);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002']], 'sheet' => ['copies' => 3]]);
check('Jobs beyond maxLabelsServer (5): 413', $c['lsimprimeur']->status === 413);
$c['admin']->post('SettingsSave', ['maxLabelsServer' => $old['maxLabelsServer']]);
$r = $c['lsimprimeur']->post('Jobs', ['template' => $tpl, 'table' => 'ca_objects', 'ids' => [$ids['o001']], 'purpose' => 'preview', 'context' => 'editor']);
check('Jobs unsaved template (preview): done', ($r['data']['status'] ?? '') === 'done' && ($r['data']['purpose'] ?? '') === 'preview');

// ------------------------------------------------------------------ browser log
$c['lsimprimeur']->post('Log', ['event' => 'client.error', 'data' => ['where' => 'essai L2', 'message' => 'Erreur EXEMPLE <script>']]);
check('Log client.error: 200', $c['lsimprimeur']->status === 200);
$c['lsimprimeur']->post('Log', ['event' => 'print.browser', 'data' => ['labels' => 1]]);
check('Log print.browser in server mode: 400', $c['lsimprimeur']->status === 400);
$st = 200;
for ($i = 0; $i < 61 && $st !== 429; $i++) {
	$c['lsutilisateur']->post('Log', ['event' => 'client.error', 'data' => ['where' => 'essai L2 plafond', 'message' => 'appel ' . $i]]);
	$st = $c['lsutilisateur']->status;
}
check('Log: more than 60 calls per minute -> 429', $st === 429);

// ------------------------------------------------------------------ Q-L2-1: custom display templates limited to the table of the template
$cross = ['key' => 't_croise', 'definition' => ['label' => 'Croisé', 'kind' => 'template', 'template' => '<unit relativeTo="ca_entities" delimiter=" / ">^ca_entities.preferred_labels</unit>']];
$crossCaret = ['key' => 't_croise2', 'definition' => ['label' => 'Croisé 2', 'kind' => 'template', 'template' => '^ca_collections.idno']];
$own = ['key' => 't_propre', 'definition' => ['label' => 'Propre', 'kind' => 'template', 'template' => '<unit relativeTo="ca_objects.parent">^ca_objects.idno</unit> ^ca_objects.idno']];
$st0 = $c['admin']->get('Settings')['data']['allowCrossTableTemplates'] ?? null;
check('Q-L2-1: allowCrossTableTemplates setting off by default', $st0 === false);
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$cross, $crossCaret, $own]]);
check('Q-L2-1 Records: relativeTo to another table refused at render time (configure included)', isset($r['data']['fieldErrors']['t_croise']) && str_contains((string)$r['data']['fieldErrors']['t_croise'], 'ca_entities') && ($r['data']['records'][0]['values']['t_croise'] ?? 'x') === '');
check('Q-L2-1 Records: ^other_table refused at render time', isset($r['data']['fieldErrors']['t_croise2']) && ($r['data']['records'][0]['values']['t_croise2'] ?? 'x') === '');
check('Q-L2-1 Records: custom display template on the table of the template accepted', !isset($r['data']['fieldErrors']['t_propre']) && str_contains((string)($r['data']['records'][0]['values']['t_propre'] ?? ''), 'EXEMPLE.LS.001'));
$r = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 't_ca_entities_preferred_labels', 'definition' => ['label' => 'Entité', 'kind' => 'template', 'template' => '<unit relativeTo="ca_entities" delimiter="; ">^ca_entities.preferred_labels</unit>']]]]);
check('Q-L2-1 Records: default catalogue field to a related table still allowed', !isset($r['data']['fieldErrors']['t_ca_entities_preferred_labels']), substr($c['admin']->raw, 0, 300));
$tc = $tpl;
$tc['name'] = 'EXEMPLE Q-L2-1 croisé';
$tc['fields']['t_croise'] = $cross['definition'];
$tc['elements'][0]['source'] = 't_croise';
$r = $save($c['admin'], $tc, 'user');
check('Q-L2-1 TemplateSave: custom display template to another table -> explicit 422 (admin included)', $c['admin']->status === 422 && str_contains($c['admin']->raw, '/template/fields/t_croise') && str_contains($c['admin']->raw, 'allowCrossTableTemplates'), substr($c['admin']->raw, 0, 300));
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => null, 'fields' => [['key' => 't_croise', 'enabled' => true, 'rank' => 1, 'definition' => $cross['definition']]]]);
check('Q-L2-1 FieldsSave: custom display template to another table -> 422', $c['lsconfigurateur']->status === 422 && str_contains($c['lsconfigurateur']->raw, 'ca_entities'), substr($c['lsconfigurateur']->raw, 0, 300));
$c['lsconfigurateur']->post('FieldPreview', ['table' => 'ca_objects', 'definition' => $cross['definition']]);
check('Q-L2-1 FieldPreview: custom display template to another table -> 422', $c['lsconfigurateur']->status === 422);
$c['lsconfigurateur']->post('SettingsSave', ['allowCrossTableTemplates' => true]);
check('Q-L2-1 SettingsSave allowCrossTableTemplates by a non-administrator: 403', $c['lsconfigurateur']->status === 403);
$c['admin']->post('SettingsSave', ['allowCrossTableTemplates' => true]);
check('Q-L2-1 SettingsSave allowCrossTableTemplates by the administrator: 200', $c['admin']->status === 200);
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$cross]]);
check('Q-L2-1 setting lifted: cross-table display template evaluated', !isset($r['data']['fieldErrors']['t_croise']), substr($c['lsconfigurateur']->raw, 0, 300));
$r = $save($c['admin'], $tc, 'user');
$tCross = $r['data']['id'] ?? 0;
check('Q-L2-1 setting lifted: TemplateSave accepted', $c['admin']->status === 200 && $tCross > 0, substr($c['admin']->raw, 0, 300));
$c['admin']->post('SettingsSave', ['allowCrossTableTemplates' => false]);
$r2 = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'templateId' => $tCross]);
check('Q-L2-1 setting restored: template already saved, display template refused at render time', isset($r2['data']['fieldErrors']['t_croise']), substr($c['admin']->raw, 0, 300));
foreach ((array)($c['admin']->get('Templates?table=ca_objects')['data'] ?? []) as $e) {
	if (is_array($e) && ($e['name'] ?? '') === 'EXEMPLE Q-L2-1 croisé') {
		$c['admin']->post('TemplateDelete', ['id' => $e['id'], 'revision' => $e['revision'] ?? 1]);
	}
}

// ------------------------------------------------------------------ clean-up of the EXEMPLE templates
foreach ([$tUser => 'lsediteur', $tGroupA => 'lsgestionnaire', $tGlobal => 'lsgestionnaire'] as $id => $u) {
	$r = $c['admin']->get('Template?id=' . $id);
	if (isset($r['data']['revision'])) {
		$c['admin']->post('TemplateDelete', ['id' => $id, 'revision' => $r['data']['revision']]);
	}
}
echo "\n$count tests, $fails failure(s)\n";
exit($fails ? 1 : 0);
