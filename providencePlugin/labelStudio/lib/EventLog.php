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
 * Writing to ca_eventlog (CONTRAT.md § h).
 *
 * SYS codes (usage, installations, configuration) and ERR codes (errors)
 * only; source "labelstudio"; message
 * "[<event>] <sentence> <JSON>", 2,000 characters at most.
 *
 * Providence 2.0.12: caLogEvent() writes to the application log (file), not
 * to ca_eventlog. The plugin therefore goes through the core Eventlog class,
 * which writes to ca_eventlog; caLogEvent() is only used as a last resort.
 */
final class EventLog
{
	public const MAX_LENGTH = 2000;

	private const JSON_FLAGS = JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES;

	/** @var array{user_id: int|null, user: string|null} */
	private static array $actor = ['user_id' => null, 'user' => null];

	/** Current user, repeated in every entry. */
	public static function setActor(?int $userId, ?string $userName): void
	{
		self::$actor = ['user_id' => $userId, 'user' => $userName];
	}

	/** @param array<string, mixed> $data */
	public static function sys(string $event, string $sentence, array $data = []): bool
	{
		return self::write('SYS', $event, $sentence, $data);
	}

	/** @param array<string, mixed> $data */
	public static function err(string $event, string $sentence, array $data = []): bool
	{
		return self::write('ERR', $event, $sentence, $data);
	}

	/** @param array<string, mixed> $data */
	public static function format(string $event, string $sentence, array $data = []): string
	{
		$data = array_merge(
			['user_id' => self::$actor['user_id'], 'user' => self::$actor['user'], 'request_id' => Plugin::requestId()],
			$data
		);
		// HTMLPurifier (Eventlog::add) would remove everything that follows a
		// <script> tag in the sentence, JSON included: angle brackets neutralised (batch L2)
		$sentence = strtr($sentence, ['<' => '‹', '>' => '›']);
		$head = '[' . $event . '] ' . trim(preg_replace('/\s+/u', ' ', $sentence) ?? $sentence) . ' ';
		$json = json_encode($data, self::JSON_FLAGS | JSON_PARTIAL_OUTPUT_ON_ERROR);
		if (!is_string($json)) {
			$json = '{}';
		}
		$room = self::MAX_LENGTH - mb_strlen($head);
		if (mb_strlen($json) > $room) {
			// clean truncation: long strings are shortened, then keys are removed
			foreach ($data as $k => $v) {
				if (is_string($v) && mb_strlen($v) > 200) {
					$data[$k] = mb_substr($v, -200);
				}
			}
			$json = (string)json_encode($data, self::JSON_FLAGS | JSON_PARTIAL_OUTPUT_ON_ERROR);
			while (mb_strlen($json) > $room && count($data) > 3) {
				array_pop($data);
				$data['truncated'] = true;
				$json = (string)json_encode($data, self::JSON_FLAGS | JSON_PARTIAL_OUTPUT_ON_ERROR);
			}
			if (mb_strlen($json) > $room) {
				$json = '{"truncated":true}';
				$head = mb_substr($head, 0, self::MAX_LENGTH - 20) . ' ';
			}
		}
		return $head . $json;
	}

	/** @param array<string, mixed> $data */
	private static function write(string $code, string $event, string $sentence, array $data): bool
	{
		$message = self::format($event, $sentence, $data);
		try {
			if (!class_exists('\Eventlog') && defined('__CA_LIB_DIR__') && is_file(__CA_LIB_DIR__ . '/Logging/Eventlog.php')) {
				require_once __CA_LIB_DIR__ . '/Logging/Eventlog.php';
			}
			if (class_exists('\Eventlog')) {
				$entry = ['CODE' => $code, 'SOURCE' => Plugin::LOG_SOURCE, 'MESSAGE' => $message];
				// Eventlog::add() (static) only exists in recent Providence versions; before that, instance log()
				return method_exists('\Eventlog', 'add') ? (bool)\Eventlog::add($entry) : (bool)(new \Eventlog())->log($entry);
			}
			if (function_exists('caLogEvent')) {
				return (bool)caLogEvent($code, $message, Plugin::LOG_SOURCE);
			}
		} catch (\Throwable $e) {
			error_log('labelstudio: event log unavailable: ' . $e->getMessage());
		}
		return false;
	}
}
