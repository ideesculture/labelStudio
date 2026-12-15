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
 * Stand-ins for the plugin classes that need a database or wkhtmltopdf, used
 * by tests/controllers-unit.php: loaded before the autoloader, which then never
 * loads lib/Schema.php, lib/Jobs.php or lib/Print/Engine.php. Their answers are
 * set by the test through the public static properties.
 */
declare(strict_types=1);

namespace LabelStudio {

	if (PHP_SAPI !== 'cli') {
		exit(1);
	}

	final class Schema
	{
		/** @var array<string, mixed> */
		public static array $state = ['state' => 'ok', 'version' => 1, 'latest' => 1, 'pending' => [], 'missingTables' => [], 'applied' => [], 'warnings' => []];

		/** @return array<string, mixed> */
		public static function state(): array
		{
			return self::$state;
		}

		/** @var list<string> tables that exist (Settings reads labelstudio_settings through db()) */
		public static array $tables = [];

		/** Database stand-in (query() returning rows), or null. */
		public static ?object $db = null;

		public static function hasTable(string $table): bool
		{
			return in_array($table, self::$tables, true);
		}

		public static function latest(): int
		{
			return 1;
		}

		/** Message of the MigrationException thrown by migrate() (null: the migration succeeds). */
		public static ?string $migrateError = null;

		/** @return array<string, mixed> */
		public static function migrate(int $target, ?int $userId): array
		{
			if (self::$migrateError !== null) {
				throw new MigrationException(self::$migrateError);
			}
			return ['applied' => [], 'schema' => self::$state];
		}

		public static function db(): object
		{
			if (self::$db === null) {
				throw new \RuntimeException('no database in the unit tests');
			}
			return self::$db;
		}
	}

	/** Failure of a migration (lib/Schema.php). */
	final class MigrationException extends \RuntimeException
	{
	}

	/** Migration lock already taken (lib/Schema.php). */
	final class LockException extends \RuntimeException
	{
	}

	final class Jobs
	{
		/** @var array<string, array<string, mixed>> rows by job key */
		public static array $rows = [];

		/** Jobs queued or running of the user (quota of plan 1.6). */
		public static int $active = 0;

		/** Calls that matter to the tests: create, runOwn:<key>, runQueue. @var list<string> */
		public static array $calls = [];

		/** @return array<string, mixed>|null */
		public static function row(string $jobKey): ?array
		{
			return self::$rows[$jobKey] ?? null;
		}

		public static function housekeeping(): void
		{
		}

		public static function activeCount(int $userId): int
		{
			return self::$active;
		}

		/** @param array<string, mixed> $request */
		public static function create(array $request, int $userId, ?int $templateId, string $templateName, int $tableNum, ?string $selKey, string $purpose): string
		{
			static $n = 0;
			$key = sprintf('%032x', 0xa000 + $n++);
			self::$calls[] = 'create';
			self::$rows[$key] = ['job_key' => $key, 'status' => 'queued', 'user_id' => $userId, 'purpose' => $purpose];
			return $key;
		}

		/** Jobs being rendered by other processes; runOwn() fails while it reaches $maxConcurrent. */
		public static int $busy = 0;

		public static int $maxConcurrent = 2;

		/** Mode of the server: true for PHP-FPM (fastcgi_finish_request), false for mod_php. */
		public static bool $fastcgi = false;

		/** Same rules as the real class: claims the job if it is queued and a place is free, renders it (done). */
		public static function runOwn(string $jobKey): bool
		{
			self::$calls[] = 'runOwn:' . $jobKey;
			if ((self::$rows[$jobKey]['status'] ?? '') !== 'queued' || self::$busy >= self::$maxConcurrent) {
				return false;
			}
			self::$rows[$jobKey]['status'] = 'done';
			return true;
		}

		public static function queuedCount(): int
		{
			return count(array_filter(self::$rows, static fn (array $r): bool => ($r['status'] ?? '') === 'queued'));
		}

		public static function continueAfterResponse(): bool
		{
			if (!self::$fastcgi) {
				return false;
			}
			self::$calls[] = 'continueAfterResponse';
			return true;
		}

		public static function runQueue(int $max = 50): int
		{
			self::$calls[] = 'runQueue';
			return 0;
		}

		public static function continueInBackground(): void
		{
			self::$calls[] = 'continueInBackground';
		}

		/** @param array<string, mixed> $row @return array<string, mixed> */
		public static function toApi(array $row): array
		{
			return ['id' => (string)($row['job_key'] ?? ''), 'status' => (string)($row['status'] ?? '')];
		}
	}

	/** Saved templates: one visible template, given by the test. */
	final class TemplateStore
	{
		/** @var array<string, mixed>|null */
		public static ?array $row = null;

		/** @return array<string, mixed> */
		public static function getVisible(object $user, int $id): array
		{
			if (self::$row === null || (int)self::$row['template_id'] !== $id) {
				throw new ApiException('NOT_FOUND');
			}
			return self::$row;
		}

		/** @param array<string, mixed> $row @return array<string, array<string, mixed>> */
		public static function fieldsOf(array $row): array
		{
			return [];
		}
	}
}

namespace LabelStudio\Print {

	final class Engine
	{
		/** When true, checkOnDemand() fails as an unexpected error would. */
		public static bool $fail = false;

		/** @return array<string, mixed> */
		public static function checkOnDemand(): array
		{
			if (self::$fail) {
				throw new \RuntimeException('unexpected failure');
			}
			return ['state' => 'ok', 'version' => 'stub'];
		}

		/** @return array<string, mixed> */
		public static function state(bool $allowCheck = true): array
		{
			return ['state' => 'ok'];
		}

		/** Reason that missing() gives (program removed or refused since the last check), null: still there. */
		public static ?string $missing = null;

		/** Stages for which missing() was asked. @var list<string> */
		public static array $missingCalls = [];

		/** @param array<string, mixed> $state */
		public static function missing(array $state, string $stage, ?string $job = null): ?string
		{
			self::$missingCalls[] = $stage;
			return self::$missing;
		}

		public static function isOk(bool $allowCheck = true): bool
		{
			return true;
		}

		/** @return array<string, mixed> */
		public static function publicView(array $state, bool $configure): array
		{
			return ['state' => (string)($state['state'] ?? '')];
		}
	}
}
