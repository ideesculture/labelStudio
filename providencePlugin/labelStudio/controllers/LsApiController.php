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

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Access;
use LabelStudio\ApiException;
use LabelStudio\EventLog;
use LabelStudio\Exposure;
use LabelStudio\FieldCatalog;
use LabelStudio\Http;
use LabelStudio\I18n;
use LabelStudio\LockException;
use LabelStudio\MigrationException;
use LabelStudio\Jobs;
use LabelStudio\Plugin;
use LabelStudio\RateLimit;
use LabelStudio\RecordData;
use LabelStudio\Schema;
use LabelStudio\Selection;
use LabelStudio\Settings;
use LabelStudio\TemplateStore;
use LabelStudio\TemplateValidator;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;

/**
 * JSON API of the plugin (CONTRAT.md § e, openapi.yaml).
 *
 * Batch L1: Status, Migrate, EngineCheck, Settings and SettingsSave.
 * Batch L2: catalogue (Tables, Fields, FieldsSave, FieldPreview), templates
 * (Groups, Templates, Template, TemplateSave, TemplateDelete,
 * TemplateDuplicate), selections and data (Selection, Records), PDF jobs
 * (Jobs, Job, JobFile, JobCancel) and browser log (Log).
 */
class LsApiController extends ActionController
{
	/** Maximum number of preview records requested without a selection (Records, sample key). */
	private const MAX_SAMPLE = 50;

	/**
	 * POST actions that read many records, limited per user and per minute
	 * (security plan 1.6): max_reads_per_minute of conf/labelstudio.conf, one
	 * counter per action.
	 */
	private const READ_LIMITED = ['Records', 'Selection', 'FieldPreview'];

	/** Default limits of conf/labelstudio.conf (security plan 1.6): [default, min, max]. */
	public const QUOTAS = [
		'max_reads_per_minute' => [120, 10, 6000],
		'max_active_jobs_per_user' => [3, 1, 50],
		'max_jobs_per_minute' => [20, 1, 600],
	];

	/** Calls of the browser log accepted per user and per minute. */
	private const LOG_PER_MINUTE = 60;

	/** Seconds suggested to a user whose PDF jobs fill the quota. */
	private const ACTIVE_JOBS_RETRY = 15;

	/**
	 * Route table: methods, right, schema required, write access,
	 * route allowed when the engine is missing, implemented.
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

	/** True once the CSRF token of a POST has been accepted (and so spent, on recent Providence versions). */
	private bool $csrfAccepted = false;

	/** New CSRF token of the answer, generated once per request. */
	private ?string $renewedToken = null;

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

	/** Unknown action: 404 in the API format. */
	public function __call($method, $args)
	{
		$this->send(404, Http::error('NOT_FOUND'));
	}

	// ------------------------------------------------------------------ common frame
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
			if (Http::hasArrayParam($this->request)) {
				// before any reading of the parameters by the core (see Http::hasArrayParam)
				$this->fail('BAD_REQUEST');
				return;
			}
			$method = strtoupper((string)$this->request->getRequestMethod());
			if (!in_array($method, $def['methods'], true)) {
				$this->response->addHeader('Allow', implode(', ', $def['methods']), true);
				$this->fail('METHOD_NOT_ALLOWED');
				return;
			}
			if ($method === 'POST') {
				// security plan 2.5: a body declared as JSON, checked before the CSRF token. The order matters: the
				// core accepts a token once (caValidateCSRFToken records it as used), and a request refused here
				// never spends it, so the client may send it again with the right type. Nothing is read or done.
				if (!Http::isJsonContentType()) {
					$this->fail('UNSUPPORTED_MEDIA_TYPE');
					return;
				}
				$token = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
				// refused before any effect and before the body is read; no new token in the answer. A request that
				// the browser marks as coming from another site, or from another origin, is refused before the token
				// is checked (and so spent)
				if ($token === '' || Http::crossSiteFetch() || !Http::originAllowed() || caValidateCSRFToken($this->request, $token) !== true) {
					$this->fail('CSRF_INVALID');
					return;
				}
				// from here on, every answer carries a new token (send)
				$this->csrfAccepted = true;
				$err = null;
				$this->body = Http::readJsonBody($err);
				if ($this->body === null) {
					$this->fail((string)$err, null, $err === 'TOO_LARGE' ? ['limit' => Http::MAX_BODY] : null);
					return;
				}
			}
			$right = $def['right'];
			if ($action === 'Fields' && $this->getString('mode') === 'config') {
				$right = 'configure';
			}
			if (!Access::can($user, $right)) {
				if ($method === 'POST') {
					EventLog::sys('access.denied', 'Access denied to ' . $action, ['action' => $action, 'required_right' => $right]);
				}
				$this->fail('FORBIDDEN', null, ['requiredRight' => $right]);
				return;
			}
			// order of priority: plugin disabled, engine, schema (§ i.2)
			if (!$def['engineFree']) {
				$engine = Engine::state();
				// creation of a PDF job: the program must still be there (removed or replaced since the last check
				// or the cached state). Its path and the reason go to the event log, never to the user
				if ($action === 'Jobs' && Engine::missing($engine, 'create') !== null) {
					$this->fail('ENGINE_MISSING');
					return;
				}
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
			// after the CSRF check and the rights: the answer carries the new token like any answer to a POST
			if ($method === 'POST' && in_array($action, self::READ_LIMITED, true)) {
				$wait = RateLimit::hit('read_' . $action, (int)$user->getPrimaryKey(), self::quota('max_reads_per_minute'));
				if ($wait !== null) {
					$this->rateLimited($wait, I18n::t('api.rate_limited', ['seconds' => $wait]));
					return;
				}
			}
			$this->{'do' . $action}($user);
		} catch (ApiException $e) {
			if ($e->apiCode === 'FORBIDDEN' && $this->request->getRequestMethod() === 'POST') {
				EventLog::sys('access.denied', 'Access denied to ' . $action, ['action' => $action, 'required_right' => $e->details['requiredRight'] ?? null]);
			}
			$this->fail($e->apiCode, $e->apiMessage(), $e->details);
		} catch (\Throwable $e) {
			EventLog::err('api.error', 'Exception in ' . $action, [
				'action' => $action, 'error' => $e->getMessage(), 'file' => basename($e->getFile()), 'line' => $e->getLine(),
			]);
			$this->fail('INTERNAL_ERROR');
		}
	}

	/** Limit of conf/labelstudio.conf (QUOTAS), within its bounds. */
	public static function quota(string $key): int
	{
		[$default, $min, $max] = self::QUOTAS[$key];
		return Plugin::confInt($key, $default, $min, $max);
	}

	/** 429 RATE_LIMITED with Retry-After (seconds) and details.retryAfter. */
	private function rateLimited(int $seconds, string $message): void
	{
		$this->response->addHeader('Retry-After', (string)$seconds, true);
		$this->fail('RATE_LIMITED', $message, ['retryAfter' => $seconds]);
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
		Http::applySecurityHeaders($this->response, Http::CSP_DATA);
		$token = $this->renewedToken();
		if ($token !== null) {
			$this->response->addHeader(Http::CSRF_HEADER, $token, true);
			$payload = Http::withCsrfToken($payload, $token);
		}
		$this->response->addContent(Http::encode($payload));
	}

	/**
	 * New CSRF token for the answer to a POST whose token was accepted,
	 * success or error alike: recent Providence versions accept a token only
	 * once (caValidateCSRFToken records it as used). Null for the other
	 * answers (GET, CSRF_INVALID and the refusals before it), and when the
	 * token store fails: the client then asks Status for one.
	 */
	private function renewedToken(): ?string
	{
		if (!$this->csrfAccepted) {
			return null;
		}
		if ($this->renewedToken === null) {
			try {
				$this->renewedToken = (string)caGenerateCSRFToken($this->request);
			} catch (\Throwable $e) {
				$this->renewedToken = '';
			}
		}
		return $this->renewedToken !== '' ? $this->renewedToken : null;
	}

	// ------------------------------------------------------------------ L1 implementations

	/** Status of openapi.yaml. @return array<string, mixed> */
	public static function statusData(\RequestHTTP $request, ?\ca_users $user): array
	{
		$rights = Access::rights($user);
		$engine = Engine::state();
		$settings = Settings::all();
		$schema = Schema::state();
		$data = [
			// security plan 2.1: versions, migrations and their warnings for the configure right only
			'pluginVersion' => $rights['configure'] ? Plugin::VERSION : null,
			'schema' => $rights['configure'] ? $schema : ['state' => (string)($schema['state'] ?? 'error')],
			'engine' => Engine::publicView($engine, $rights['configure']),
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
		if ($rights['configure']) {
			$data['providence'] = [
				'version' => defined('__CollectiveAccess__') ? (string)__CollectiveAccess__ : '',
				'schemaRevision' => defined('__CollectiveAccess_Schema_Rev__') ? (int)__CollectiveAccess_Schema_Rev__ : 0,
				'php' => PHP_VERSION,
			];
			// last known direct exposure of the files (plan 1.5): no request to the web server here
			$data['exposure'] = Exposure::state(false);
		}
		return $data;
	}

	private function doStatus(\ca_users $user): void
	{
		$this->send(200, Http::ok(self::statusData($this->request, $user)));
	}

	private function doEngineCheck(\ca_users $user): void
	{
		// rendering test (in the sandbox, if any) and direct exposure of the files, checked again
		if (Plugin::conf('wkhtmltopdf_path') !== null) {
			// the path now comes from the configuration file: the former setting, reported so far, goes
			Settings::forgetLegacyEnginePath((int)$user->getPrimaryKey());
		}
		$engine = Engine::publicView(Engine::checkOnDemand(), true);
		$engine['exposure'] = Exposure::check();
		$this->send(200, Http::ok($engine));
	}

	private function doMigrate(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$extra = array_diff(array_keys($body), ['target']);
		if (!isset($body['target']) || !is_int($body['target']) || $body['target'] < 1 || $extra) {
			$this->fail('BAD_REQUEST', I18n::t('api.migrate.target_expected'));
			return;
		}
		$latest = Schema::latest();
		if ($body['target'] !== $latest) {
			$this->fail('CONFLICT', I18n::t('api.migrate.target_mismatch', ['target' => $body['target'], 'latest' => $latest]), ['latest' => $latest]);
			return;
		}
		try {
			$res = Schema::migrate($latest, (int)$user->getPrimaryKey());
		} catch (LockException $e) {
			$this->fail('CONFLICT', I18n::t('error.CONFLICT_MIGRATE'));
			return;
		} catch (MigrationException $e) {
			// security plan 2.4: the message of the database stays in the event log (migrate.error, written by
			// Schema::migrate with the request identifier); the client gets a generic message and requestId
			EventLog::err('api.migrate.failed', 'Migration of the tables failed', ['error' => $e->getMessage()]);
			$this->fail('INTERNAL_ERROR', I18n::t('api.migrate.failed', ['requestId' => Plugin::requestId()]));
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
			// Q-L2-1: administration setting
			$this->fail('FORBIDDEN', I18n::t('api.settings.admin_only'), ['requiredRight' => 'administrator']);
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
			EventLog::sys('config.settings', 'labelstudio settings changed', ['keys' => $changed]);
		}
		// the former wkhtmltopdfPath setting, shown on the installation screen, is removed by the next saving of an
		// administrator (it was never run since 1.0.0-rc.18)
		if (Access::isAdministrator($user)) {
			Settings::forgetLegacyEnginePath((int)$user->getPrimaryKey());
		}
		$this->send(200, Http::ok(Settings::all()));
	}

	// ------------------------------------------------------------------ L2 implementations: helpers

	/** Active table given as a parameter (GET) or in the body, otherwise BAD_REQUEST. */
	private function tableParam(mixed $value): string
	{
		if (!is_string($value) || !FieldCatalog::isActiveTable($value)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.table_unsupported'));
		}
		return $value;
	}

	private function getString(string $name): string
	{
		// read without the getParameter() of the core, which ends the request with die() on a wrong type
		$value = Http::param($this->request, $name);
		if ($value === null) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.invalid_param', ['name' => $name]));
		}
		return trim($value);
	}

	private function getInt(string $name, ?int $default = null): ?int
	{
		$v = $this->getString($name);
		if ($v === '') {
			return $default;
		}
		if (!preg_match('/^-?[0-9]{1,10}$/', $v)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.param_integer', ['name' => $name]));
		}
		return (int)$v;
	}

	/** @param list<string> $allowed */
	private function checkKeys(array $body, array $allowed): void
	{
		$extra = array_diff(array_keys($body), $allowed);
		if ($extra) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.unknown_properties', ['list' => implode(', ', $extra)]));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.fields.unknown_type', ['table' => $table]));
		}
		$mode = $this->getString('mode') ?: 'editor';
		if (!in_array($mode, ['editor', 'config'], true)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.fields.mode'));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.fields.save_expected'));
		}
		$type = ($body['type'] === '' ? null : $body['type']);
		$errors = FieldCatalog::save($table, $type, array_values($body['fields']), (int)$user->getPrimaryKey());
		if ($errors) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => $errors]);
		}
		$merged = FieldCatalog::merged($table, $type);
		$enabled = count(array_filter($body['fields'], static fn ($f): bool => !empty($f['enabled'])));
		$custom = count(array_filter($merged, static fn (array $f): bool => $f['source'] === 'custom' && ($f['typeCode'] ?? null) === $type));
		EventLog::sys('config.fields', sprintf('Fields of %s (%s) saved', $table, $type ?? 'all types'), [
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.preview.definition_expected'));
		}
		$errors = TemplateValidator::validateFieldDef($def, '/definition');
		if ($errors) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => $errors]);
		}
		if (($def['kind'] ?? '') === 'bundle' && strpos((string)$def['bundle'], $table . '.') !== 0) {
			throw new ApiException('VALIDATION_FAILED', null, ['errors' => [['path' => '/definition/bundle', 'message' => I18n::t('api.preview.bundle_prefix', ['table' => $table])]]]);
		}
		if (($msg = FieldCatalog::freeTemplateRefusal($table, $def)) !== null) {
			throw new ApiException('VALIDATION_FAILED', $msg, ['errors' => [['path' => '/definition/template', 'message' => $msg]]]);
		}
		if (isset($body['id'])) {
			if (!is_int($body['id'])) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.id_integer'));
			}
			$id = $body['id'];
		} else {
			$id = $this->lastReadableRecord($user, $table);
		}
		$key = ($def['kind'] === 'bundle') ? (string)$def['bundle'] : 't_essai';
		$res = $id ? RecordData::fetch($user, $table, [$id], [$key => $def]) : ['records' => []];
		if (!$res['records']) {
			throw new ApiException('NOT_FOUND', I18n::t('api.preview.record_not_found'));
		}
		$rec = $res['records'][0];
		$this->send(200, Http::ok(['id' => $rec['id'], 'title' => $rec['title'], 'value' => (string)(((array)$rec['values'])[$key] ?? '')]));
	}

	/** Last modified record of the table that the user can read (change log, then highest identifier). */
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
	 * First records of the table (creation order) that the user can read.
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

	// ------------------------------------------------------------------ templates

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
			throw new ApiException('BAD_REQUEST', I18n::t('api.templates.scope'));
		}
		$q = $this->getString('q');
		if (mb_strlen($q) > 100) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.templates.q_too_long'));
		}
		$offset = $this->getInt('offset', 0);
		$limit = $this->getInt('limit', TemplateStore::LIST_DEFAULT);
		if ($offset < 0 || $limit < 1 || $limit > TemplateStore::LIST_MAX) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.templates.paging'));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.id_expected'));
		}
		$row = TemplateStore::getVisible($user, $id);
		$this->send(200, Http::ok(TemplateStore::toApi($user, $row, true)));
	}

	private function doTemplateSave(\ca_users $user): void
	{
		$body = $this->body ?? [];
		if (!array_key_exists('template', $body)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.template_expected'));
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

	// ------------------------------------------------------------------ selections and data

	private function doSelection(\ca_users $user): void
	{
		if (strtoupper((string)$this->request->getRequestMethod()) === 'GET') {
			$this->send(200, Http::ok(Selection::get($user, $this->getString('sel'))));
			return;
		}
		$this->send(200, Http::ok(Selection::create($user, $this->body ?? [], $this->request)));
	}

	/**
	 * Requested fields (templateId or fields), allowed according to § e.6.
	 * @return array{0: array<string, array<string, mixed>>, 1: array<string, string>, 2: array<string, mixed>|null}
	 */
	private function requestedFields(\ca_users $user, string $table, array $body): array
	{
		if (isset($body['templateId']) && isset($body['fields'])) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.fields.exclusive'));
		}
		if (isset($body['templateId'])) {
			if (!is_int($body['templateId'])) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.template_id_integer'));
			}
			$row = TemplateStore::getVisible($user, $body['templateId']);
			if ((int)$row['table_num'] !== (int)\Datamodel::getTableNum($table)) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.template_other_table'));
			}
			$fields = TemplateStore::fieldsOf($row);
			[$ok, $errors] = RecordData::authorize($user, $table, $fields, $fields);
			return [$ok, $errors, $row];
		}
		$list = $body['fields'] ?? [];
		if (!is_array($list) || count($list) > RecordData::MAX_FIELDS) {
			throw new ApiException(is_array($list) ? 'TOO_LARGE' : 'BAD_REQUEST', I18n::t('api.fields.too_many'), ['limit' => RecordData::MAX_FIELDS]);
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
				throw new ApiException('BAD_REQUEST', I18n::t('api.fields.invalid_key', ['index' => $i]));
			}
			$def = $item['definition'] ?? null;
			if ($def === null) {
				if (!isset($catalog[$key])) {
					// field of a specific type: look it up in all types
					foreach (FieldCatalog::typeRows($table) as $tr) {
						foreach (FieldCatalog::merged($table, $tr['idno']) as $f) {
							$catalog[$f['key']] ??= FieldCatalog::definitionOf($f);
						}
					}
				}
				if (!isset($catalog[$key])) {
					$errors[$key] = I18n::t('api.fields.unknown_field');
					continue;
				}
				$def = $catalog[$key];
			} elseif (!is_array($def) || TemplateValidator::validateFieldDef($def, '/fields/' . $i . '/definition')) {
				$errors[$key] = I18n::t('api.fields.invalid_definition');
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
			// preview records of the editor, without a selection: the first readable records of the table
			if (isset($body['ids']) || !is_int($body['sample']) || $body['sample'] < 1 || $body['sample'] > self::MAX_SAMPLE) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.records.sample', ['max' => self::MAX_SAMPLE]));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.records.ids_or_sample'));
		}
		if (count($ids) > RecordData::MAX_IDS) {
			throw new ApiException('TOO_LARGE', I18n::t('api.records.too_many'), ['limit' => RecordData::MAX_IDS]);
		}
		foreach ($ids as $v) {
			if (!is_int($v)) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.ids_integers'));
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

	// ------------------------------------------------------------------ PDF jobs

	private function doJobs(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['templateId', 'revision', 'template', 'table', 'sel', 'ids', 'sheet', 'inputs', 'fileName', 'mode', 'purpose', 'device', 'context']);
		Jobs::housekeeping();
		// quotas per user (plan 1.6): jobs queued or running, then creations per minute
		$userId = (int)$user->getPrimaryKey();
		$maxActive = self::quota('max_active_jobs_per_user');
		if (Jobs::activeCount($userId) >= $maxActive) {
			$this->rateLimited(self::ACTIVE_JOBS_RETRY, I18n::t('api.jobs.too_many_active', ['max' => $maxActive]));
			return;
		}
		$wait = RateLimit::reached('jobs', $userId, self::quota('max_jobs_per_minute'));
		if ($wait !== null) {
			$this->rateLimited($wait, I18n::t('api.rate_limited', ['seconds' => $wait]));
			return;
		}
		$table = $this->tableParam($body['table'] ?? null);
		$ids = $body['ids'] ?? null;
		if (!is_array($ids) || !$ids) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.ids_expected'));
		}
		if (count($ids) > Selection::MAX_IDS_REQUEST) {
			throw new ApiException('TOO_LARGE', I18n::t('api.too_many_records'), ['limit' => Selection::MAX_IDS_REQUEST]);
		}
		foreach ($ids as $v) {
			if (!is_int($v)) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.ids_integers'));
			}
		}
		$purpose = $body['purpose'] ?? 'print';
		if (!in_array($purpose, ['print', 'preview'], true) || (($body['mode'] ?? 'filled') !== 'filled')) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.purpose_mode'));
		}
		foreach (['device' => ['desktop', 'tablet'], 'context' => ['record', 'ids', 'set', 'find', 'editor', 'file']] as $k => $allowed) {
			if (isset($body[$k]) && !in_array($body[$k], $allowed, true)) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.invalid_param', ['name' => $k]));
			}
		}
		if (isset($body['sel']) && $body['sel'] !== null && (!is_string($body['sel']) || !preg_match('/^[0-9a-f]{32}$/', $body['sel']))) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.invalid_param', ['name' => 'sel']));
		}
		// template: saved and visible, or supplied (not saved)
		$templateId = $body['templateId'] ?? null;
		$row = null;
		if ($templateId !== null) {
			if (!is_int($templateId)) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.template_id_integer'));
			}
			$row = TemplateStore::getVisible($user, $templateId);
			if (isset($body['revision']) && $body['revision'] !== (int)$row['revision']) {
				throw new ApiException('CONFLICT', I18n::t('api.jobs.template_changed'), ['revision' => (int)$row['revision']]);
			}
			$template = json_decode((string)$row['json'], true);
			$fields = TemplateStore::fieldsOf($row);
			[$okFields, $fieldErrors] = RecordData::authorize($user, $table, $fields, $fields);
		} else {
			$obj = Http::rawBodyProperty('template');
			if (!$obj instanceof \stdClass) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.template_expected'));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.template_other_table'));
		}
		// effective sheet: template, then print choices
		$sheet = (array)($template['sheet'] ?? []);
		$choices = $body['sheet'] ?? [];
		if (!is_array($choices)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.sheet_object'));
		}
		$this->checkKeys($choices, ['copies', 'start', 'fill', 'paper', 'orientation']);
		if (isset($choices['copies']) && (!is_int($choices['copies']) || $choices['copies'] < 1 || $choices['copies'] > 999)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.copies'));
		}
		if (isset($choices['start']) && (!is_int($choices['start']) || $choices['start'] < 0)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.start'));
		}
		if (isset($choices['fill']) && !in_array($choices['fill'], ['successive', 'page'], true)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.fill'));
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
			throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.inputs_object'));
		}
		foreach ($inputs as $k => $v) {
			if (!is_string($v) || mb_strlen($v) > 2000) {
				throw new ApiException('BAD_REQUEST', I18n::t('api.jobs.inputs_too_long'));
			}
		}
		// quotas (§ i.5) on the number of records requested
		$grid = SheetGrid::count($sheet, (array)($template['label'] ?? []), count($ids));
		$maxLabels = (int)Settings::get('maxLabelsServer');
		$maxPages = (int)Settings::get('maxPagesServer');
		if ($purpose === 'print' && ($grid['labels'] > $maxLabels || $grid['pages'] > $maxPages)) {
			throw new ApiException('TOO_LARGE', I18n::t('api.jobs.too_large', ['labels' => (int)$grid['labels'], 'pages' => (int)$grid['pages'], 'maxLabels' => $maxLabels, 'maxPages' => $maxPages]),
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
		RateLimit::add('jobs', $userId);
		$sync = $purpose === 'preview' || $grid['pages'] <= (int)Settings::get('syncMaxPages') || !function_exists('fastcgi_finish_request');
		if ($sync) {
			// only the job of this request before the answer (plan 1.6). Whether it ran or stayed queued (concurrency
			// limit), a queue that is not empty is never left without a worker: with PHP-FPM this request processes
			// it after its answer; without FastCGI, each owner's follow-up (GET Job) processes its own job
			Jobs::runOwn($key);
			if (Jobs::queuedCount() > 0) {
				Jobs::continueAfterResponse();
			}
			$this->send(200, Http::ok(Jobs::toApi((array)Jobs::row($key)), $fieldErrors ? ['fieldErrors' => $fieldErrors] : null));
			return;
		}
		Jobs::continueAfterResponse();
		$this->send(202, Http::ok(Jobs::toApi((array)Jobs::row($key)), $fieldErrors ? ['fieldErrors' => $fieldErrors] : null));
	}

	/** Today's date in the format of the dateFormat setting (dd, MM, yyyy, yy). */
	public static function formatToday(string $format): string
	{
		return strtr($format, ['yyyy' => date('Y'), 'yy' => date('y'), 'MM' => date('m'), 'dd' => date('d')]);
	}

	/** Job owned by the user, otherwise NOT_FOUND. @return array<string, mixed> */
	private function ownJob(\ca_users $user, string $key): array
	{
		$row = Jobs::row($key);
		if (!$row || (int)$row['user_id'] !== (int)$user->getPrimaryKey()) {
			throw new ApiException('NOT_FOUND', I18n::t('api.jobs.not_found'));
		}
		return $row;
	}

	private function doJob(\ca_users $user): void
	{
		$key = $this->getString('id') ?: $this->getString('job');
		$row = $this->ownJob($user, $key);
		if (($row['status'] ?? '') === 'queued') {
			// a job left queued (concurrency limit) is never left without a worker, even without cron: after the
			// answer with PHP-FPM; without FastCGI, in this follow-up of its owner, as the synchronous mode does
			if (!Jobs::continueAfterResponse() && Jobs::runOwn($key)) {
				$row = $this->ownJob($user, $key);
			}
		}
		$this->send(200, Http::ok(Jobs::toApi($row)));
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
		// security plan 2.2: the path read from the database is trusted only inside the temporary directory
		$real = Plugin::safeTempFile($path);
		if ($real === null) {
			EventLog::err('job.file_refused', 'PDF file of a job outside the temporary directory', ['job' => (string)($row['job_key'] ?? $key)]);
			throw new ApiException('NOT_FOUND', I18n::t('api.jobs.not_found'));
		}
		$size = (int)filesize($real);
		$disposition = $this->getString('disposition') === 'inline' ? 'inline' : 'attachment';
		$name = preg_replace('/[^A-Za-z0-9._-]/', '_', (string)$row['file_name']) ?: 'etiquettes.pdf';
		$this->request->isDownload(true);
		$this->response->setHTTPResponseCode(200, 'OK');
		$this->response->addHeader('Content-Type', 'application/pdf', true);
		$this->response->addHeader('Content-Disposition', $disposition . '; filename="' . $name . '"', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		$this->response->addHeader('Content-Length', (string)$size, true);
		Http::applySecurityHeaders($this->response, Http::CSP_PDF);
		// sent in pieces, after the headers above (security plan 2.2): never read whole into memory
		if (Http::streamFile($this->response, $real) === -1) {
			// removed between the check and the opening (purge): nothing was sent, the error answer replaces the headers
			foreach (['Content-Disposition', 'Content-Length'] as $h) {
				if (method_exists($this->response, 'clearHeader')) {
					$this->response->clearHeader($h);
				}
			}
			throw new ApiException('JOB_EXPIRED');
		}
	}

	private function doJobCancel(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['id']);
		$row = $this->ownJob($user, is_string($body['id'] ?? null) ? $body['id'] : '');
		Jobs::cancel((string)$row['job_key'], (int)$user->getPrimaryKey());
		$this->send(200, Http::ok(Jobs::toApi((array)Jobs::row((string)$row['job_key']))));
	}

	// ------------------------------------------------------------------ browser log

	private function doLog(\ca_users $user): void
	{
		$body = $this->body ?? [];
		$this->checkKeys($body, ['event', 'data']);
		$event = $body['event'] ?? null;
		$data = $body['data'] ?? null;
		if (!in_array($event, ['print.browser', 'client.error'], true) || !is_array($data)) {
			throw new ApiException('BAD_REQUEST', I18n::t('api.log.expected'));
		}
		if ($event === 'print.browser' && Settings::get('singlePageEngine') !== 'browser') {
			throw new ApiException('BAD_REQUEST', I18n::t('api.log.browser_only'));
		}
		$this->checkKeys($data, ['templateId', 'templateName', 'table', 'sel', 'context', 'setId', 'records', 'labels', 'pages', 'copies', 'durationMs', 'device', 'message', 'where']);
		// at most 60 calls per minute and per user (plugin cache, no session variable)
		$wait = RateLimit::hit('log', (int)$user->getPrimaryKey(), self::LOG_PER_MINUTE);
		if ($wait !== null) {
			$this->rateLimited($wait, I18n::t('api.log.rate_limited'));
			return;
		}
		$str = static fn ($v, int $max): ?string => is_string($v) ? mb_substr($v, 0, $max) : null;
		$int = static fn ($v): ?int => is_int($v) ? $v : null;
		if ($event === 'client.error') {
			EventLog::err('client.error', 'Error in the browser: ' . ($str($data['message'] ?? null, 300) ?? '?'), [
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
			EventLog::sys('print.browser', sprintf('%s printed %d labels in the browser (%s, template "%s")',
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
