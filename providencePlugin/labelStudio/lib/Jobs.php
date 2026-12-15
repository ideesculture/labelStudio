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
declare(strict_types=1);

namespace LabelStudio;

use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

/**
 * PDF job queue specific to the plugin (CONTRAT.md § i.8), table
 * labelstudio_jobs. Nothing is written to ca_task_queue (E3), no cron
 * required.
 *
 * The stored request (request column, JSON) holds: template
 * (snapshot), sheet (effective sheet), ids (in order), inputs,
 * today, table, context, set_id, device. Record values are read
 * during the data phase by a data provider: the one of lot L2
 * (RecordData, same rules as Records); failing that, the records key of the
 * request (tests, bin/render-fixture.php).
 */
final class Jobs
{
	public const CHUNK = 1000;
	public const STALL_SECONDS = 120;
	public const MAX_RECOVERIES = 2;
	public const PREVIEW_RETENTION = 3600;

	/**
	 * Data provider: fn(int $tableNum, list<int> $ids, array $template, int $userId, array $request): list<array{id:int,type:?string,values:array<string,string>}>
	 * Failing that, and if the request carries fields, RecordData::forJob (lot L2).
	 * @var (callable(int, list<int>, array<string, mixed>): list<array<string, mixed>>)|null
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

	/** Directory of a job (0700), outside the plugin directory. */
	public static function jobDir(string $jobKey): string
	{
		return Plugin::tempDir() . '/jobs/' . $jobKey;
	}

	public static function pdfPath(string $jobKey): string
	{
		return Plugin::tempDir() . '/' . $jobKey . '.pdf';
	}

	/**
	 * Stores a job as queued. The checks (engine, rights, template,
	 * display templates, quotas) are made beforehand, by the caller (POST Jobs).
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

	/** @return array<string, mixed>|null raw row */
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

	/** Jobs of a user that are queued or running (quota of security plan 1.6). */
	public static function activeCount(int $userId): int
	{
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE user_id = ? AND status IN ('queued', 'running')", [$userId]);
		return ($res && $res->nextRow()) ? (int)$res->get('c') : 0;
	}

	/** Position in the queue (1 = next), or null. */
	public static function queuePosition(array $row): ?int
	{
		if (($row['status'] ?? '') !== 'queued') {
			return null;
		}
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'queued' AND job_id < ?", [(int)$row['job_id']]);
		return ($res && $res->nextRow()) ? (int)$res->get('c') + 1 : null;
	}

	/** Named lock (MySQL GET_LOCK) held while a job is claimed (claimLockName), and its longest wait in seconds. */
	public const CLAIM_LOCK = 'labelstudio_claim';

	/**
	 * Name of the claim lock, followed by the name of the database: the named
	 * locks of MySQL are shared by every database of the server, and several
	 * Providence instances may use the same server. A name too long for
	 * GET_LOCK (64 characters) is replaced by the start of its SHA-1.
	 */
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
	 * Claims a job (§ i.8, 2): true if this process got it.
	 *
	 * Counting the running jobs and taking one must not be split (plan P3):
	 * two processes could both see a free place and exceed maxConcurrentJobs.
	 * Both are done under a named lock of MySQL (GET_LOCK, already used by the
	 * migrations; every Providence database is MySQL or MariaDB). If named
	 * locks cannot be used, a single conditional UPDATE takes the job only
	 * while the count of running jobs is below the limit. A lock held
	 * elsewhere for more than CLAIM_LOCK_WAIT seconds: false, the job stays
	 * queued for the next worker.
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
				// derived table: MySQL refuses a subquery on the table being updated, not on a derived table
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

	/**
	 * Takes the named lock of the claims. True: taken; false: held by another
	 * process beyond CLAIM_LOCK_WAIT; null: named locks unavailable (query
	 * refused or GET_LOCK error), the conditional UPDATE is used instead.
	 */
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

	/**
	 * Processes one job, in the request that created it (synchronous mode of
	 * POST Jobs, security plan 1.6): never the jobs of other users, which stay
	 * for the continuation of a request or the periodic task. False when the
	 * job is no longer queued or when the concurrency limit is reached (it then
	 * stays queued).
	 */
	public static function runOwn(string $jobKey): bool
	{
		$row = self::row($jobKey);
		if (!$row || ($row['status'] ?? '') !== 'queued' || !self::claim((int)$row['job_id'])) {
			return false;
		}
		self::process((int)$row['job_id']);
		return true;
	}

	/** Jobs waiting in the queue, all users. */
	public static function queuedCount(): int
	{
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'queued'");
		return ($res && $res->nextRow()) ? (int)$res->get('c') : 0;
	}

	/**
	 * Processes the queue after the answer has been sent (PHP-FPM:
	 * fastcgi_finish_request), never before: the job of a user is never
	 * rendered in the request of another before its answer. False without
	 * FastCGI (mod_php): the answer would wait for the queue; the follow-up
	 * of each owner (GET Job) then processes its own job (runOwn).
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

	/** Processes the queued jobs, in order, as long as the limit allows. */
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

	/**
	 * Processes a job that has already been claimed (status running).
	 * Data phase (0 to 50%) then render phase (50 to 99%), final file, event log.
	 */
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
				// nothing found, or the program named by the configuration is gone or refused: ENGINE_MISSING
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

			// data phase
			$memory = (string)Settings::get('jobMemoryLimit');
			@ini_set('memory_limit', $memory);
			$records = [];
			$provider = self::$dataProvider;
			if ($provider === null && isset($request['ids'], $request['fields'])) {
				// lot L2: same rules as POST Records, with the rights of the requester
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

			// render phase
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
			// the program may have been removed or replaced since the state was established (cache, earlier job of
			// this process, long data phase): checked again just before proc_open, without running it; the path goes
			// to the event log only, and the state is forgotten for the next jobs of this process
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

	/** Cancellation by its creator. */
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

	/** Job of openapi.yaml. @param array<string, mixed> $row @return array<string, mixed> */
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

	/**
	 * Purges (§ c) and recovery of stalled jobs (§ i.8, 6): at the start of
	 * POST Jobs and POST Selection, and in hookPeriodicTask.
	 */
	public static function housekeeping(): void
	{
		$db = self::db();
		$now = time();
		// expired files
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
		// stalled jobs: running without a heartbeat for 120 s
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

	/** Tests only: another root than /proc for mayKillEngine(). */
	public static ?string $procRoot = null;

	/**
	 * May housekeeping send SIGKILL to this process identifier, read from the
	 * database? Only when it is a wkhtmltopdf process (its command line) that
	 * belongs to the user of this PHP process (plan P3): real or effective
	 * user of /proc/<pid>/status, or owner of /proc/<pid> when the status
	 * cannot be read. An identifier reused by another program or another
	 * account is never killed. False without the POSIX extension or /proc.
	 */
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

	/**
	 * After the 202 response (§ i.8, 1): releases the client, then processes the
	 * queue in the same process.
	 */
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
