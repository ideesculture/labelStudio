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

/**
 * Schema state and numbered migrations (CONTRAT.md § b.2, b.4).
 * No persistent cache: the state is computed once per request.
 */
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

	/** Forgets the computed state (after a migration). */
	public static function reset(): void
	{
		self::$tables = null;
		self::$state = null;
		Settings::reset();
	}

	/** @return list<string> existing labelstudio_% tables */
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

	/**
	 * Shipped migrations, sorted. @return list<array{version: int, name: string, file: string, kind: string}>
	 */
	public static function migrations(): array
	{
		$list = [];
		foreach (glob(Plugin::path('migrations') . '/[0-9][0-9][0-9]_*.{sql,php}', GLOB_BRACE) ?: [] as $file) {
			if (!preg_match('/^(\d{3})_([A-Za-z0-9_-]+)\.(sql|php)$/', basename($file), $m)) {
				continue;
			}
			$list[(int)$m[1]] = ['version' => (int)$m[1], 'name' => $m[2], 'file' => $file, 'kind' => $m[3]];
		}
		ksort($list);
		return array_values($list);
	}

	public static function latest(): int
	{
		$list = self::migrations();
		return $list ? (int)end($list)['version'] : 0;
	}

	/** Tables created by the shipped SQL migrations. @return list<string> */
	public static function expectedTables(): array
	{
		$tables = [];
		foreach (self::migrations() as $m) {
			if ($m['kind'] !== 'sql') {
				continue;
			}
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

	/**
	 * Schema state (SchemaState of openapi.yaml, plus applied and warnings).
	 * @return array<string, mixed>
	 */
	public static function state(): array
	{
		if (self::$state !== null) {
			return self::$state;
		}
		$latest = self::latest();
		$existing = self::existingTables();
		$all = self::migrations();
		$info = static fn (array $m, ?int $on = null): array => [
			'version' => $m['version'], 'name' => $m['name'], 'appliedOn' => Plugin::isoDate($on),
		];

		if (!$existing) {
			return self::$state = [
				'state' => 'absent', 'version' => 0, 'latest' => $latest,
				'pending' => array_map($info, $all), 'missingTables' => self::expectedTables(),
				'applied' => [], 'warnings' => [],
			];
		}

		$version = 0;
		$applied = [];
		$warnings = [];
		if (in_array('labelstudio_schema', $existing, true)) {
			$res = self::db()->query('SELECT version, name, checksum, applied_on FROM labelstudio_schema ORDER BY version');
			$byVersion = [];
			foreach ($all as $m) {
				$byVersion[$m['version']] = $m;
			}
			if ($res) {
				while ($res->nextRow()) {
					$v = (int)$res->get('version');
					$version = max($version, $v);
					$applied[] = ['version' => $v, 'name' => (string)$res->get('name'), 'appliedOn' => Plugin::isoDate((int)$res->get('applied_on'))];
					if (isset($byVersion[$v]) && sha1_file($byVersion[$v]['file']) !== (string)$res->get('checksum')) {
						$warnings[] = I18n::t('schema.warning.checksum', ['version' => sprintf('%03d', $v)]);
					}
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
			'applied' => $applied, 'warnings' => $warnings,
		];
	}

	/** SchemaState for the API (without useless empty keys). @return array<string, mixed> */
	public static function publicState(): array
	{
		return self::state();
	}

	/**
	 * Applies the migrations up to $target. Also recreates the missing
	 * tables (error state) by replaying the SQL migrations already applied
	 * (CREATE TABLE IF NOT EXISTS).
	 *
	 * @return array{applied: list<array<string, mixed>>, schema: array<string, mixed>}
	 * @throws MigrationException|LockException
	 */
	public static function migrate(int $target, ?int $userId): array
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
			// repair: missing tables of a version already applied
			if ($before['state'] === 'error') {
				foreach (self::migrations() as $m) {
					if ($m['version'] <= $from && $m['kind'] === 'sql') {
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
					if ($m['kind'] === 'sql') {
						self::runSql($m['file']);
					} else {
						self::runPhp($m);
					}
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
				$done[] = ['version' => $m['version'], 'name' => $m['name'], 'appliedOn' => Plugin::isoDate(time())];
			}
		} finally {
			$db->query('SELECT RELEASE_LOCK(?)', [self::LOCK_NAME]);
			self::reset();
		}
		$after = self::state();
		if ($done) {
			if ($from === 0) {
				EventLog::sys('install.ok', sprintf('labelstudio tables installed (schema %d)', $after['version']), [
					'from' => 0, 'to' => $after['version'], 'duration_ms' => (int)round((microtime(true) - $t0) * 1000),
				]);
			} else {
				EventLog::sys('migrate.ok', sprintf('labelstudio schema upgraded from %d to %d', $from, $after['version']), [
					'from' => $from, 'to' => $after['version'], 'applied' => array_column($done, 'version'),
				]);
			}
		}
		return ['applied' => $done, 'schema' => $after];
	}

	private static function hasTableAfterReset(string $table): bool
	{
		self::reset();
		return self::hasTable($table);
	}

	/**
	 * Splits an SQL migration according to the rules of 001_initial.sql:
	 * comment lines removed, one statement per block ended by a semicolon
	 * at the end of a line. @return list<string>
	 */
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

	/** @param array{version: int, name: string, file: string, kind: string} $m */
	private static function runPhp(array $m): void
	{
		require_once $m['file'];
		$class = sprintf('LabelStudioMigration%03d', $m['version']);
		if (!class_exists($class)) {
			throw new \RuntimeException("class $class not found");
		}
		(new $class())->up(self::db());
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

/** Failure of a migration. */
final class MigrationException extends \RuntimeException
{
}

/** Migration lock already taken. */
final class LockException extends \RuntimeException
{
}
