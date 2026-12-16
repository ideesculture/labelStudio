<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

/** PDF job queue (labelstudio_jobs table). Does not use ca_task_queue; cron is optional. */
final class Jobs
{
	public const CHUNK = 1000;
	public const STALL_SECONDS = 120;
	public const MAX_RECOVERIES = 2;
	public const PREVIEW_RETENTION = 3600;

	/**
	 * Default: RecordData::forJob().
	 * @var (callable(int, list<int>, array<string, mixed>, int, array<string, mixed>): list<array<string, mixed>>)|null
	 */
	private static $dataProvider = null;

	public static function setDataProvider(?callable $provider): void
	{
		self::$dataProvider = $provider;
	}

	private static function db(): \Db
	{
		return Schema::db();
	}

	public static function jobDir(string $jobKey): string
	{
		return Plugin::tempDir() . '/jobs/' . $jobKey;
	}

	public static function pdfPath(string $jobKey): string
	{
		return Plugin::tempDir() . '/' . $jobKey . '.pdf';
	}

	/**
	 * The caller has already checked rights, template, quotas and engine.
	 * @param array<string, mixed> $request
	 */
	public static function create(array $request, int $userId, ?int $templateId, string $templateName, int $tableNum, ?string $selKey, string $purpose): string
	{
		if (!in_array($purpose, ['print', 'preview'], true)) {
			throw new \InvalidArgumentException('purpose');
		}
		$template = (array)($request['template'] ?? []);
		$grid = SheetGrid::count((array)($request['sheet'] ?? []), (array)($template['label'] ?? []), count((array)($request['ids'] ?? $request['records'] ?? [])));
		$jobKey = bin2hex(random_bytes(16));
		$ok = self::db()->query(
			'INSERT INTO labelstudio_jobs (job_key, user_id, template_id, template_name, table_num, sel_key, request, purpose, status, progress, labels_total, pages, created_on)
			 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)',
			[$jobKey, $userId, $templateId, mb_substr($templateName, 0, 255), $tableNum, $selKey,
				json_encode($request, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), $purpose, 'queued',
				$purpose === 'preview' ? min($grid['labels'], $grid['perPage']) : $grid['labels'],
				$purpose === 'preview' ? min(1, $grid['pages']) : $grid['pages'], time()]
		);
		if (!$ok) {
			throw new \RuntimeException('Unable to store the job.');
		}
		return $jobKey;
	}

	/** @return array<string, mixed>|null */
	public static function row(string $jobKey): ?array
	{
		if (!preg_match('/^[0-9a-f]{32}$/', $jobKey)) {
			return null;
		}
		$res = self::db()->query('SELECT * FROM labelstudio_jobs WHERE job_key = ?', [$jobKey]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	private static function update(int $jobId, array $fields): void
	{
		$sets = [];
		$params = [];
		foreach ($fields as $k => $v) {
			$sets[] = $k . ' = ?';
			$params[] = $v;
		}
		$params[] = $jobId;
		self::db()->query('UPDATE labelstudio_jobs SET ' . implode(', ', $sets) . ' WHERE job_id = ?', $params);
	}

	private static function status(int $jobId): string
	{
		$res = self::db()->query('SELECT status FROM labelstudio_jobs WHERE job_id = ?', [$jobId]);
		return ($res && $res->nextRow()) ? (string)$res->get('status') : 'missing';
	}

	public static function runningCount(): int
	{
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'running'");
		return ($res && $res->nextRow()) ? (int)$res->get('c') : 0;
	}

	public static function activeCount(int $userId): int
	{
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE user_id = ? AND status IN ('queued', 'running')", [$userId]);
		return ($res && $res->nextRow()) ? (int)$res->get('c') : 0;
	}

	/** 1 = next, null when not queued. */
	public static function queuePosition(array $row): ?int
	{
		if (($row['status'] ?? '') !== 'queued') {
			return null;
		}
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'queued' AND job_id < ?", [(int)$row['job_id']]);
		return ($res && $res->nextRow()) ? (int)$res->get('c') + 1 : null;
	}

	public const CLAIM_LOCK = 'labelstudio_claim';

	/** MySQL named locks are server-wide (64 characters at most): the database name separates the instances. */
	public static function claimLockName(?string $database = null): string
	{
		$database ??= defined('__CA_DB_DATABASE__') ? (string)__CA_DB_DATABASE__ : '';
		if ($database === '') {
			return self::CLAIM_LOCK;
		}
		$suffix = (strlen($database) <= 46 && preg_match('/^[A-Za-z0-9_$-]+$/D', $database)) ? $database : substr(sha1($database), 0, 16);
		return self::CLAIM_LOCK . '_' . $suffix;
	}
	public const CLAIM_LOCK_WAIT = 5;

	/**
	 * True if this process got the job.
	 * Counting and claiming must be atomic, or two processes could exceed maxConcurrentJobs.
	 */
	public static function claim(int $jobId): bool
	{
		$db = self::db();
		$max = (int)Settings::get('maxConcurrentJobs');
		$now = time();
		$locked = self::claimLock($db);
		if ($locked === false) {
			return false;
		}
		try {
			if ($locked === true) {
				if (self::runningCount() >= $max) {
					return false;
				}
				$db->query(
					"UPDATE labelstudio_jobs SET status = 'running', phase = 'data', worker_pid = ?, started_on = ?, heartbeat_on = ? WHERE job_id = ? AND status = 'queued'",
					[getmypid(), $now, $now, $jobId]
				);
			} else {
				// derived table: MySQL refuses a direct subquery on the table being updated
				$db->query(
					"UPDATE labelstudio_jobs SET status = 'running', phase = 'data', worker_pid = ?, started_on = ?, heartbeat_on = ?
					 WHERE job_id = ? AND status = 'queued'
					 AND (SELECT r.c FROM (SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'running') AS r) < ?",
					[getmypid(), $now, $now, $jobId, $max]
				);
			}
		} finally {
			if ($locked === true) {
				self::claimUnlock($db);
			}
		}
		$res = $db->query('SELECT worker_pid, status FROM labelstudio_jobs WHERE job_id = ?', [$jobId]);
		return $res && $res->nextRow() && (string)$res->get('status') === 'running' && (int)$res->get('worker_pid') === getmypid();
	}

	/** True: taken. False: held by another process. Null: named locks unavailable. */
	private static function claimLock(object $db): ?bool
	{
		try {
			$res = $db->query('SELECT GET_LOCK(?, ?) AS l', [self::claimLockName(), self::CLAIM_LOCK_WAIT]);
		} catch (\Throwable $e) {
			return null;
		}
		if (!$res || !$res->nextRow()) {
			return null;
		}
		$value = $res->get('l');
		if ($value === null || $value === '') {
			return null;
		}
		return (int)$value === 1;
	}

	private static function claimUnlock(object $db): void
	{
		try {
			$db->query('SELECT RELEASE_LOCK(?) AS l', [self::claimLockName()]);
		} catch (\Throwable $e) {
			// released anyway when the connection closes
		}
	}

	/** Runs only this job, never those of other users. False when it cannot be claimed. */
	public static function runOwn(string $jobKey): bool
	{
		$row = self::row($jobKey);
		if (!$row || ($row['status'] ?? '') !== 'queued' || !self::claim((int)$row['job_id'])) {
			return false;
		}
		self::process((int)$row['job_id']);
		return true;
	}

	public static function queuedCount(): int
	{
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'queued'");
		return ($res && $res->nextRow()) ? (int)$res->get('c') : 0;
	}

	/**
	 * Runs the queue once the answer is sent. False without FastCGI: the answer would wait for the queue,
	 * so each owner runs its own job when polling (runOwn).
	 */
	public static function continueAfterResponse(): bool
	{
		if (!function_exists('fastcgi_finish_request')) {
			return false;
		}
		static $registered = false;
		if (!$registered) {
			$registered = true;
			register_shutdown_function([self::class, 'continueInBackground']);
		}
		return true;
	}

	public static function runQueue(int $max = 50): int
	{
		$n = 0;
		while ($n < $max) {
			$res = self::db()->query("SELECT job_id FROM labelstudio_jobs WHERE status = 'queued' ORDER BY job_id LIMIT 1");
			if (!$res || !$res->nextRow()) {
				break;
			}
			$id = (int)$res->get('job_id');
			if (!self::claim($id)) {
				break;
			}
			self::process($id);
			$n++;
		}
		return $n;
	}

	/** The job must have been claimed. Progress: data 0 to 50 %, rendering 50 to 99 %. */
	public static function process(int $jobId): void
	{
		$res = self::db()->query('SELECT * FROM labelstudio_jobs WHERE job_id = ?', [$jobId]);
		if (!$res || !$res->nextRow()) {
			return;
		}
		$row = $res->getRow();
		$jobKey = (string)$row['job_key'];
		$t0 = microtime(true);
		$dir = self::jobDir($jobKey);
		try {
			$engine = Engine::state();
			if ($engine['state'] !== 'ok') {
				$missing = Engine::missing($engine, 'render', $jobKey) !== null;
				if ($missing) {
					Engine::reset();
				}
				self::fail($row, $missing ? 'ENGINE_MISSING' : 'ENGINE_UNAVAILABLE', I18n::t($missing ? 'error.ENGINE_MISSING' : 'error.ENGINE_UNAVAILABLE'), $engine['version'] ?? null);
				return;
			}
			$request = json_decode((string)$row['request'], true);
			if (!is_array($request) || !isset($request['template'], $request['sheet'])) {
				self::fail($row, 'ENGINE_FAILED', I18n::t('jobs.error.request_unreadable'), $engine['version']);
				return;
			}
			$template = (array)$request['template'];
			$sheet = (array)$request['sheet'];
			$preview = ($row['purpose'] === 'preview');

			$memory = (string)Settings::get('jobMemoryLimit');
			@ini_set('memory_limit', $memory);
			$records = [];
			$provider = self::$dataProvider;
			if ($provider === null && isset($request['ids'], $request['fields'])) {
				// with the rights of the requester
				$provider = static fn (int $tableNum, array $ids, array $tpl, int $userId = 0, array $req = []): array => RecordData::forJob($tableNum, $ids, $userId, $req);
			}
			if ($provider !== null && isset($request['ids'])) {
				$ids = array_values(array_map('intval', (array)$request['ids']));
				$chunks = array_chunk($ids, self::CHUNK);
				foreach ($chunks as $i => $chunk) {
					if (self::status($jobId) === 'cancelled') {
						self::cancelled($row, 0);
						return;
					}
					foreach ($provider((int)$row['table_num'], $chunk, $template, (int)$row['user_id'], $request) as $rec) {
						$records[] = $rec;
					}
					self::update($jobId, ['progress' => (int)floor(50 * ($i + 1) / max(1, count($chunks))), 'heartbeat_on' => time()]);
				}
			} else {
				$records = array_values((array)($request['records'] ?? []));
				self::update($jobId, ['progress' => 50, 'heartbeat_on' => time()]);
			}

			self::update($jobId, ['phase' => 'render', 'engine_version' => $engine['version'], 'heartbeat_on' => time()]);
			if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
				throw new \RuntimeException('unable to create the job directory');
			}
			$doc = Document::printDocument(
				$template, $sheet, $records, (array)($request['inputs'] ?? []), (string)($request['today'] ?? date('d/m/Y')),
				(int)Settings::get('maxPagesServer'), 1, $preview ? 1 : null
			);
			$name = (string)($row['template_name'] ?: ($template['name'] ?? 'labelstudio'));
			file_put_contents($dir . '/document.html', Document::html($doc, $name));
			$paper = SheetGrid::paperSize($sheet);
			// the program may have changed since the cached state or during a long data phase
			if (Engine::missing($engine, 'render', $jobKey) !== null) {
				Engine::reset();
				self::fail($row, 'ENGINE_MISSING', I18n::t('error.ENGINE_MISSING'), $engine['version'] ?? null);
				return;
			}
			$r = Wkhtmltopdf::render(
				(string)$engine['path'], $dir, $paper['w'], $paper['h'], $name, (int)Settings::get('pdfTimeoutSeconds'),
				function (int $page, int $pages, int $pid) use ($jobId): void {
					self::update($jobId, [
						'progress' => 50 + (int)floor(49 * $page / max(1, $pages)), 'engine_pid' => $pid, 'heartbeat_on' => time(),
					]);
				},
				fn (): bool => self::status($jobId) === 'cancelled'
			);
			if ($r['errorCode'] === 'CANCELLED') {
				self::cancelled($row, 0);
				return;
			}
			if (!$r['ok']) {
				$details = $r['renderCode'] ? ['renderCode' => $r['renderCode']] : null;
				if ($r['signal'] > 0) {
					$details = ['signal' => $r['signal'], 'exitCode' => $r['exitCode']];
				}
				self::fail($row, (string)$r['errorCode'], (string)$r['message'], $engine['version'], $r['stderrTail'], $details);
				return;
			}
			$final = self::pdfPath($jobKey);
			if (!@rename($r['pdf'], $final)) {
				throw new \RuntimeException('unable to move the PDF');
			}
			@chmod($final, 0640);
			$now = time();
			$fileName = self::fileName($name, $now);
			self::update($jobId, [
				'status' => 'done', 'progress' => 100, 'labels_done' => $r['labels'], 'pages' => $r['pages'],
				'file_name' => $fileName, 'file_path' => $final, 'file_size' => $r['bytes'], 'finished_on' => $now,
				'heartbeat_on' => $now, 'expires_on' => $now + ($preview ? self::PREVIEW_RETENTION : 3600 * (int)Settings::get('pdfRetentionHours')),
			]);
			if (!$preview) {
				EventLog::sys('print.server', sprintf('%s printed %d labels (%s, template "%s", %d pages)',
					self::userName((int)$row['user_id']), $r['labels'], self::tableName((int)$row['table_num']), $name, $r['pages']), [
					'user_id' => (int)$row['user_id'], 'user' => self::userName((int)$row['user_id']),
					'template_id' => $row['template_id'] !== null ? (int)$row['template_id'] : null, 'template' => $name,
					'revision' => $request['revision'] ?? null, 'table' => self::tableName((int)$row['table_num']),
					'context' => $request['context'] ?? null, 'set_id' => $request['set_id'] ?? null,
					'records' => count($records), 'labels' => $r['labels'], 'pages' => $r['pages'],
					'copies' => (int)($sheet['copies'] ?? 1), 'device' => $request['device'] ?? null,
					'duration_ms' => (int)round((microtime(true) - $t0) * 1000), 'job' => $jobKey, 'bytes' => $r['bytes'],
					'engine_version' => $engine['version'],
				]);
			}
		} catch (\Throwable $e) {
			self::fail($row, 'ENGINE_FAILED', I18n::t('jobs.error.pdf_failed'), null, $e->getMessage());
		} finally {
			Engine::removeDir($dir);
		}
	}

	private static function fileName(string $templateName, int $ts): string
	{
		$slug = strtolower(trim((string)preg_replace('/[^A-Za-z0-9]+/', '_', (string)iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $templateName)), '_'));
		return 'etiquettes_' . ($slug !== '' ? mb_substr($slug, 0, 60) : 'modele') . '_' . date('Y-m-d', $ts) . '.pdf';
	}

	private static function tableName(int $tableNum): ?string
	{
		if (class_exists('\Datamodel')) {
			$n = \Datamodel::getTableName($tableNum);
			return is_string($n) ? $n : null;
		}
		return null;
	}

	private static function userName(int $userId): string
	{
		if (class_exists('\ca_users')) {
			$u = new \ca_users($userId);
			if ($u->getPrimaryKey()) {
				return (string)$u->get('user_name');
			}
		}
		return 'user ' . $userId;
	}

	/** @param array<string, mixed> $row */
	private static function fail(array $row, string $code, string $message, ?string $engineVersion, ?string $stderr = null, ?array $details = null): void
	{
		$error = ['code' => $code, 'message' => $message];
		if ($details) {
			$error['details'] = $details;
		}
		self::update((int)$row['job_id'], [
			'status' => 'error', 'error_code' => $code, 'error_message' => json_encode($error, JSON_UNESCAPED_UNICODE),
			'finished_on' => time(), 'heartbeat_on' => time(),
		]);
		$data = ['job' => $row['job_key'], 'error_code' => $code, 'error' => $message, 'labels_done' => (int)($row['labels_done'] ?? 0), 'engine_version' => $engineVersion];
		if ($stderr) {
			$data['stderr'] = mb_substr($stderr, -Wkhtmltopdf::STDERR_TAIL);
		}
		EventLog::err('print.server.error', 'PDF job failed (' . $code . ')', $data);
	}

	/** @param array<string, mixed> $row */
	private static function cancelled(array $row, int $labelsDone): void
	{
		self::update((int)$row['job_id'], ['status' => 'cancelled', 'finished_on' => time()]);
		EventLog::sys('print.server.cancel', 'PDF job cancelled', ['job' => $row['job_key'], 'labels_done' => $labelsDone]);
	}

	public static function cancel(string $jobKey, int $userId): bool
	{
		$row = self::row($jobKey);
		if (!$row || (int)$row['user_id'] !== $userId || !in_array($row['status'], ['queued', 'running'], true)) {
			return false;
		}
		self::update((int)$row['job_id'], ['status' => 'cancelled', 'finished_on' => time()]);
		if ($row['status'] === 'queued') {
			EventLog::sys('print.server.cancel', 'PDF job cancelled', ['job' => $jobKey, 'labels_done' => 0]);
		}
		return true;
	}

	/** @param array<string, mixed> $row @return array<string, mixed> */
	public static function toApi(array $row): array
	{
		$error = null;
		if ($row['status'] === 'error') {
			$decoded = json_decode((string)$row['error_message'], true);
			$error = is_array($decoded) ? $decoded : ['code' => (string)$row['error_code'], 'message' => (string)$row['error_message']];
		}
		$done = $row['status'] === 'done';
		return [
			'id' => (string)$row['job_key'],
			'status' => (string)$row['status'],
			'purpose' => (string)$row['purpose'],
			'phase' => $row['phase'] !== null ? (string)$row['phase'] : null,
			'progress' => (int)$row['progress'],
			'labelsTotal' => (int)$row['labels_total'],
			'labelsDone' => (int)$row['labels_done'],
			'pages' => (int)$row['pages'],
			'queuePosition' => self::queuePosition($row),
			'fileName' => $done ? (string)$row['file_name'] : null,
			'fileSize' => $done ? (int)$row['file_size'] : null,
			'downloadUrl' => $done ? Plugin::apiBase() . '/JobFile?id=' . $row['job_key'] : null,
			'error' => $error,
			'createdOn' => (string)Plugin::isoDate((int)$row['created_on']),
			'finishedOn' => Plugin::isoDate($row['finished_on'] !== null ? (int)$row['finished_on'] : null),
			'expiresOn' => Plugin::isoDate($row['expires_on'] !== null ? (int)$row['expires_on'] : null),
		];
	}

	/** Purges expired data and requeues stalled jobs. */
	public static function housekeeping(): void
	{
		$db = self::db();
		$now = time();
		$res = $db->query("SELECT job_id, file_path FROM labelstudio_jobs WHERE status = 'done' AND expires_on IS NOT NULL AND expires_on < ?", [$now]);
		while ($res && $res->nextRow()) {
			$path = (string)$res->get('file_path');
			if (($real = Plugin::safeTempFile($path)) !== null) {
				@unlink($real);
			}
			self::update((int)$res->get('job_id'), ['status' => 'expired']);
		}
		$retention = 3600 * (int)Settings::get('pdfRetentionHours');
		$db->query("DELETE FROM labelstudio_jobs WHERE status IN ('expired','error','cancelled') AND created_on < ?", [$now - $retention]);
		$db->query('DELETE FROM labelstudio_selections WHERE created_on < ?', [$now - 3600 * (int)Settings::get('selectionRetentionHours')]);
		$res = $db->query("SELECT * FROM labelstudio_jobs WHERE status = 'running' AND heartbeat_on < ?", [$now - self::STALL_SECONDS]);
		while ($res && $res->nextRow()) {
			$row = $res->getRow();
			$pid = (int)$row['engine_pid'];
			if (self::mayKillEngine($pid)) {
				@posix_kill($pid, 9);
			}
			$request = json_decode((string)$row['request'], true);
			$tries = (int)($request['_recoveries'] ?? 0) + 1;
			if ($tries > self::MAX_RECOVERIES) {
				self::fail($row, 'JOB_STALLED', I18n::t('jobs.error.stalled'), $row['engine_version'] !== null ? (string)$row['engine_version'] : null);
				continue;
			}
			$request['_recoveries'] = $tries;
			self::update((int)$row['job_id'], [
				'status' => 'queued', 'phase' => null, 'progress' => 0, 'worker_pid' => null, 'engine_pid' => null,
				'request' => json_encode($request, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
			]);
		}
	}

	/** Tests only: replaces /proc. */
	public static ?string $procRoot = null;

	/** The pid comes from the database and may have been reused: only kill a wkhtmltopdf of our own user. */
	public static function mayKillEngine(int $pid): bool
	{
		if ($pid <= 1 || !function_exists('posix_kill') || !function_exists('posix_geteuid')) {
			return false;
		}
		$dir = (self::$procRoot ?? '/proc') . '/' . $pid;
		$cmdline = is_file($dir . '/cmdline') ? @file_get_contents($dir . '/cmdline') : false;
		if (!is_string($cmdline) || !str_contains($cmdline, 'wkhtmltopdf')) {
			return false;
		}
		$me = posix_geteuid();
		$status = is_file($dir . '/status') ? @file_get_contents($dir . '/status') : false;
		if (is_string($status) && preg_match('/^Uid:\s+(\d+)\s+(\d+)/m', $status, $m)) {
			return (int)$m[1] === $me || (int)$m[2] === $me;
		}
		$owner = @fileowner($dir);
		return $owner !== false && $owner === $me;
	}

	public static function continueInBackground(): void
	{
		if (function_exists('fastcgi_finish_request')) {
			fastcgi_finish_request();
		}
		ignore_user_abort(true);
		@set_time_limit(0);
		self::runQueue();
	}
}
