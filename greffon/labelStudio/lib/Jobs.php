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
declare(strict_types=1);

namespace LabelStudio;

use LabelStudio\Print\Document;
use LabelStudio\Print\Engine;
use LabelStudio\Print\SheetGrid;
use LabelStudio\Print\Wkhtmltopdf;

/**
 * File de travaux PDF propre au greffon (CONTRAT.md § i.8), table
 * labelstudio_jobs. Aucune écriture dans ca_task_queue (E3), aucun cron
 * requis.
 *
 * La demande enregistrée (colonne request, JSON) contient : template
 * (instantané), sheet (planche effective), ids (dans l'ordre), inputs,
 * today, table, context, set_id, device. Les valeurs des fiches sont lues
 * pendant la phase data par un fournisseur de données : celui du lot L2
 * (RecordData, mêmes règles que Records) ; à défaut, la clé records de la
 * demande (essais, bin/render-fixture.php).
 */
final class Jobs
{
	public const CHUNK = 1000;
	public const STALL_SECONDS = 120;
	public const MAX_RECOVERIES = 2;
	public const PREVIEW_RETENTION = 3600;

	/**
	 * Fournisseur de données : fn(int $tableNum, list<int> $ids, array $template, int $userId, array $request): list<array{id:int,type:?string,values:array<string,string>}>
	 * À défaut, et si la demande porte des champs (fields), RecordData::forJob (lot L2).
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

	/** Dossier d'un travail (0700), hors du répertoire du greffon. */
	public static function jobDir(string $jobKey): string
	{
		return Plugin::tempDir() . '/jobs/' . $jobKey;
	}

	public static function pdfPath(string $jobKey): string
	{
		return Plugin::tempDir() . '/' . $jobKey . '.pdf';
	}

	/**
	 * Enregistre un travail en queued. Les contrôles (moteur, droits, modèle,
	 * gabarits, quotas) sont faits avant, par l'appelant (POST Jobs).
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
			throw new \RuntimeException('Enregistrement du travail impossible.');
		}
		return $jobKey;
	}

	/** @return array<string, mixed>|null ligne brute */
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

	/** Rang dans la file (1 = prochain), ou null. */
	public static function queuePosition(array $row): ?int
	{
		if (($row['status'] ?? '') !== 'queued') {
			return null;
		}
		$res = self::db()->query("SELECT COUNT(*) AS c FROM labelstudio_jobs WHERE status = 'queued' AND job_id < ?", [(int)$row['job_id']]);
		return ($res && $res->nextRow()) ? (int)$res->get('c') + 1 : null;
	}

	/** Prise d'un travail (§ i.8, 2) : vrai si ce processus l'a obtenu. */
	public static function claim(int $jobId): bool
	{
		if (self::runningCount() >= (int)Settings::get('maxConcurrentJobs')) {
			return false;
		}
		$db = self::db();
		$db->query(
			"UPDATE labelstudio_jobs SET status = 'running', phase = 'data', worker_pid = ?, started_on = ?, heartbeat_on = ? WHERE job_id = ? AND status = 'queued'",
			[getmypid(), time(), time(), $jobId]
		);
		$res = $db->query('SELECT worker_pid, status FROM labelstudio_jobs WHERE job_id = ?', [$jobId]);
		return $res && $res->nextRow() && (string)$res->get('status') === 'running' && (int)$res->get('worker_pid') === getmypid();
	}

	/** Traite les travaux en attente, dans l'ordre, tant que la limite le permet. */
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
	 * Traite un travail déjà pris (status running).
	 * Phase data (0 à 50 %) puis render (50 à 99 %), fichier final, journal.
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
				self::fail($row, 'ENGINE_UNAVAILABLE', I18n::t('error.ENGINE_UNAVAILABLE'), $engine['version'] ?? null);
				return;
			}
			$request = json_decode((string)$row['request'], true);
			if (!is_array($request) || !isset($request['template'], $request['sheet'])) {
				self::fail($row, 'ENGINE_FAILED', 'Demande illisible.', $engine['version']);
				return;
			}
			$template = (array)$request['template'];
			$sheet = (array)$request['sheet'];
			$preview = ($row['purpose'] === 'preview');

			// phase data
			$memory = (string)Settings::get('jobMemoryLimit');
			@ini_set('memory_limit', $memory);
			$records = [];
			$provider = self::$dataProvider;
			if ($provider === null && isset($request['ids'], $request['fields'])) {
				// lot L2 : mêmes règles que POST Records, avec les droits du demandeur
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

			// phase render
			self::update($jobId, ['phase' => 'render', 'engine_version' => $engine['version'], 'heartbeat_on' => time()]);
			if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
				throw new \RuntimeException('dossier du travail impossible à créer');
			}
			$doc = Document::printDocument(
				$template, $sheet, $records, (array)($request['inputs'] ?? []), (string)($request['today'] ?? date('d/m/Y')),
				(int)Settings::get('maxPagesServer'), 1, $preview ? 1 : null
			);
			$name = (string)($row['template_name'] ?: ($template['name'] ?? 'labelstudio'));
			file_put_contents($dir . '/document.html', Document::html($doc, $name));
			$paper = SheetGrid::paperSize($sheet);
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
				self::fail($row, (string)$r['errorCode'], (string)$r['message'], $engine['version'], $r['stderrTail'], $details);
				return;
			}
			$final = self::pdfPath($jobKey);
			if (!@rename($r['pdf'], $final)) {
				throw new \RuntimeException('déplacement du PDF impossible');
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
				EventLog::sys('print.server', sprintf('%s a imprimé %d étiquettes (%s, modèle « %s », %d pages)',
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
			self::fail($row, 'ENGINE_FAILED', 'Erreur pendant la génération du PDF.', null, $e->getMessage());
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
		return 'utilisateur ' . $userId;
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
			$data['stderr'] = substr($stderr, -Wkhtmltopdf::STDERR_TAIL);
		}
		EventLog::err('print.server.error', 'Échec d\'un travail PDF (' . $code . ')', $data);
	}

	/** @param array<string, mixed> $row */
	private static function cancelled(array $row, int $labelsDone): void
	{
		self::update((int)$row['job_id'], ['status' => 'cancelled', 'finished_on' => time()]);
		EventLog::sys('print.server.cancel', 'Travail PDF annulé', ['job' => $row['job_key'], 'labels_done' => $labelsDone]);
	}

	/** Annulation par son créateur. */
	public static function cancel(string $jobKey, int $userId): bool
	{
		$row = self::row($jobKey);
		if (!$row || (int)$row['user_id'] !== $userId || !in_array($row['status'], ['queued', 'running'], true)) {
			return false;
		}
		self::update((int)$row['job_id'], ['status' => 'cancelled', 'finished_on' => time()]);
		if ($row['status'] === 'queued') {
			EventLog::sys('print.server.cancel', 'Travail PDF annulé', ['job' => $jobKey, 'labels_done' => 0]);
		}
		return true;
	}

	/** Job d'openapi.yaml. @param array<string, mixed> $row @return array<string, mixed> */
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
	 * Purges (§ c) et reprise des travaux bloqués (§ i.8, 6) : au début de
	 * POST Jobs et POST Selection, et dans hookPeriodicTask.
	 */
	public static function housekeeping(): void
	{
		$db = self::db();
		$now = time();
		// fichiers expirés
		$res = $db->query("SELECT job_id, file_path FROM labelstudio_jobs WHERE status = 'done' AND expires_on IS NOT NULL AND expires_on < ?", [$now]);
		while ($res && $res->nextRow()) {
			$path = (string)$res->get('file_path');
			if ($path !== '' && strncmp($path, Plugin::tempDir() . '/', strlen(Plugin::tempDir()) + 1) === 0) {
				@unlink($path);
			}
			self::update((int)$res->get('job_id'), ['status' => 'expired']);
		}
		$retention = 3600 * (int)Settings::get('pdfRetentionHours');
		$db->query("DELETE FROM labelstudio_jobs WHERE status IN ('expired','error','cancelled') AND created_on < ?", [$now - $retention]);
		$db->query('DELETE FROM labelstudio_selections WHERE created_on < ?', [$now - 3600 * (int)Settings::get('selectionRetentionHours')]);
		// travaux bloqués : running sans battement depuis 120 s
		$res = $db->query("SELECT * FROM labelstudio_jobs WHERE status = 'running' AND heartbeat_on < ?", [$now - self::STALL_SECONDS]);
		while ($res && $res->nextRow()) {
			$row = $res->getRow();
			$pid = (int)$row['engine_pid'];
			if ($pid > 0 && function_exists('posix_kill') && is_file('/proc/' . $pid . '/cmdline')
				&& str_contains((string)file_get_contents('/proc/' . $pid . '/cmdline'), 'wkhtmltopdf')) {
				@posix_kill($pid, 9);
			}
			$request = json_decode((string)$row['request'], true);
			$tries = (int)($request['_recoveries'] ?? 0) + 1;
			if ($tries > self::MAX_RECOVERIES) {
				self::fail($row, 'JOB_STALLED', 'Le travail est resté bloqué.', $row['engine_version'] !== null ? (string)$row['engine_version'] : null);
				continue;
			}
			$request['_recoveries'] = $tries;
			self::update((int)$row['job_id'], [
				'status' => 'queued', 'phase' => null, 'progress' => 0, 'worker_pid' => null, 'engine_pid' => null,
				'request' => json_encode($request, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
			]);
		}
	}

	/**
	 * Après la réponse 202 (§ i.8, 1) : libère le client, puis traite la file
	 * dans le même processus.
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
