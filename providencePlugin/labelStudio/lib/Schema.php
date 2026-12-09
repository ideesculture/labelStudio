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

/**
 * État du schéma et migrations numérotées (CONTRAT.md § b.2, b.4).
 * Aucun cache persistant : l'état est calculé une fois par requête.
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

	/** Oublie l'état calculé (après une migration). */
	public static function reset(): void
	{
		self::$tables = null;
		self::$state = null;
		Settings::reset();
	}

	/** @return list<string> tables labelstudio_% présentes */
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
	 * Migrations livrées, triées. @return list<array{version: int, name: string, file: string, kind: string}>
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

	/** Tables créées par les migrations SQL livrées. @return list<string> */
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
	 * État du schéma (SchemaState d'openapi.yaml, plus applied et warnings).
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
						$warnings[] = sprintf('Le fichier de la migration %03d a changé depuis son application.', $v);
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

	/** SchemaState pour l'API (sans clés vides inutiles). @return array<string, mixed> */
	public static function publicState(): array
	{
		return self::state();
	}

	/**
	 * Applique les migrations jusqu'à $target. Recrée aussi les tables
	 * manquantes (état error) en rejouant les migrations SQL appliquées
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
			// réparation : tables manquantes d'une version déjà appliquée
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
					EventLog::err('migrate.error', sprintf('Échec de la migration %03d_%s', $m['version'], $m['name']), [
						'version' => $m['version'], 'error' => $e->getMessage(),
					]);
					self::reset();
					throw new MigrationException(sprintf('Migration %03d_%s : %s', $m['version'], $m['name'], $e->getMessage()), 0, $e);
				}
				$ok = $db->query(
					'INSERT INTO labelstudio_schema (version, name, checksum, plugin_version, applied_on, applied_by) VALUES (?, ?, ?, ?, ?, ?)',
					[$m['version'], $m['name'], (string)sha1_file($m['file']), Plugin::VERSION, time(), $userId]
				);
				if (!$ok) {
					throw new MigrationException('Écriture de labelstudio_schema impossible : ' . self::lastError($db));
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
				EventLog::sys('install.ok', sprintf('Tables labelstudio installées (schéma %d)', $after['version']), [
					'from' => 0, 'to' => $after['version'], 'duration_ms' => (int)round((microtime(true) - $t0) * 1000),
				]);
			} else {
				EventLog::sys('migrate.ok', sprintf('Schéma labelstudio mis à jour de %d à %d', $from, $after['version']), [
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
	 * Découpe une migration SQL selon les règles de 001_initial.sql :
	 * lignes de commentaire retirées, une instruction par bloc terminé par
	 * un point-virgule en fin de ligne. @return list<string>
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
			throw new \RuntimeException("classe $class absente");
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
		return 'erreur SQL';
	}
}

/** Échec d'une migration. */
final class MigrationException extends \RuntimeException
{
}

/** Verrou de migration déjà pris. */
final class LockException extends \RuntimeException
{
}
