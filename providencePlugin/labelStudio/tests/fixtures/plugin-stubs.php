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

	final class Schema
	{
		/** @var array<string, mixed> */
		public static array $state = ['state' => 'ok', 'version' => 1, 'latest' => 1, 'pending' => [], 'missingTables' => [], 'applied' => [], 'warnings' => []];

		/** @return array<string, mixed> */
		public static function state(): array
		{
			return self::$state;
		}

		public static function hasTable(string $table): bool
		{
			return false;
		}

		public static function latest(): int
		{
			return 1;
		}

		public static function db(): never
		{
			throw new \RuntimeException('no database in the unit tests');
		}
	}

	final class Jobs
	{
		/** @var array<string, array<string, mixed>> rows by job key */
		public static array $rows = [];

		/** @return array<string, mixed>|null */
		public static function row(string $jobKey): ?array
		{
			return self::$rows[$jobKey] ?? null;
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
