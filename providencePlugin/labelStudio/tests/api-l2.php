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
 */
/*
 * Essais d'API du lot L2 (droits, données, modèles, sélections, plafonds,
 * journal), par HTTP, sur une instance de recette munie des fiches EXEMPLE
 * du script de préparation (rôles ls_*, groupes ls_region_a et ls_region_b).
 *
 *   php tests/api-l2.php <adresse de base> <fichier du mot de passe> [fichier JSON des identifiants]
 *
 * Variable d'environnement facultative LS_ADMIN_PASSWORD_FILE : mot de passe
 * propre au compte admin (sinon le mot de passe commun).
 *
 * Le mot de passe (commun aux comptes de recette) n'est jamais affiché.
 * Les identifiants par défaut sont ceux de la préparation du 09/12/2026.
 * Le script modifie l'instance : modèles EXEMPLE, configuration des champs
 * (rétablie à la fin), réglages (rétablis), sélections et travaux PDF.
 */
declare(strict_types=1);

$base = rtrim($argv[1] ?? 'http://127.0.0.1:8742', '/');
$password = trim((string)@file_get_contents($argv[2] ?? ''));
if ($password === '') {
	fwrite(STDERR, "Mot de passe illisible.\n");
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
	echo ($ok ? 'ok   ' : 'ÉCHEC') . ' ' . $name . ($ok || $extra === '' ? '' : ' -- ' . mb_substr($extra, 0, 400)) . "\n";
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
	check("connexion $u", $c[$u]->token !== null);
}
$code = static fn (array $r): ?string => $r['error']['code'] ?? null;

// ------------------------------------------------------------------ droits annoncés
$r = $c['lsutilisateur']->get('Status');
check('Status sans rôle : print seul', ($r['data']['rights'] ?? []) == ['print' => true, 'editTemplates' => false, 'manageShared' => false, 'configure' => false, 'administrator' => false]);
$r = $c['lsgestionnaire']->get('Status');
check('Status gestionnaire : edit + shared', ($r['data']['rights']['manageShared'] ?? false) && ($r['data']['rights']['editTemplates'] ?? false) && !($r['data']['rights']['configure'] ?? true));

// ------------------------------------------------------------------ tables et types
$types = static function (array $r, string $table): array {
	foreach ((array)($r['data'] ?? []) as $t) {
		if ($t['table'] === $table) {
			return array_column($t['types'], 'code');
		}
	}
	return [];
};
$r = $c['lsimprimeur']->get('Tables');
check('Tables imprimeur : type painting retiré (restriction de type)', !in_array('painting', $types($r, 'ca_objects'), true) && in_array('drawing', $types($r, 'ca_objects'), true));
$r = $c['admin']->get('Tables');
check('Tables admin : painting présent', in_array('painting', $types($r, 'ca_objects'), true));

// ------------------------------------------------------------------ catalogue
$r = $c['lsutilisateur']->get('Fields?table=ca_objects&type=drawing');
$keys = array_column((array)($r['data']['fields'] ?? []), 'key');
check('Fields (éditeur) sans rôle : catalogue par défaut', in_array('ca_objects.idno', $keys, true) && in_array('t_ca_collections_preferred_labels', $keys, true) && in_array('t_emplacement', $keys, true) && in_array('t_parent_idno', $keys, true));
$c['lsutilisateur']->get('Fields?table=ca_objects&mode=config');
check('Fields mode=config sans droit : 403', $c['lsutilisateur']->status === 403);
$c['lsutilisateur']->get('Fields?table=ca_tours');
check('Fields table hors liste : 400', $c['lsutilisateur']->status === 400);
$c['lsutilisateur']->get('Fields?table=ca_objects&type=inexistant');
check('Fields type inconnu : 400', $c['lsutilisateur']->status === 400);
$r = $c['lsconfigurateur']->get('Fields?table=ca_objects&mode=config');
check('Fields mode=config configurateur : 200', $c['lsconfigurateur']->status === 200 && count($r['data']['fields'] ?? []) > 10);

// ------------------------------------------------------------------ Records : fiches refusées
$fields = [['key' => 'ca_objects.idno'], ['key' => 'ca_objects.preferred_labels'], ['key' => 't_ca_collections_preferred_labels'], ['key' => 't_parent_idno'], ['key' => 't_emplacement']];
$ask = [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o009acl'], $ids['o005p'], $ids['o011'], $ids['o020'], $ids['supprime'], 999999];
$recIds = static fn (array $r): array => array_column((array)($r['data']['records'] ?? []), 'id');
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => $ask, 'fields' => $fields]);
check('Records imprimeur : lisibles seulement', $recIds($r) === [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o011'], $ids['o020']], json_encode($recIds($r)));
check('Records imprimeur : refusées (ACL, type)', ($r['data']['denied'] ?? null) === [$ids['o009acl'], $ids['o005p']], json_encode($r['data']['denied'] ?? null));
check('Records imprimeur : absentes (supprimée, inexistante)', ($r['data']['missing'] ?? null) === [$ids['supprime'], 999999], json_encode($r['data']['missing'] ?? null));
check('Records imprimeur : aucune valeur des fiches refusées', !str_contains($c['lsimprimeur']->raw, 'EXEMPLE.LS.009') && !str_contains($c['lsimprimeur']->raw, 'EXEMPLE.LS.005'));
check('Records imprimeur : collection liée illisible non rendue', !str_contains($c['lsimprimeur']->raw, 'collection restreinte'));
$byId = [];
foreach ((array)($r['data']['records'] ?? []) as $rec) {
	$byId[$rec['id']] = $rec['values'];
}
check('Records imprimeur : parent illisible rendu vide', ($byId[$ids['o020']]['t_parent_idno'] ?? 'x') === '');
check('Records imprimeur : parent lisible rendu', ($byId[$ids['o002']]['t_parent_idno'] ?? '') === 'EXEMPLE.LS.001');
check('Records imprimeur : emplacement', ($byId[$ids['o001']]['t_emplacement'] ?? '') !== '');
$r = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => $ask, 'fields' => $fields]);
check('Records admin : toutes les fiches existantes', count($recIds($r)) === 7 && ($r['data']['missing'] ?? []) === [$ids['supprime'], 999999]);
check('Records admin : collection restreinte visible', str_contains($c['admin']->raw, 'collection restreinte'));
$r = $c['lsgestionnaireb']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o008acl'], $ids['o009acl'], $ids['o005p']], 'fields' => $fields]);
check('Records gestionnaire région B : 008 (ACL groupe A) refusée, peinture lisible', $recIds($r) === [$ids['o005p']] && ($r['data']['denied'] ?? []) === [$ids['o008acl'], $ids['o009acl']], json_encode($r['data'] ?? $r));
$r = $c['lsutilisateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o008acl']], 'fields' => $fields]);
check('Records sans rôle : fiche ACL refusée', $recIds($r) === [] && ($r['data']['denied'] ?? []) === [$ids['o008acl']]);
// gabarit libre
$free = ['key' => 't_libre', 'definition' => ['label' => 'Libre', 'kind' => 'template', 'template' => '^ca_objects.idno / ^ca_objects.preferred_labels']];
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$free]]);
check('Records : gabarit libre refusé sans configure (fieldErrors, valeur vide)', isset($r['data']['fieldErrors']['t_libre']) && ($r['data']['records'][0]['values']['t_libre'] ?? 'x') === '');
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$free]]);
check('Records : gabarit libre accepté avec configure', ($r['data']['records'][0]['values']['t_libre'] ?? '') === 'EXEMPLE.LS.001 / EXEMPLE objet labelstudio 001');
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 'ca_objects.parent.idno', 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_objects.parent.idno']]]]);
check('Records : bundle hors catalogue (parent) refusé sans configure', isset($r['data']['fieldErrors']['ca_objects.parent.idno']));
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 'ca_entities.idno', 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_entities.idno']]]]);
check('Records : bundle d\'une autre table refusé', isset($r['data']['fieldErrors']['ca_entities.idno']));
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => range(1, 1001), 'fields' => $fields]);
check('Records : 1 001 identifiants -> 413', $c['lsimprimeur']->status === 413);
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => $fields], false);
check('Records sans jeton CSRF -> 403 CSRF_INVALID', $c['lsimprimeur']->status === 403 && str_contains($c['lsimprimeur']->raw, 'CSRF_INVALID'));
$c['lsimprimeur']->get('Records');
check('Records en GET -> 405', $c['lsimprimeur']->status === 405);

// ------------------------------------------------------------------ sélections
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['set']]);
check('Selection ensemble (imprimeur) : 6 lisibles, 4 retirées', ($r['data']['count'] ?? 0) === 6 && ($r['data']['denied'] ?? 0) === 4 && !in_array($ids['o009acl'], $r['data']['ids'] ?? [], true));
$sel = $r['data']['sel'] ?? '';
$r = $c['lsimprimeur']->get('Selection?sel=' . $sel);
check('Selection relue par son créateur', ($r['data']['count'] ?? 0) === 6);
$c['lsediteur']->get('Selection?sel=' . $sel);
check('Selection relue par un autre : 404', $c['lsediteur']->status === 404);
$c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['setPrive']]);
check('Selection ensemble privé d\'un autre : 404', $c['lsimprimeur']->status === 404);
$r = $c['lsediteur']->post('Selection', ['kind' => 'set', 'table' => 'ca_objects', 'setId' => $ids['setPrive']]);
check('Selection ensemble privé par son propriétaire : 200', $c['lsediteur']->status === 200 && ($r['data']['count'] ?? 0) === 3);
$c['lsimprimeur']->post('Selection', ['kind' => 'set', 'table' => 'ca_entities', 'setId' => $ids['set']]);
check('Selection ensemble d\'une autre table : 400', $c['lsimprimeur']->status === 400);
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'record', 'table' => 'ca_objects', 'id' => $ids['o009acl']]);
check('Selection fiche illisible : 0 fiche, titre vide', ($r['data']['count'] ?? 1) === 0 && ($r['data']['denied'] ?? 0) === 1 && ($r['data']['title'] ?? 'x') === '');
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'ids', 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o005p'], $ids['o001'], $ids['supprime']]]);
check('Selection ids : doublon retiré, peinture et supprimée retirées', ($r['data']['ids'] ?? []) === [$ids['o001']] && ($r['data']['denied'] ?? 0) === 2);
// recherche : on lance une recherche dans Providence, puis kind=find
$c['lsimprimeur']->page('/index.php/find/SearchObjects/Index?search=EXEMPLE');
$r = $c['lsimprimeur']->post('Selection', ['kind' => 'find', 'table' => 'ca_objects']);
$found = $r['data']['ids'] ?? [];
check('Selection recherche : résultats lisibles seulement', $c['lsimprimeur']->status === 200 && count($found) > 5 && !in_array($ids['o009acl'], $found, true) && !in_array($ids['o005p'], $found, true), substr($c['lsimprimeur']->raw, 0, 300));
// plafond maxSelection
$old = $c['admin']->get('Settings')['data']['maxSelection'] ?? 20000;
$c['admin']->post('SettingsSave', ['maxSelection' => 3]);
$c['lsimprimeur']->post('Selection', ['kind' => 'ids', 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002'], $ids['o008acl'], $ids['o011']]]);
check('Selection au-delà de maxSelection (3) : 413', $c['lsimprimeur']->status === 413 && str_contains($c['lsimprimeur']->raw, '"limit":3'));
$c['admin']->post('SettingsSave', ['maxSelection' => $old]);

// ------------------------------------------------------------------ modèles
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
check('TemplateSave sans rôle : 403', $c['lsutilisateur']->status === 403);
$r = $save($c['lsediteur'], $t, 'user');
$tUser = $r['data']['id'] ?? 0;
check('TemplateSave éditeur, portée user : 200', $c['lsediteur']->status === 200 && $tUser > 0 && ($r['data']['revision'] ?? 0) === 1);
$save($c['lsediteur'], $t, 'global');
check('TemplateSave éditeur, portée global : 403', $c['lsediteur']->status === 403);
$save($c['lsediteur'], $t, 'group', $ids['groupA']);
check('TemplateSave éditeur, portée group : 403', $c['lsediteur']->status === 403);
$bad = $t;
$bad['fields']['t_libre'] = ['label' => 'Libre', 'kind' => 'template', 'template' => '^ca_objects.idno'];
$bad['elements'][0]['source'] = 't_libre';
$save($c['lsediteur'], $bad, 'user');
check('TemplateSave éditeur, gabarit hors catalogue : 422', $c['lsediteur']->status === 422);
$inv = $t;
$inv['label']['width'] = 'large';
$r = $save($c['lsediteur'], $inv, 'user');
check('TemplateSave modèle non conforme : 422 avec chemin', $c['lsediteur']->status === 422 && str_contains($c['lsediteur']->raw, '/template/label/width'));
$t['name'] = 'EXEMPLE L2 groupe A';
$r = $save($c['lsgestionnaire'], $t, 'group', $ids['groupA']);
$tGroupA = $r['data']['id'] ?? 0;
check('TemplateSave gestionnaire, groupe A (membre) : 200', $c['lsgestionnaire']->status === 200 && ($r['data']['group']['code'] ?? '') === 'ls_region_a');
$save($c['lsgestionnaire'], $t, 'group', $ids['groupB']);
check('TemplateSave gestionnaire, groupe B (non membre) : 403', $c['lsgestionnaire']->status === 403);
$t['name'] = 'EXEMPLE L2 commun';
$r = $save($c['lsgestionnaire'], $t, 'global');
$tGlobal = $r['data']['id'] ?? 0;
check('TemplateSave gestionnaire, global : 200', $c['lsgestionnaire']->status === 200);
// visibilité
$list = static fn (Client $cl, string $q = ''): array => array_column((array)($cl->get('Templates?table=ca_objects&q=EXEMPLE%20L2' . $q)['data'] ?? []), 'id');
check('Templates imprimeur (groupe A) : groupe A + commun, pas le personnel', ($v = $list($c['lsimprimeur'])) && in_array($tGroupA, $v, true) && in_array($tGlobal, $v, true) && !in_array($tUser, $v, true));
check('Templates sans rôle ni groupe : commun seulement', ($v = $list($c['lsutilisateur'])) && in_array($tGlobal, $v, true) && !in_array($tGroupA, $v, true) && !in_array($tUser, $v, true));
check('Templates gestionnaire B : groupe A visible (droit shared)', in_array($tGroupA, $list($c['lsgestionnaireb']), true));
check('Templates éditeur : son personnel visible', in_array($tUser, $list($c['lsediteur']), true));
check('Templates admin : personnel d\'autrui visible', in_array($tUser, $list($c['admin']), true));
$c['lsutilisateur']->get('Template?id=' . $tGroupA);
check('Template groupe A par un non-membre sans droit : 404', $c['lsutilisateur']->status === 404);
$c['lsimprimeur']->get('Template?id=' . $tUser);
check('Template personnel d\'autrui : 404', $c['lsimprimeur']->status === 404);
$r = $c['lsgestionnaireb']->get('Template?id=' . $tGroupA);
check('Template groupe A par gestionnaire B : visible, non modifiable', ($r['data']['editable'] ?? true) === false);
$t2 = $t;
$t2['name'] = 'EXEMPLE L2 groupe A modifié par B';
$save($c['lsgestionnaireb'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave groupe A par gestionnaire B : 403', $c['lsgestionnaireb']->status === 403);
$r = $c['lsimprimeur']->get('Templates?table=ca_objects&q=EXEMPLE%20L2&types=painting');
check('Templates filtre de types (modèle sans restriction : gardé)', in_array($tGlobal, array_column((array)($r['data'] ?? []), 'id'), true));
// révision et conflit
$t2['name'] = 'EXEMPLE L2 groupe A révisé';
$r = $save($c['lsgestionnaire'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave mise à jour : révision 2', ($r['data']['revision'] ?? 0) === 2);
$save($c['lsgestionnaire'], $t2, 'group', $ids['groupA'], $tGroupA, 1);
check('TemplateSave révision périmée : 409 CONFLICT', $c['lsgestionnaire']->status === 409 && str_contains($c['lsgestionnaire']->raw, '"revision":2'));
$r = $save($c['lsgestionnaire'], $t2, 'global', null, $tGroupA, 2);
check('TemplateSave changement de portée (group -> global) : 200', ($r['data']['scope'] ?? '') === 'global');
// suppression et copie
$c['lsimprimeur']->post('TemplateDelete', ['id' => $tGlobal, 'revision' => 1]);
check('TemplateDelete sans droit : 403', $c['lsimprimeur']->status === 403);
$c['lsediteur']->post('TemplateDelete', ['id' => $tGlobal, 'revision' => 1]);
check('TemplateDelete d\'un modèle commun par un éditeur : 403', $c['lsediteur']->status === 403);
$r = $c['lsediteur']->post('TemplateDuplicate', ['id' => $tGlobal, 'name' => 'EXEMPLE L2 copie']);
$tCopy = $r['data']['id'] ?? 0;
check('TemplateDuplicate éditeur : copie personnelle', ($r['data']['scope'] ?? '') === 'user' && ($r['data']['origin']->kind ?? $r['data']['origin']['kind'] ?? '') === 'copy');
$c['lsimprimeur']->post('TemplateDuplicate', ['id' => $tGlobal]);
check('TemplateDuplicate sans droit : 403', $c['lsimprimeur']->status === 403);
$r = $c['lsediteur']->post('TemplateDelete', ['id' => $tCopy, 'revision' => 1]);
check('TemplateDelete de sa copie : 200', $c['lsediteur']->status === 200);
$c['lsediteur']->get('Template?id=' . $tCopy);
check('Template supprimé : 404', $c['lsediteur']->status === 404);
$r = $c['lsgestionnaire']->get('Groups');
check('Groups gestionnaire : ses groupes seulement', array_column((array)($r['data'] ?? []), 'code') === ['ls_region_a']);
$c['lsediteur']->get('Groups');
check('Groups sans droit shared : 403', $c['lsediteur']->status === 403);

// ------------------------------------------------------------------ Records par modèle
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o009acl']], 'templateId' => $tGlobal]);
check('Records par templateId visible : 1 fiche, 1 refusée', $recIds($r) === [$ids['o001']] && ($r['data']['denied'] ?? []) === [$ids['o009acl']]);
$c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'templateId' => $tUser]);
check('Records par templateId invisible : 404', $c['lsimprimeur']->status === 404);

// ------------------------------------------------------------------ configuration des champs
$cfg = [
	['key' => 'ca_objects.idno', 'enabled' => true, 'rank' => 0, 'label' => 'N° inventaire'],
	['key' => 'ca_objects.description', 'enabled' => false, 'rank' => 1],
	['key' => 't_titre_numero', 'enabled' => true, 'rank' => 2, 'label' => 'Titre et numéro', 'group' => 'Ajoutés',
		'definition' => ['label' => 'Titre et numéro', 'kind' => 'template', 'template' => '^ca_objects.preferred_labels (^ca_objects.idno)']],
];
$c['lsediteur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => $cfg]);
check('FieldsSave sans configure : 403', $c['lsediteur']->status === 403);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => [['key' => 't_x', 'enabled' => true, 'rank' => 0]]]);
check('FieldsSave champ ajouté sans définition : 422', $c['lsconfigurateur']->status === 422);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => [['key' => 'ca_objects.idno', 'enabled' => true, 'rank' => 0, 'definition' => ['label' => 'x', 'kind' => 'bundle', 'bundle' => 'ca_objects.idno']]]]);
check('FieldsSave définition sur champ par défaut : 422', $c['lsconfigurateur']->status === 422);
$r = $c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => $cfg]);
check('FieldsSave configurateur : 200', $c['lsconfigurateur']->status === 200, $c['lsconfigurateur']->raw);
$f = array_column((array)($c['lsimprimeur']->get('Fields?table=ca_objects&type=drawing')['data']['fields'] ?? []), null, 'key');
check('Fields drawing : description désactivée, libellé changé, champ ajouté', !isset($f['ca_objects.description']) && ($f['ca_objects.idno']['label'] ?? '') === 'N° inventaire' && ($f['t_titre_numero']['source'] ?? '') === 'custom');
$f = array_column((array)($c['lsimprimeur']->get('Fields?table=ca_objects&type=painting')['data']['fields'] ?? []), null, 'key');
check('Fields painting : inchangé', isset($f['ca_objects.description']) && !isset($f['t_titre_numero']));
$r = $c['lsimprimeur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 't_titre_numero', 'definition' => $cfg[2]['definition']]]]);
check('Records : champ ajouté au catalogue autorisé sans configure', ($r['data']['records'][0]['values']['t_titre_numero'] ?? '') === 'EXEMPLE objet labelstudio 001 (EXEMPLE.LS.001)');
$r = $c['lsconfigurateur']->post('FieldPreview', ['table' => 'ca_objects', 'id' => $ids['o002'], 'definition' => ['label' => 'x', 'kind' => 'template', 'template' => '^ca_objects.idno']]);
check('FieldPreview configurateur : valeur', ($r['data']['value'] ?? '') === 'EXEMPLE.LS.002');
$c['lsediteur']->post('FieldPreview', ['table' => 'ca_objects', 'definition' => ['label' => 'x', 'kind' => 'template', 'template' => '^ca_objects.idno']]);
check('FieldPreview sans configure : 403', $c['lsediteur']->status === 403);
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => 'drawing', 'fields' => []]);
check('FieldsSave vide : retour au catalogue par défaut', $c['lsconfigurateur']->status === 200);

// ------------------------------------------------------------------ travaux PDF
$r = $c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002'], $ids['o009acl'], $ids['o005p']], 'context' => 'ids', 'device' => 'desktop']);
$job = $r['data']['id'] ?? '';
check('Jobs imprimeur : PDF produit, 2 étiquettes (2 fiches refusées)', ($r['data']['status'] ?? '') === 'done' && ($r['data']['labelsDone'] ?? 0) === 2, $c['lsimprimeur']->raw);
$c['lsimprimeur']->get('JobFile?id=' . $job);
check('JobFile créateur : PDF', $c['lsimprimeur']->status === 200 && str_starts_with($c['lsimprimeur']->raw, '%PDF-'));
$c['lsediteur']->get('JobFile?id=' . $job);
check('JobFile d\'un autre utilisateur : 404', $c['lsediteur']->status === 404);
$c['lsediteur']->get('Job?id=' . $job);
check('Job d\'un autre utilisateur : 404', $c['lsediteur']->status === 404);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tUser, 'table' => 'ca_objects', 'ids' => [$ids['o001']]]);
check('Jobs avec modèle invisible : 404', $c['lsimprimeur']->status === 404);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'revision' => 99, 'table' => 'ca_objects', 'ids' => [$ids['o001']]]);
check('Jobs révision périmée : 409', $c['lsimprimeur']->status === 409);
$old = $c['admin']->get('Settings')['data'];
$c['admin']->post('SettingsSave', ['maxLabelsServer' => 5]);
$c['lsimprimeur']->post('Jobs', ['templateId' => $tGlobal, 'table' => 'ca_objects', 'ids' => [$ids['o001'], $ids['o002']], 'sheet' => ['copies' => 3]]);
check('Jobs au-delà de maxLabelsServer (5) : 413', $c['lsimprimeur']->status === 413);
$c['admin']->post('SettingsSave', ['maxLabelsServer' => $old['maxLabelsServer']]);
$r = $c['lsimprimeur']->post('Jobs', ['template' => $tpl, 'table' => 'ca_objects', 'ids' => [$ids['o001']], 'purpose' => 'preview', 'context' => 'editor']);
check('Jobs modèle non enregistré (aperçu) : done', ($r['data']['status'] ?? '') === 'done' && ($r['data']['purpose'] ?? '') === 'preview');

// ------------------------------------------------------------------ journal du navigateur
$c['lsimprimeur']->post('Log', ['event' => 'client.error', 'data' => ['where' => 'essai L2', 'message' => 'Erreur EXEMPLE <script>']]);
check('Log client.error : 200', $c['lsimprimeur']->status === 200);
$c['lsimprimeur']->post('Log', ['event' => 'print.browser', 'data' => ['labels' => 1]]);
check('Log print.browser en mode serveur : 400', $c['lsimprimeur']->status === 400);
$st = 200;
for ($i = 0; $i < 61 && $st !== 429; $i++) {
	$c['lsutilisateur']->post('Log', ['event' => 'client.error', 'data' => ['where' => 'essai L2 plafond', 'message' => 'appel ' . $i]]);
	$st = $c['lsutilisateur']->status;
}
check('Log : plus de 60 appels par minute -> 429', $st === 429);

// ------------------------------------------------------------------ Q-L2-1 : gabarits libres limités à la table du modèle
$cross = ['key' => 't_croise', 'definition' => ['label' => 'Croisé', 'kind' => 'template', 'template' => '<unit relativeTo="ca_entities" delimiter=" / ">^ca_entities.preferred_labels</unit>']];
$crossCaret = ['key' => 't_croise2', 'definition' => ['label' => 'Croisé 2', 'kind' => 'template', 'template' => '^ca_collections.idno']];
$own = ['key' => 't_propre', 'definition' => ['label' => 'Propre', 'kind' => 'template', 'template' => '<unit relativeTo="ca_objects.parent">^ca_objects.idno</unit> ^ca_objects.idno']];
$st0 = $c['admin']->get('Settings')['data']['allowCrossTableTemplates'] ?? null;
check('Q-L2-1 : réglage allowCrossTableTemplates désactivé par défaut', $st0 === false);
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$cross, $crossCaret, $own]]);
check('Q-L2-1 Records : relativeTo vers une autre table refusé au rendu (configure compris)', isset($r['data']['fieldErrors']['t_croise']) && str_contains((string)$r['data']['fieldErrors']['t_croise'], 'ca_entities') && ($r['data']['records'][0]['values']['t_croise'] ?? 'x') === '');
check('Q-L2-1 Records : ^autre_table refusé au rendu', isset($r['data']['fieldErrors']['t_croise2']) && ($r['data']['records'][0]['values']['t_croise2'] ?? 'x') === '');
check('Q-L2-1 Records : gabarit libre sur la table du modèle accepté', !isset($r['data']['fieldErrors']['t_propre']) && str_contains((string)($r['data']['records'][0]['values']['t_propre'] ?? ''), 'EXEMPLE.LS.001'));
$r = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [['key' => 't_ca_entities_preferred_labels', 'definition' => ['label' => 'Entité', 'kind' => 'template', 'template' => '<unit relativeTo="ca_entities" delimiter="; ">^ca_entities.preferred_labels</unit>']]]]);
check('Q-L2-1 Records : champ du catalogue par défaut vers une table liée toujours permis', !isset($r['data']['fieldErrors']['t_ca_entities_preferred_labels']), substr($c['admin']->raw, 0, 300));
$tc = $tpl;
$tc['name'] = 'EXEMPLE Q-L2-1 croisé';
$tc['fields']['t_croise'] = $cross['definition'];
$tc['elements'][0]['source'] = 't_croise';
$r = $save($c['admin'], $tc, 'user');
check('Q-L2-1 TemplateSave : gabarit libre vers une autre table -> 422 explicite (admin compris)', $c['admin']->status === 422 && str_contains($c['admin']->raw, '/template/fields/t_croise') && str_contains($c['admin']->raw, 'allowCrossTableTemplates'), substr($c['admin']->raw, 0, 300));
$c['lsconfigurateur']->post('FieldsSave', ['table' => 'ca_objects', 'type' => null, 'fields' => [['key' => 't_croise', 'enabled' => true, 'rank' => 1, 'definition' => $cross['definition']]]]);
check('Q-L2-1 FieldsSave : gabarit libre vers une autre table -> 422', $c['lsconfigurateur']->status === 422 && str_contains($c['lsconfigurateur']->raw, 'ca_entities'), substr($c['lsconfigurateur']->raw, 0, 300));
$c['lsconfigurateur']->post('FieldPreview', ['table' => 'ca_objects', 'definition' => $cross['definition']]);
check('Q-L2-1 FieldPreview : gabarit libre vers une autre table -> 422', $c['lsconfigurateur']->status === 422);
$c['lsconfigurateur']->post('SettingsSave', ['allowCrossTableTemplates' => true]);
check('Q-L2-1 SettingsSave allowCrossTableTemplates par un non-administrateur : 403', $c['lsconfigurateur']->status === 403);
$c['admin']->post('SettingsSave', ['allowCrossTableTemplates' => true]);
check('Q-L2-1 SettingsSave allowCrossTableTemplates par l\'administrateur : 200', $c['admin']->status === 200);
$r = $c['lsconfigurateur']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'fields' => [$cross]]);
check('Q-L2-1 réglage levé : gabarit croisé évalué', !isset($r['data']['fieldErrors']['t_croise']), substr($c['lsconfigurateur']->raw, 0, 300));
$r = $save($c['admin'], $tc, 'user');
$tCross = $r['data']['id'] ?? 0;
check('Q-L2-1 réglage levé : TemplateSave accepté', $c['admin']->status === 200 && $tCross > 0, substr($c['admin']->raw, 0, 300));
$c['admin']->post('SettingsSave', ['allowCrossTableTemplates' => false]);
$r2 = $c['admin']->post('Records', ['table' => 'ca_objects', 'ids' => [$ids['o001']], 'templateId' => $tCross]);
check('Q-L2-1 réglage rétabli : modèle déjà enregistré, gabarit refusé au rendu', isset($r2['data']['fieldErrors']['t_croise']), substr($c['admin']->raw, 0, 300));
foreach ((array)($c['admin']->get('Templates?table=ca_objects')['data'] ?? []) as $e) {
	if (is_array($e) && ($e['name'] ?? '') === 'EXEMPLE Q-L2-1 croisé') {
		$c['admin']->post('TemplateDelete', ['id' => $e['id'], 'revision' => $e['revision'] ?? 1]);
	}
}

// ------------------------------------------------------------------ nettoyage des modèles EXEMPLE
foreach ([$tUser => 'lsediteur', $tGroupA => 'lsgestionnaire', $tGlobal => 'lsgestionnaire'] as $id => $u) {
	$r = $c['admin']->get('Template?id=' . $id);
	if (isset($r['data']['revision'])) {
		$c['admin']->post('TemplateDelete', ['id' => $id, 'revision' => $r['data']['revision']]);
	}
}
echo "\n$count essais, $fails échec(s)\n";
exit($fails ? 1 : 0);
