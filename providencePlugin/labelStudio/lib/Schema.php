<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Schema state and numbered migrations. */
final class Schema
{
	public const LOCK_NAME = 'labelstudio_migrate';

	private static ?\Db $db = null;
	/** @var list<string>|null */
	private static ?array $tables = null;
	/** @var array<string, mixed>|null */
	private static ?array $state = null;

	public static function db(): \Db
	{
		if (self::$db === null) {
			self::$db = new \Db();
		}
		return self::$db;
	}

	public static function reset(): void
	{
		self::$tables = null;
		self::$state = null;
		Settings::reset();
	}

	/** @return list<string> */
	public static function existingTables(): array
	{
		if (self::$tables !== null) {
			return self::$tables;
		}
		$tables = [];
		$res = self::db()->query("SHOW TABLES LIKE 'labelstudio\\_%'");
		if ($res) {
			while ($res->nextRow()) {
				$row = $res->getRow();
				$name = (string)reset($row);
				if ($name !== '') {
					$tables[] = $name;
				}
			}
		}
		sort($tables);
		return self::$tables = $tables;
	}

	public static function hasTable(string $table): bool
	{
		try {
			return in_array($table, self::existingTables(), true);
		} catch (\Throwable $e) {
			return false;
		}
	}

	/** @return list<array{version: int, name: string, file: string}> */
	public static function migrations(): array
	{
		$list = [];
		foreach (glob(Plugin::path('migrations') . '/[0-9][0-9][0-9]_*.sql') ?: [] as $file) {
			if (!preg_match('/^(\d{3})_([A-Za-z0-9_-]+)\.sql$/', basename($file), $m)) {
				continue;
			}
			$list[(int)$m[1]] = ['version' => (int)$m[1], 'name' => $m[2], 'file' => $file];
		}
		ksort($list);
		return array_values($list);
	}

	public static function latest(): int
	{
		$list = self::migrations();
		return $list ? (int)end($list)['version'] : 0;
	}

	/** @return list<string> */
	public static function expectedTables(): array
	{
		$tables = [];
		foreach (self::migrations() as $m) {
			$sql = (string)file_get_contents($m['file']);
			if (preg_match_all('/CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s+`?(labelstudio_[a-z_]+)`?/i', $sql, $mm)) {
				foreach ($mm[1] as $t) {
					$tables[$t] = true;
				}
			}
		}
		$tables = array_keys($tables);
		sort($tables);
		return $tables;
	}

	/** @return array<string, mixed> */
	public static function state(): array
	{
		if (self::$state !== null) {
			return self::$state;
		}
		$latest = self::latest();
		$existing = self::existingTables();
		$all = self::migrations();
		$info = static fn (array $m): array => ['version' => $m['version'], 'name' => $m['name']];

		if (!$existing) {
			return self::$state = [
				'state' => 'absent', 'version' => 0, 'latest' => $latest,
				'pending' => array_map($info, $all), 'missingTables' => self::expectedTables(),
			];
		}

		$version = 0;
		if (in_array('labelstudio_schema', $existing, true)) {
			$res = self::db()->query('SELECT version FROM labelstudio_schema');
			if ($res) {
				while ($res->nextRow()) {
					$version = max($version, (int)$res->get('version'));
				}
			}
		}

		$missing = array_values(array_diff(self::expectedTables(), $existing));
		$pending = array_values(array_map($info, array_filter($all, static fn (array $m): bool => $m['version'] > $version)));

		if (!in_array('labelstudio_schema', $existing, true) || ($missing && $version >= 1)) {
			$state = 'error';
		} elseif ($version > $latest) {
			$state = 'newer';
		} elseif ($version < $latest) {
			$state = 'outdated';
		} else {
			$state = 'ok';
		}
		return self::$state = [
			'state' => $state, 'version' => $version, 'latest' => $latest,
			'pending' => $pending, 'missingTables' => $missing,
		];
	}

	/**
	 * In the error state, also replays the SQL migrations already applied (CREATE TABLE IF NOT EXISTS).
	 * @throws MigrationException|LockException
	 */
	public static function migrate(int $target, ?int $userId): void
	{
		$db = self::db();
		$res = $db->query("SELECT GET_LOCK(?, 10) AS l", [self::LOCK_NAME]);
		if (!$res || !$res->nextRow() || (int)$res->get('l') !== 1) {
			throw new LockException('lock');
		}
		$t0 = microtime(true);
		$from = 0;
		$done = [];
		try {
			self::reset();
			$before = self::state();
			$from = (int)$before['version'];
			// recreate the missing tables
			if ($before['state'] === 'error') {
				foreach (self::migrations() as $m) {
					if ($m['version'] <= $from) {
						self::runSql($m['file']);
					}
				}
				if (!self::hasTableAfterReset('labelstudio_schema')) {
					$from = 0;
				}
			}
			foreach (self::migrations() as $m) {
				if ($m['version'] <= $from || $m['version'] > $target) {
					continue;
				}
				try {
					self::runSql($m['file']);
				} catch (\Throwable $e) {
					EventLog::err('migrate.error', sprintf('Migration %03d_%s failed', $m['version'], $m['name']), [
						'version' => $m['version'], 'error' => $e->getMessage(),
					]);
					self::reset();
					throw new MigrationException(sprintf('Migration %03d_%s: %s', $m['version'], $m['name'], $e->getMessage()), 0, $e);
				}
				$ok = $db->query(
					'INSERT INTO labelstudio_schema (version, name, checksum, plugin_version, applied_on, applied_by) VALUES (?, ?, ?, ?, ?, ?)',
					[$m['version'], $m['name'], (string)sha1_file($m['file']), Plugin::VERSION, time(), $userId]
				);
				if (!$ok) {
					throw new MigrationException('Cannot write to labelstudio_schema: ' . self::lastError($db));
				}
				$done[] = $m['version'];
			}
		} finally {
			$db->query('SELECT RELEASE_LOCK(?)', [self::LOCK_NAME]);
			self::reset();
		}
		if ($done) {
			$to = self::state()['version'];
			if ($from === 0) {
				EventLog::sys('install.ok', sprintf('labelstudio tables installed (schema %d)', $to), [
					'from' => 0, 'to' => $to, 'duration_ms' => (int)round((microtime(true) - $t0) * 1000),
				]);
			} else {
				EventLog::sys('migrate.ok', sprintf('labelstudio schema upgraded from %d to %d', $from, $to), [
					'from' => $from, 'to' => $to, 'applied' => $done,
				]);
			}
		}
	}

	private static function hasTableAfterReset(string $table): bool
	{
		self::reset();
		return self::hasTable($table);
	}

	/** Comments on their own line; statements end with a semicolon at the end of a line. @return list<string> */
	public static function splitSql(string $sql): array
	{
		$lines = [];
		foreach (preg_split('/\R/', $sql) ?: [] as $line) {
			if (preg_match('/^\s*--/', $line)) {
				continue;
			}
			$lines[] = $line;
		}
		$statements = [];
		foreach (preg_split('/;\s*$/m', implode("\n", $lines)) ?: [] as $stmt) {
			$stmt = trim($stmt);
			if ($stmt !== '') {
				$statements[] = $stmt;
			}
		}
		return $statements;
	}

	private static function runSql(string $file): void
	{
		$db = self::db();
		foreach (self::splitSql((string)file_get_contents($file)) as $stmt) {
			$ok = $db->query($stmt);
			if (!$ok) {
				throw new \RuntimeException(self::lastError($db));
			}
		}
	}

	private static function lastError(\Db $db): string
	{
		if (method_exists($db, 'getErrors')) {
			$errors = $db->getErrors();
			if (is_array($errors) && $errors) {
				return implode('; ', array_map('strval', $errors));
			}
		}
		return 'SQL error';
	}
}

final class MigrationException extends \RuntimeException
{
}

final class LockException extends \RuntimeException
{
}
