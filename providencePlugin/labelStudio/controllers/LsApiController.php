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

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\ApiException;
use LabelStudio\EventLog;
use LabelStudio\FieldCatalog;
use LabelStudio\Http;
use LabelStudio\I18n;
use LabelStudio\LockException;
use LabelStudio\MigrationException;
use LabelStudio\Jobs;
use LabelStudio\Plugin;
use LabelStudio\RecordData;
use LabelStudio\Schema;
use LabelStudio\Selection;
use LabelStudio\Settings;
use LabelStudio\TemplateStore;
use LabelStudio\TemplateValidator;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;

/**
 * API JSON du plugin (CONTRAT.md § e, openapi.yaml).
 *
 * Lot L1 : Status, Migrate, EngineCheck, Settings et SettingsSave.
 * Lot L2 : catalogue (Tables, Fields, FieldsSave, FieldPreview), modèles
 * (Groups, Templates, Template, TemplateSave, TemplateDelete,
 * TemplateDuplicate), sélections et données (Selection, Records), travaux
 * PDF (Jobs, Job, JobFile, JobCancel) et journal du navigateur (Log).
 */
class LsApiController extends ActionController
{
	/** Nombre maximal de fiches d'aperçu demandées sans sélection (Records, clé sample). */
	private const MAX_SAMPLE = 50;

	/**
	 * Table des routes : méthodes, droit, schéma requis, écriture,
	 * route permise quand le moteur manque, implémentée.
	 * @var array<string, array{methods: list<string>, right: string, schema: bool, write: bool, engineFree: bool, impl: bool}>
	 */
	private const ROUTES = [
		'Status' => ['methods' => ['GET'], 'right' => 'print', 'schema' => false, 'write' => false, 'engineFree' => true, 'impl' => true],
		'EngineCheck' => ['methods' => ['POST'], 'right' => 'configure', 'schema' => false, 'write' => false, 'engineFree' => true, 'impl' => true],
		'Migrate' => ['methods' => ['POST'], 'right' => 'configure', 'schema' => false, 'write' => false, 'engineFree' => true, 'impl' => true],
		'Tables' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Fields' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'FieldsSave' => ['methods' => ['POST'], 'right' => 'configure', 'schema' => true, 'write' => true, 'engineFree' => false, 'impl' => true],
		'FieldPreview' => ['methods' => ['POST'], 'right' => 'configure', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Groups' => ['methods' => ['GET'], 'right' => 'manageShared', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Templates' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Template' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'TemplateSave' => ['methods' => ['POST'], 'right' => 'editTemplates', 'schema' => true, 'write' => true, 'engineFree' => false, 'impl' => true],
		'TemplateDelete' => ['methods' => ['POST'], 'right' => 'editTemplates', 'schema' => true, 'write' => true, 'engineFree' => false, 'impl' => true],
		'TemplateDuplicate' => ['methods' => ['POST'], 'right' => 'editTemplates', 'schema' => true, 'write' => true, 'engineFree' => false, 'impl' => true],
		'Selection' => ['methods' => ['GET', 'POST'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Records' => ['methods' => ['POST'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Jobs' => ['methods' => ['POST'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Job' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'JobFile' => ['methods' => ['GET'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'JobCancel' => ['methods' => ['POST'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Log' => ['methods' => ['POST'], 'right' => 'print', 'schema' => true, 'write' => false, 'engineFree' => false, 'impl' => true],
		'Settings' => ['methods' => ['GET'], 'right' => 'configure', 'schema' => true, 'write' => false, 'engineFree' => true, 'impl' => true],
		'SettingsSave' => ['methods' => ['POST'], 'right' => 'configure', 'schema' => true, 'write' => true, 'engineFree' => true, 'impl' => true],
	];

	/** @var array<string, mixed>|null */
	private ?array $body = null;

	// ------------------------------------------------------------------ routes
	public function Status(): void { $this->route('Status'); }
	public function EngineCheck(): void { $this->route('EngineCheck'); }
	public function Migrate(): void { $this->route('Migrate'); }
	public function Tables(): void { $this->route('Tables'); }
	public function Fields(): void { $this->route('Fields'); }
	public function FieldsSave(): void { $this->route('FieldsSave'); }
	public function FieldPreview(): void { $this->route('FieldPreview'); }
	public function Groups(): void { $this->route('Groups'); }
	public function Templates(): void { $this->route('Templates'); }
	public function Template(): void { $this->route('Template'); }
	public function TemplateSave(): void { $this->route('TemplateSave'); }
	public function TemplateDelete(): void { $this->route('TemplateDelete'); }
	public function TemplateDuplicate(): void { $this->route('TemplateDuplicate'); }
	public function Selection(): void { $this->route('Selection'); }
	public function Records(): void { $this->route('Records'); }
	public function Jobs(): void { $this->route('Jobs'); }
	public function Job(): void { $this->route('Job'); }
	public function JobFile(): void { $this->route('JobFile'); }
	public function JobCancel(): void { $this->route('JobCancel'); }
	public function Log(): void { $this->route('Log'); }
	public function Settings(): void { $this->route('Settings'); }
	public function SettingsSave(): void { $this->route('SettingsSave'); }

	/** Action inconnue : 404 au format de l'API. */
	public function __call($method, $args)
	{
		$this->send(404, Http::error('NOT_FOUND'));
	}

	// ------------------------------------------------------------------ cadre commun
	private function route(string $action): void
	{
		$this->request->isDownload(true);
		$def = self::ROUTES[$action];
		try {
			if (!Plugin::isEnabled()) {
				$this->fail('PLUGIN_DISABLED');
				return;
			}
			$user = $this->request->user ?? null;
			EventLog::setActor($user ? (int)$user->getPrimaryKey() : null, $user ? (string)$user->get('user_name') : null);
			if (!$user || !$user->getPrimaryKey()) {
				$this->fail('FORBIDDEN', null, ['requiredRight' => 'print']);
				return;
			}
			$method = strtoupper((string)$this->request->getRequestMethod());
			if (!in_array($method, $def['methods'], true)) {
				$this->response->addHeader('Allow', implode(', ', $def['methods']), true);
				$this->fail('METHOD_NOT_ALLOWED');
				return;
			}
			if ($method === 'POST') {
				$token = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
				if ($token === '' || !Http::originAllowed() || !caValidateCSRFToken($this->request, $token)) {
					$this->fail('CSRF_INVALID');
					return;
				}
				$err = null;
				$this->body = Http::readJsonBody($err);
				if ($this->body === null) {
					$this->fail((string)$err, null, $err === 'TOO_LARGE' ? ['limit' => Http::MAX_BODY] : null);
					return;
				}
			}
			$right = $def['right'];
			if ($action === 'Fields' && (string)$this->request->getParameter('mode', pString) === 'config') {
				$right = 'configure';
			}
			if (!Access::can($user, $right)) {
				if ($method === 'POST') {
					EventLog::sys('access.denied', 'Accès refusé à ' . $action, ['action' => $action, 'required_right' => $right]);
				}
				$this->fail('FORBIDDEN', null, ['requiredRight' => $right]);
				return;
			}
			// ordre de priorité : plugin désactivé, moteur, schéma (§ i.2)
			if (!$def['engineFree']) {
				$engine = Engine::state();
				if ($engine['state'] !== 'ok') {
					$this->fail('ENGINE_UNAVAILABLE', null, ['state' => $engine['state']]);
					return;
				}
			}
			if ($def['schema']) {
				$schema = Schema::state();
				$code = match ($schema['state']) {
					'absent', 'error' => 'NOT_INSTALLED',
					'outdated' => 'SCHEMA_OUTDATED',
					'newer' => $def['write'] ? 'SCHEMA_NEWER' : null,
					default => null,
				};
				if ($code !== null) {
					$this->fail($code);
					return;
				}
			}
			if (!$def['impl']) {
				$this->fail('NOT_IMPLEMENTED');
				return;
			}
			$this->{'do' . $action}($user);
		} catch (ApiException $e) {
			if ($e->apiCode === 'FORBIDDEN' && $this->request->getRequestMethod() === 'POST') {
				EventLog::sys('access.denied', 'Accès refusé à ' . $action, ['action' => $action, 'required_right' => $e->details['requiredRight'] ?? null]);
			}
			$this->fail($e->apiCode, $e->apiMessage(), $e->details);
		} catch (\Throwable $e) {
			EventLog::err('api.error', 'Exception dans ' . $action, [
				'action' => $action, 'error' => $e->getMessage(), 'file' => basename($e->getFile()), 'line' => $e->getLine(),
			]);
			$this->fail('INTERNAL_ERROR');
		}
	}

	private function fail(string $code, ?string $message = null, ?array $details = null): void
	{
		$this->send(Http::STATUS[$code] ?? 500, Http::error($code, $message, $details));
	}

	/** @param array<string, mixed> $payload */
	private function send(int $status, array $payload): void
	{
		$this->request->isDownload(true);
		$this->response->setHTTPResponseCode($status, Http::reason($status));
		$this->response->addHeader('Content-Type', 'application/json; charset=utf-8', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		$this->response->addContent(Http::encode($payload));
	}

	// ------------------------------------------------------------------ implémentations L1

	/** Status d'openapi.yaml. @return array<string, mixed> */
	public static function statusData(\RequestHTTP $request, ?\ca_users $user): array
	{
		$rights = Access::rights($user);
		$engine = Engine::state();
		$settings = Settings::all();
		return [
			'pluginVersion' => Plugin::VERSION,
			'schema' => Schema::state(),
			'engine' => Engine::publicView($engine, $rights['configure']),
			'providence' => [
				'version' => defined('__CollectiveAccess__') ? (string)__CollectiveAccess__ : '',
				'schemaRevision' => defined('__CollectiveAccess_Schema_Rev__') ? (int)__CollectiveAccess_Schema_Rev__ : 0,
				'php' => PHP_VERSION,
			],
			'user' => Access::userInfo($user),
			'rights' => $rights,
			'csrfToken' => caGenerateCSRFToken($request),
			'settings' => Settings::publicSettings(),
			'limits' => [
				'recordsPerRequest' => 1000,
				'maxSelection' => (int)$settings['maxSelection'],
				'maxLabelsServer' => (int)$settings['maxLabelsServer'],
				'maxPagesServer' => (int)$settings['maxPagesServer'],
				'templateMaxBytes' => 5242880,
				'imageMaxBytes' => 204800,
			],
		];
	}

	private function doStatus(\ca_users $user): void
	{
		$this->send(200, Http::ok(self::statusData($this->request, $user)));
	}

	private function doEngineCheck(\ca_users $user): void
	{
		$this->send(200, Http::ok(Engine::checkOnDemand()));
	}

	private function doMigrate(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$extra = array_diff(array_keys($body), ['target']);
		if (!isset($body['target']) || !is_int($body['target']) || $body['target'] < 1 || $extra) {
			$this->fail('BAD_REQUEST', 'Paramètre target (entier, version visée) attendu.');
			return;
		}
		$latest = Schema::latest();
		if ($body['target'] !== $latest) {
			$this->fail('CONFLICT', sprintf('La version visée (%d) ne correspond pas à la dernière migration livrée (%d). Rechargez la page.', $body['target'], $latest), ['latest' => $latest]);
			return;
		}
		try {
			$res = Schema::migrate($latest, (int)$user->getPrimaryKey());
		} catch (LockException $e) {
			$this->fail('CONFLICT', I18n::t('error.CONFLICT_MIGRATE'));
			return;
		} catch (MigrationException $e) {
			$this->fail('INTERNAL_ERROR', 'Échec de la mise à jour des tables : ' . $e->getMessage());
			return;
		}
		$this->send(200, Http::ok($res));
	}

	private function doSettings(\ca_users $user): void
	{
		$this->send(200, Http::ok(Settings::all()));
	}

	private function doSettingsSave(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$values = (isset($body['settings']) && is_array($body['settings'])) ? $body['settings'] : $body;
		if (array_key_exists('allowCrossTableTemplates', $values) && !Access::isAdministrator($user)) {
			// Q-L2-1 : réglage d'administration
			$this->fail('FORBIDDEN', 'Seul un administrateur peut autoriser les gabarits libres à lire d\'autres tables.', ['requiredRight' => 'administrator']);
			return;
		}
		$errors = [];
		foreach ($values as $key => $value) {
			$errors = array_merge($errors, Settings::validate((string)$key, $value));
		}
		if ($errors) {
			$this->fail('VALIDATION_FAILED', null, ['errors' => $errors]);
			return;
		}
		$changed = Settings::save($values, (int)$user->getPrimaryKey());
		if ($changed) {
			EventLog::sys('config.settings', 'Réglages de labelstudio modifiés', ['keys' => $changed]);
		}
		if (in_array('wkhtmltopdfPath', $changed, true)) {
			Engine::reset();
			Engine::check(true);
		}
		$this->send(200, Http::ok(Settings::all()));
	}

	// ------------------------------------------------------------------ implémentations L2 : utilitaires

	/** Table active donnée en paramètre (GET) ou dans le corps, sinon BAD_REQUEST. */
	private function tableParam(mixed $value): string
	{
		if (!is_string($value) || !FieldCatalog::isActiveTable($value)) {
			throw new ApiException('BAD_REQUEST', 'Table absente ou non prise en charge.');
		}
		return $value;
	}

	private function getString(string $name): string
	{
		return trim((string)$this->request->getParameter($name, pString));
	}

	private function getInt(string $name, ?int $default = null): ?int
	{
		$v = $this->getString($name);
		if ($v === '') {
			return $default;
		}
		if (!preg_match('/^-?[0-9]{1,10}$/', $v)) {
			throw new ApiException('BAD_REQUEST', 'Paramètre ' . $name . ' : entier attendu.');
		}
		return (int)$v;
	}

	/** @param list<string> $allowed */
	private function checkKeys(array $body, array $allowed): void
	{
		$extra = array_diff(array_keys($body), $allowed);
		if ($extra) {
			throw new ApiException('BAD_REQUEST', 'Propriétés inconnues : ' . implode(', ', $extra) . '.');
		}
	}

	// ------------------------------------------------------------------ catalogue

	private function doTables(\ca_users $user): void
	{
		$this->send(200, Http::ok(FieldCatalog::tablesFor($user)));
	}

	private function doFields(\ca_users $user): void
	{
		$table = $this->tableParam($this->getString('table'));
		$type = $this->getString('type');
		$type = $type === '' ? null : $type;
		if ($type !== null && FieldCatalog::typeIdForCode($table, $type) === null) {
			throw new ApiException('BAD_REQUEST', 'Type inconnu pour ' . $table . '.');
		}
		$mode = $this->getString('mode') ?: 'editor';
		if (!in_array($mode, ['editor', 'config'], true)) {
			throw new ApiException('BAD_REQUEST', 'mode : editor ou config.');
		}
		$fields = $mode === 'config' ? FieldCatalog::merged($table, $type) : FieldCatalog::forEditor($user, $table, $type);
		$this->send(200, Http::ok(['table' => $table, 'type' => $type, 'fields' => $fields]));
	}

	private function doFieldsSave(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['table', 'type', 'fields']);
		$table = $this->tableParam($body['table'] ?? null);
		if (!array_key_exists('type', $body) || !(is_string($body['type']) || $body['type'] === null) || !is_array($body['fields'] ?? null)) {
			throw new ApiException('BAD_REQUEST', 'table, type (code ou null) et fields attendus.');
		}
		$type = ($body['type'] === '' ? null : $body['type']);
		$errors = FieldCatalog::save($table, $type, array_values($body['fields']), (int)$user->getPrimaryKey());
		if ($errors) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => $errors]);
		}
		$merged = FieldCatalog::merged($table, $type);
		$enabled = count(array_filter($body['fields'], static fn ($f): bool => !empty($f['enabled'])));
		$custom = count(array_filter($merged, static fn (array $f): bool => $f['source'] === 'custom' && ($f['typeCode'] ?? null) === $type));
		EventLog::sys('config.fields', sprintf('Champs de %s (%s) enregistrés', $table, $type ?? 'tous les types'), [
			'table' => $table, 'type' => $type, 'enabled' => $enabled, 'disabled' => count($body['fields']) - $enabled, 'custom' => $custom,
		]);
		$this->send(200, Http::ok(['fields' => $merged]));
	}

	private function doFieldPreview(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['table', 'definition', 'id']);
		$table = $this->tableParam($body['table'] ?? null);
		$def = $body['definition'] ?? null;
		if (!is_array($def)) {
			throw new ApiException('BAD_REQUEST', 'definition attendue.');
		}
		$errors = TemplateValidator::validateFieldDef($def, '/definition');
		if ($errors) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => $errors]);
		}
		if (($def['kind'] ?? '') === 'bundle' && strpos((string)$def['bundle'], $table . '.') !== 0) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/definition/bundle', 'message' => 'Le chemin doit commencer par ' . $table . '.']]]);
		}
		if (($msg = FieldCatalog::freeTemplateRefusal($table, $def)) !== null) {
			throw new ApiException('VALIDATION_FAILED', $msg, ['errors' => [['path' => '/definition/template', 'message' => $msg]]]);
		}
		if (isset($body['id'])) {
			if (!is_int($body['id'])) {
				throw new ApiException('BAD_REQUEST', 'id entier attendu.');
			}
			$id = $body['id'];
		} else {
			$id = $this->lastReadableRecord($user, $table);
		}
		$key = ($def['kind'] === 'bundle') ? (string)$def['bundle'] : 't_essai';
		$res = $id ? RecordData::fetch($user, $table, [$id], [$key => $def]) : ['records' => []];
		if (!$res['records']) {
			throw new ApiException('NOT_FOUND', 'Fiche d\'essai introuvable.');
		}
		$rec = $res['records'][0];
		$this->send(200, Http::ok(['id' => $rec['id'], 'title' => $rec['title'], 'value' => (string)(((array)$rec['values'])[$key] ?? '')]));
	}

	/** Dernière fiche modifiée de la table et lisible par l'utilisateur (journal des modifications, puis plus grand identifiant). */
	private function lastReadableRecord(\ca_users $user, string $table): ?int
	{
		$db = Schema::db();
		$candidates = [];
		$res = $db->query('SELECT logged_row_id FROM ca_change_log WHERE logged_table_num = ? ORDER BY log_id DESC LIMIT 200', [(int)\Datamodel::getTableNum($table)]);
		while ($res && $res->nextRow()) {
			$candidates[] = (int)$res->get('logged_row_id');
		}
		$t = \Datamodel::getInstanceByTableName($table, true);
		$res = $db->query('SELECT ' . $t->primaryKey() . ' AS id FROM ' . $table . ($t->hasField('deleted') ? ' WHERE deleted = 0' : '') . ' ORDER BY ' . $t->primaryKey() . ' DESC LIMIT 200');
		while ($res && $res->nextRow()) {
			$candidates[] = (int)$res->get('id');
		}
		[$ok] = Access::filterReadable($user, $table, array_values(array_unique($candidates)));
		return $ok[0] ?? null;
	}

	/**
	 * Premières fiches de la table (ordre de création) lisibles par l'utilisateur.
	 * @return list<int>
	 */
	private function firstReadableRecords(\ca_users $user, string $table, int $count): array
	{
		$t = \Datamodel::getInstanceByTableName($table, true);
		$pk = $t->primaryKey();
		$candidates = [];
		$res = Schema::db()->query('SELECT ' . $pk . ' AS id FROM ' . $table . ($t->hasField('deleted') ? ' WHERE deleted = 0' : '') . ' ORDER BY ' . $pk . ' ASC LIMIT 200');
		while ($res && $res->nextRow()) {
			$candidates[] = (int)$res->get('id');
		}
		[$ok] = Access::filterReadable($user, $table, $candidates);
		return array_slice(array_values($ok), 0, $count);
	}

	// ------------------------------------------------------------------ modèles

	private function doGroups(\ca_users $user): void
	{
		$this->send(200, Http::ok(TemplateStore::groupsFor($user)));
	}

	private function doTemplates(\ca_users $user): void
	{
		$table = $this->getString('table');
		if ($table !== '') {
			$this->tableParam($table);
		}
		$scope = $this->getString('scope');
		if ($scope !== '' && !in_array($scope, ['user', 'group', 'global'], true)) {
			throw new ApiException('BAD_REQUEST', 'scope : user, group ou global.');
		}
		$q = $this->getString('q');
		if (mb_strlen($q) > 100) {
			throw new ApiException('BAD_REQUEST', 'q : 100 caractères au plus.');
		}
		$offset = $this->getInt('offset', 0);
		$limit = $this->getInt('limit', TemplateStore::LIST_DEFAULT);
		if ($offset < 0 || $limit < 1 || $limit > TemplateStore::LIST_MAX) {
			throw new ApiException('BAD_REQUEST', 'offset >= 0 et limit entre 1 et 500.');
		}
		$types = $this->getString('types');
		[$list, $total] = TemplateStore::listVisible($user, [
			'table' => $table, 'scope' => $scope, 'q' => $q, 'withJson' => $this->getString('withJson') === '1',
			'types' => $types !== '' ? array_map('trim', explode(',', $types)) : [], 'offset' => $offset, 'limit' => $limit,
		]);
		$this->send(200, Http::ok($list, ['total' => $total, 'offset' => $offset, 'limit' => $limit]));
	}

	private function doTemplate(\ca_users $user): void
	{
		$id = $this->getInt('id');
		if ($id === null) {
			throw new ApiException('BAD_REQUEST', 'id attendu.');
		}
		$row = TemplateStore::getVisible($user, $id);
		$this->send(200, Http::ok(TemplateStore::toApi($user, $row, true)));
	}

	private function doTemplateSave(\ca_users $user): void
	{
		$body = $this->body ?? [];
		if (!array_key_exists('template', $body)) {
			throw new ApiException('BAD_REQUEST', 'template attendu.');
		}
		$this->send(200, Http::ok(TemplateStore::save($user, $body, Http::rawBodyProperty('template'))));
	}

	private function doTemplateDelete(\ca_users $user): void
	{
		$this->send(200, Http::ok(['id' => TemplateStore::delete($user, $this->body ?? [])]));
	}

	private function doTemplateDuplicate(\ca_users $user): void
	{
		$this->send(200, Http::ok(TemplateStore::duplicate($user, $this->body ?? [])));
	}

	// ------------------------------------------------------------------ sélections et données

	private function doSelection(\ca_users $user): void
	{
		if (strtoupper((string)$this->request->getRequestMethod()) === 'GET') {
			$this->send(200, Http::ok(Selection::get($user, $this->getString('sel'))));
			return;
		}
		$this->send(200, Http::ok(Selection::create($user, $this->body ?? [], $this->request)));
	}

	/**
	 * Champs demandés (templateId ou fields), autorisés selon § e.6.
	 * @return array{0: array<string, array<string, mixed>>, 1: array<string, string>, 2: array<string, mixed>|null}
	 */
	private function requestedFields(\ca_users $user, string $table, array $body): array
	{
		if (isset($body['templateId']) && isset($body['fields'])) {
			throw new ApiException('BAD_REQUEST', 'templateId et fields sont exclusifs.');
		}
		if (isset($body['templateId'])) {
			if (!is_int($body['templateId'])) {
				throw new ApiException('BAD_REQUEST', 'templateId entier attendu.');
			}
			$row = TemplateStore::getVisible($user, $body['templateId']);
			if ((int)$row['table_num'] !== (int)\Datamodel::getTableNum($table)) {
				throw new ApiException('BAD_REQUEST', 'Le modèle porte sur une autre table.');
			}
			$fields = TemplateStore::fieldsOf($row);
			[$ok, $errors] = RecordData::authorize($user, $table, $fields, $fields);
			return [$ok, $errors, $row];
		}
		$list = $body['fields'] ?? [];
		if (!is_array($list) || count($list) > RecordData::MAX_FIELDS) {
			throw new ApiException(is_array($list) ? 'TOO_LARGE' : 'BAD_REQUEST', 'fields : 200 champs au plus.', ['limit' => RecordData::MAX_FIELDS]);
		}
		$catalog = [];
		foreach (FieldCatalog::merged($table, null) as $f) {
			$catalog[$f['key']] = FieldCatalog::definitionOf($f);
		}
		$fields = [];
		$errors = [];
		foreach ($list as $i => $item) {
			$key = is_array($item) ? ($item['key'] ?? null) : null;
			if (!is_string($key) || !preg_match('/^(ca_[a-z_]+(\.[A-Za-z0-9_]+){1,4}|t_[a-z0-9_]{1,80})$/', $key)) {
				throw new ApiException('BAD_REQUEST', 'fields/' . $i . ' : clé de champ invalide.');
			}
			$def = $item['definition'] ?? null;
			if ($def === null) {
				if (!isset($catalog[$key])) {
					// champ d'un type particulier : recherche dans tous les types
					foreach (FieldCatalog::typeRows($table) as $tr) {
						foreach (FieldCatalog::merged($table, $tr['idno']) as $f) {
							$catalog[$f['key']] ??= FieldCatalog::definitionOf($f);
						}
					}
				}
				if (!isset($catalog[$key])) {
					$errors[$key] = 'Champ inconnu du catalogue.';
					continue;
				}
				$def = $catalog[$key];
			} elseif (!is_array($def) || TemplateValidator::validateFieldDef($def, '/fields/' . $i . '/definition')) {
				$errors[$key] = 'Définition non conforme au schéma.';
				continue;
			}
			$fields[$key] = $def;
		}
		[$ok, $authErrors] = RecordData::authorize($user, $table, $fields, null);
		return [$ok, $errors + $authErrors, null];
	}

	private function doRecords(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['table', 'ids', 'sample', 'templateId', 'fields']);
		$table = $this->tableParam($body['table'] ?? null);
		if (isset($body['sample'])) {
			// fiches d'aperçu de l'éditeur, sans sélection : les premières fiches lisibles de la table
			if (isset($body['ids']) || !is_int($body['sample']) || $body['sample'] < 1 || $body['sample'] > self::MAX_SAMPLE) {
				throw new ApiException('BAD_REQUEST', 'sample : entier de 1 à ' . self::MAX_SAMPLE . ', sans ids.');
			}
			$ids = $this->firstReadableRecords($user, $table, $body['sample']);
			if (!$ids) {
				[, $fieldErrors] = $this->requestedFields($user, $table, $body);
				$this->send(200, Http::ok([
					'table' => $table, 'records' => [], 'denied' => [], 'missing' => [],
					'fieldErrors' => $fieldErrors ?: new \stdClass(),
				]));
				return;
			}
		} else {
			$ids = $body['ids'] ?? null;
		}
		if (!is_array($ids) || !$ids) {
			throw new ApiException('BAD_REQUEST', 'ids (liste non vide) ou sample attendu.');
		}
		if (count($ids) > RecordData::MAX_IDS) {
			throw new ApiException('TOO_LARGE', 'Au plus 1 000 fiches par paquet.', ['limit' => RecordData::MAX_IDS]);
		}
		foreach ($ids as $v) {
			if (!is_int($v)) {
				throw new ApiException('BAD_REQUEST', 'ids : entiers attendus.');
			}
		}
		[$fields, $fieldErrors] = $this->requestedFields($user, $table, $body);
		$res = RecordData::fetch($user, $table, $ids, $fields);
		foreach ($res['records'] as &$rec) {
			$vals = (array)$rec['values'];
			foreach ($fieldErrors as $k => $msg) {
				$vals[$k] = '';
			}
			$rec['values'] = $vals ?: new \stdClass();
		}
		unset($rec);
		$this->send(200, Http::ok([
			'table' => $table, 'records' => $res['records'], 'denied' => $res['denied'], 'missing' => $res['missing'],
			'fieldErrors' => $fieldErrors ?: new \stdClass(),
		]));
	}

	// ------------------------------------------------------------------ travaux PDF

	private function doJobs(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['templateId', 'revision', 'template', 'table', 'sel', 'ids', 'sheet', 'inputs', 'fileName', 'mode', 'purpose', 'device', 'context']);
		Jobs::housekeeping();
		$table = $this->tableParam($body['table'] ?? null);
		$ids = $body['ids'] ?? null;
		if (!is_array($ids) || !$ids) {
			throw new ApiException('BAD_REQUEST', 'ids (liste non vide) attendu.');
		}
		if (count($ids) > Selection::MAX_IDS_REQUEST) {
			throw new ApiException('TOO_LARGE', 'Plus de 20 000 fiches.', ['limit' => Selection::MAX_IDS_REQUEST]);
		}
		foreach ($ids as $v) {
			if (!is_int($v)) {
				throw new ApiException('BAD_REQUEST', 'ids : entiers attendus.');
			}
		}
		$purpose = $body['purpose'] ?? 'print';
		if (!in_array($purpose, ['print', 'preview'], true) || (($body['mode'] ?? 'filled') !== 'filled')) {
			throw new ApiException('BAD_REQUEST', 'purpose (print, preview) ou mode invalide.');
		}
		foreach (['device' => ['desktop', 'tablet'], 'context' => ['record', 'ids', 'set', 'find', 'editor', 'file']] as $k => $allowed) {
			if (isset($body[$k]) && !in_array($body[$k], $allowed, true)) {
				throw new ApiException('BAD_REQUEST', $k . ' invalide.');
			}
		}
		if (isset($body['sel']) && $body['sel'] !== null && (!is_string($body['sel']) || !preg_match('/^[0-9a-f]{32}$/', $body['sel']))) {
			throw new ApiException('BAD_REQUEST', 'sel invalide.');
		}
		// modèle : enregistré et visible, ou fourni (non enregistré)
		$templateId = $body['templateId'] ?? null;
		$row = null;
		if ($templateId !== null) {
			if (!is_int($templateId)) {
				throw new ApiException('BAD_REQUEST', 'templateId entier attendu.');
			}
			$row = TemplateStore::getVisible($user, $templateId);
			if (isset($body['revision']) && $body['revision'] !== (int)$row['revision']) {
				throw new ApiException('CONFLICT', 'Le modèle a été modifié depuis l\'aperçu.', ['revision' => (int)$row['revision']]);
			}
			$template = json_decode((string)$row['json'], true);
			$fields = TemplateStore::fieldsOf($row);
			[$okFields, $fieldErrors] = RecordData::authorize($user, $table, $fields, $fields);
		} else {
			$obj = Http::rawBodyProperty('template');
			if (!$obj instanceof \stdClass) {
				throw new ApiException('BAD_REQUEST', 'templateId ou template attendu.');
			}
			$obj = TemplateValidator::upgrade($obj);
			$errors = TemplateValidator::validate($obj);
			if ($errors) {
				throw new ApiException('VALIDATION_FAILED', null, ['errors' => array_map(static fn (array $e): array => ['path' => $e['path'], 'message' => $e['message']], $errors)]);
			}
			$template = json_decode((string)json_encode($obj), true);
			$fields = (array)($template['fields'] ?? []);
			[$okFields, $fieldErrors] = RecordData::authorize($user, $table, $fields, null);
		}
		if (($template['table'] ?? null) !== $table) {
			throw new ApiException('BAD_REQUEST', 'Le modèle porte sur une autre table.');
		}
		// planche effective : modèle, puis choix d'impression
		$sheet = (array)($template['sheet'] ?? []);
		$choices = $body['sheet'] ?? [];
		if (!is_array($choices)) {
			throw new ApiException('BAD_REQUEST', 'sheet : objet attendu.');
		}
		$this->checkKeys($choices, ['copies', 'start', 'fill', 'paper', 'orientation']);
		if (isset($choices['copies']) && (!is_int($choices['copies']) || $choices['copies'] < 1 || $choices['copies'] > 999)) {
			throw new ApiException('BAD_REQUEST', 'copies : 1 à 999.');
		}
		if (isset($choices['start']) && (!is_int($choices['start']) || $choices['start'] < 0)) {
			throw new ApiException('BAD_REQUEST', 'start : entier positif.');
		}
		if (isset($choices['fill']) && !in_array($choices['fill'], ['successive', 'page'], true)) {
			throw new ApiException('BAD_REQUEST', 'fill : successive ou page.');
		}
		foreach (['copies', 'start', 'fill'] as $k) {
			if (isset($choices[$k])) {
				$sheet[$k] = $choices[$k];
			}
		}
		if (!empty($sheet['allowPaperChange'])) {
			if (isset($choices['paper']) && in_array($choices['paper'], ['A5', 'A4', 'A3', 'custom'], true)) {
				$sheet['paper'] = $choices['paper'];
			}
			if (isset($choices['orientation']) && in_array($choices['orientation'], ['portrait', 'landscape'], true)) {
				$sheet['orientation'] = $choices['orientation'];
			}
		}
		$inputs = $body['inputs'] ?? [];
		if (!is_array($inputs)) {
			throw new ApiException('BAD_REQUEST', 'inputs : objet attendu.');
		}
		foreach ($inputs as $k => $v) {
			if (!is_string($v) || mb_strlen($v) > 2000) {
				throw new ApiException('BAD_REQUEST', 'inputs : textes de 2 000 caractères au plus.');
			}
		}
		// quotas (§ i.5) sur le nombre de fiches demandées
		$grid = SheetGrid::count($sheet, (array)($template['label'] ?? []), count($ids));
		$maxLabels = (int)Settings::get('maxLabelsServer');
		$maxPages = (int)Settings::get('maxPagesServer');
		if ($purpose === 'print' && ($grid['labels'] > $maxLabels || $grid['pages'] > $maxPages)) {
			throw new ApiException('TOO_LARGE', sprintf('Document trop volumineux : %d étiquettes, %d pages (plafonds : %d étiquettes, %d pages).', $grid['labels'], $grid['pages'], $maxLabels, $maxPages),
				['limit' => $grid['labels'] > $maxLabels ? $maxLabels : $maxPages]);
		}
		$request = [
			'template' => $template, 'sheet' => $sheet, 'ids' => array_values($ids), 'inputs' => $inputs,
			'today' => self::formatToday((string)Settings::get('dateFormat')),
			'table' => $table, 'context' => $body['context'] ?? null, 'device' => $body['device'] ?? null,
			'revision' => $row ? (int)$row['revision'] : null,
			'set_id' => null, 'fields' => $okFields, 'emptyFields' => array_keys($fieldErrors),
		];
		if (isset($body['sel']) && is_string($body['sel'])) {
			$selRow = Selection::row($body['sel']);
			if ($selRow && (int)$selRow['user_id'] === (int)$user->getPrimaryKey() && $selRow['set_id'] !== null) {
				$request['set_id'] = (int)$selRow['set_id'];
			}
		}
		$name = (string)($row['name'] ?? ($template['name'] ?? 'labelstudio'));
		$key = Jobs::create($request, (int)$user->getPrimaryKey(), $row ? (int)$row['template_id'] : null, $name,
			(int)\Datamodel::getTableNum($table), isset($body['sel']) && is_string($body['sel']) ? $body['sel'] : null, $purpose);
		$sync = $purpose === 'preview' || $grid['pages'] <= (int)Settings::get('syncMaxPages') || !function_exists('fastcgi_finish_request');
		if ($sync) {
			Jobs::runQueue();
			$this->send(200, Http::ok(Jobs::toApi((array)Jobs::row($key)), $fieldErrors ? ['fieldErrors' => $fieldErrors] : null));
			return;
		}
		register_shutdown_function([Jobs::class, 'continueInBackground']);
		$this->send(202, Http::ok(Jobs::toApi((array)Jobs::row($key)), $fieldErrors ? ['fieldErrors' => $fieldErrors] : null));
	}

	/** Date du jour au format du réglage dateFormat (dd, MM, yyyy, yy). */
	public static function formatToday(string $format): string
	{
		return strtr($format, ['yyyy' => date('Y'), 'yy' => date('y'), 'MM' => date('m'), 'dd' => date('d')]);
	}

	/** Travail de l'utilisateur, sinon NOT_FOUND. @return array<string, mixed> */
	private function ownJob(\ca_users $user, string $key): array
	{
		$row = Jobs::row($key);
		if (!$row || (int)$row['user_id'] !== (int)$user->getPrimaryKey()) {
			throw new ApiException('NOT_FOUND', 'Travail introuvable.');
		}
		return $row;
	}

	private function doJob(\ca_users $user): void
	{
		$key = $this->getString('id') ?: $this->getString('job');
		$this->send(200, Http::ok(Jobs::toApi($this->ownJob($user, $key))));
	}

	private function doJobFile(\ca_users $user): void
	{
		$key = $this->getString('id') ?: $this->getString('job');
		$row = $this->ownJob($user, $key);
		if (in_array($row['status'], ['queued', 'running'], true)) {
			throw new ApiException('JOB_NOT_READY');
		}
		$path = (string)($row['file_path'] ?? '');
		if ($row['status'] !== 'done' || $path === '' || !is_file($path) || ($row['expires_on'] !== null && (int)$row['expires_on'] < time())) {
			throw new ApiException($row['status'] === 'done' || $row['status'] === 'expired' ? 'JOB_EXPIRED' : 'NOT_FOUND');
		}
		$disposition = $this->getString('disposition') === 'inline' ? 'inline' : 'attachment';
		$name = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)$row['file_name']) ?: 'etiquettes.pdf';
		$this->request->isDownload(true);
		$this->response->setHTTPResponseCode(200, 'OK');
		$this->response->addHeader('Content-Type', 'application/pdf', true);
		$this->response->addHeader('Content-Disposition', $disposition . '; filename="' . $name . '"', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		$this->response->addHeader('X-Content-Type-Options', 'nosniff', true);
		$this->response->addContent((string)file_get_contents($path));
	}

	private function doJobCancel(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['id']);
		$row = $this->ownJob($user, is_string($body['id'] ?? null) ? $body['id'] : '');
		Jobs::cancel((string)$row['job_key'], (int)$user->getPrimaryKey());
		$this->send(200, Http::ok(Jobs::toApi((array)Jobs::row((string)$row['job_key']))));
	}

	// ------------------------------------------------------------------ journal du navigateur

	private function doLog(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['event', 'data']);
		$event = $body['event'] ?? null;
		$data = $body['data'] ?? null;
		if (!in_array($event, ['print.browser', 'client.error'], true) || !is_array($data)) {
			throw new ApiException('BAD_REQUEST', 'event (print.browser, client.error) et data attendus.');
		}
		if ($event === 'print.browser' && Settings::get('singlePageEngine') !== 'browser') {
			throw new ApiException('BAD_REQUEST', 'print.browser n\'est admis que si singlePageEngine vaut browser.');
		}
		$this->checkKeys($data, ['templateId', 'templateName', 'table', 'sel', 'context', 'setId', 'records', 'labels', 'pages', 'copies', 'durationMs', 'device', 'message', 'where']);
		// au plus 60 appels par minute et par utilisateur (cache du plugin, aucune variable de session)
		$bucket = 'log_rate_' . (int)$user->getPrimaryKey() . '_' . (int)floor(time() / 60);
		$count = (int)(\CompositeCache::fetch($bucket, 'labelstudio') ?: 0) + 1;
		\CompositeCache::save($bucket, $count, 'labelstudio', 120);
		if ($count > 60) {
			$this->response->addHeader('Retry-After', (string)(60 - time() % 60), true);
			throw new ApiException('RATE_LIMITED', 'Trop d\'événements, réessayez dans une minute.', ['retryAfter' => 60 - time() % 60]);
		}
		$str = static fn ($v, int $max): ?string => is_string($v) ? mb_substr($v, 0, $max) : null;
		$int = static fn ($v): ?int => is_int($v) ? $v : null;
		if ($event === 'client.error') {
			EventLog::err('client.error', 'Erreur dans le navigateur : ' . ($str($data['message'] ?? null, 300) ?? '?'), [
				'where' => $str($data['where'] ?? null, 200), 'message' => $str($data['message'] ?? null, 1000),
			]);
		} else {
			$templateName = $str($data['templateName'] ?? null, 255);
			if (isset($data['templateId']) && is_int($data['templateId'])) {
				$r = TemplateStore::row($data['templateId']);
				if ($r && TemplateStore::isVisible($user, $r)) {
					$templateName = (string)$r['name'];
				}
			}
			$table = isset($data['table']) && is_string($data['table']) && FieldCatalog::isKnownTable($data['table']) ? $data['table'] : null;
			EventLog::sys('print.browser', sprintf('%s a imprimé %d étiquettes dans le navigateur (%s, modèle « %s »)',
				(string)$user->get('user_name'), (int)($int($data['labels'] ?? null) ?? 0), $table ?? '?', $templateName ?? '?'), [
				'template_id' => $int($data['templateId'] ?? null), 'template' => $templateName, 'table' => $table,
				'context' => $str($data['context'] ?? null, 20), 'set_id' => $int($data['setId'] ?? null),
				'records' => $int($data['records'] ?? null), 'labels' => $int($data['labels'] ?? null), 'pages' => $int($data['pages'] ?? null),
				'copies' => $int($data['copies'] ?? null), 'device' => $str($data['device'] ?? null, 20), 'duration_ms' => $int($data['durationMs'] ?? null),
				'mode' => 'browser',
			]);
		}
		$this->send(200, Http::ok(['logged' => true]));
	}
}
