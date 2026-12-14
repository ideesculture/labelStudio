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
 * Request counters per user and per minute (security plan 1.6), kept in the
 * CompositeCache of Providence (labelstudio namespace), as the browser log
 * already was: a fixed window per minute, no session variable. Without the
 * cache (tests), the counters live in the process. Two requests at the same
 * instant may both read the same count: the limit is a guard against floods,
 * not an exact quota.
 */
final class RateLimit
{
	private const NS = 'labelstudio';

	/** @var array<string, int> counters of the process, when the cache is missing */
	private static array $memory = [];

	/** Tests only: fixed clock (null: time()). */
	public static ?int $now = null;

	private static function now(): int
	{
		return self::$now ?? time();
	}

	private static function key(string $name, int $userId, int $window): string
	{
		return 'rate_' . preg_replace('/[^a-z0-9_]/i', '_', $name) . '_' . $userId . '_' . intdiv(self::now(), max(1, $window));
	}

	/** Calls counted in the current window. */
	public static function count(string $name, int $userId, int $window = 60): int
	{
		$key = self::key($name, $userId, $window);
		if (class_exists('\CompositeCache')) {
			try {
				return (int)(\CompositeCache::fetch($key, self::NS) ?: 0);
			} catch (\Throwable $e) {
				// cache unavailable: counters of the process
			}
		}
		return self::$memory[$key] ?? 0;
	}

	/** Counts one call; returns the new count. */
	public static function add(string $name, int $userId, int $window = 60): int
	{
		$key = self::key($name, $userId, $window);
		$count = self::count($name, $userId, $window) + 1;
		self::$memory[$key] = $count;
		if (class_exists('\CompositeCache')) {
			try {
				\CompositeCache::save($key, $count, self::NS, 2 * $window);
			} catch (\Throwable $e) {
				// cache unavailable: counters of the process
			}
		}
		return $count;
	}

	/** Seconds until the next window (at least 1). */
	public static function retryAfter(int $window = 60): int
	{
		return max(1, $window - self::now() % max(1, $window));
	}

	/** Counts a call: seconds to wait when it goes over the limit, null otherwise. */
	public static function hit(string $name, int $userId, int $limit, int $window = 60): ?int
	{
		return self::add($name, $userId, $window) > $limit ? self::retryAfter($window) : null;
	}

	/** Without counting: seconds to wait when the limit is already reached, null otherwise. */
	public static function reached(string $name, int $userId, int $limit, int $window = 60): ?int
	{
		return self::count($name, $userId, $window) >= $limit ? self::retryAfter($window) : null;
	}

	/** Tests only: forgets the counters of the process. */
	public static function reset(): void
	{
		self::$memory = [];
	}
}
