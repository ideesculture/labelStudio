<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Requests per user and time window, in CompositeCache.
 * Not atomic: a guard against floods, not an exact quota.
 */
final class RateLimit
{
	private const NS = 'labelstudio';

	/** Seconds. */
	private const WINDOW = 60;

	/** Fallback without cache. @var array<string, int> */
	private static array $memory = [];

	/** Tests only. */
	public static ?int $now = null;

	private static function now(): int
	{
		return self::$now ?? time();
	}

	private static function key(string $name, int $userId): string
	{
		return 'rate_' . preg_replace('/[^a-z0-9_]/i', '_', $name) . '_' . $userId . '_' . intdiv(self::now(), self::WINDOW);
	}

	public static function count(string $name, int $userId): int
	{
		$key = self::key($name, $userId);
		if (class_exists('\CompositeCache')) {
			try {
				return (int)(\CompositeCache::fetch($key, self::NS) ?: 0);
			} catch (\Throwable $e) {
				// cache unavailable: in-process counters
			}
		}
		return self::$memory[$key] ?? 0;
	}

	public static function add(string $name, int $userId): int
	{
		$key = self::key($name, $userId);
		$count = self::count($name, $userId) + 1;
		self::$memory[$key] = $count;
		if (class_exists('\CompositeCache')) {
			try {
				\CompositeCache::save($key, $count, self::NS, 2 * self::WINDOW);
			} catch (\Throwable $e) {
				// cache unavailable: in-process counters
			}
		}
		return $count;
	}

	/** Seconds until the next window. */
	public static function retryAfter(): int
	{
		return max(1, self::WINDOW - self::now() % self::WINDOW);
	}

	/** Counts a call. Returns the seconds to wait when over the limit, null otherwise. */
	public static function hit(string $name, int $userId, int $limit): ?int
	{
		return self::add($name, $userId) > $limit ? self::retryAfter() : null;
	}

	/** Same as hit(), without counting. */
	public static function reached(string $name, int $userId, int $limit): ?int
	{
		return self::count($name, $userId) >= $limit ? self::retryAfter() : null;
	}
}
