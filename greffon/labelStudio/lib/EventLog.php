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
 * Écriture dans ca_eventlog (CONTRAT.md § h).
 *
 * Codes SYS (utilisations, installations, configuration) et ERR (erreurs)
 * seulement ; source « labelstudio » ; message
 * « [<événement>] <phrase> <JSON> », 2 000 caractères au plus.
 *
 * Providence 2.0.12 : caLogEvent() écrit dans le journal applicatif (fichier),
 * pas dans ca_eventlog. Le greffon passe donc par la classe Eventlog du cœur,
 * qui écrit dans ca_eventlog ; caLogEvent() ne sert qu'en dernier recours.
 */
final class EventLog
{
	public const MAX_LENGTH = 2000;

	private const JSON_FLAGS = JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES;

	/** @var array{user_id: int|null, user: string|null} */
	private static array $actor = ['user_id' => null, 'user' => null];

	/** Utilisateur courant, repris dans toutes les entrées. */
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
		// HTMLPurifier (Eventlog::add) supprimerait tout ce qui suit une balise
		// <script> de la phrase, JSON compris : chevrons neutralisés (lot L2)
		$sentence = strtr($sentence, ['<' => '‹', '>' => '›']);
		$head = '[' . $event . '] ' . trim(preg_replace('/\s+/u', ' ', $sentence) ?? $sentence) . ' ';
		$json = json_encode($data, self::JSON_FLAGS | JSON_PARTIAL_OUTPUT_ON_ERROR);
		if (!is_string($json)) {
			$json = '{}';
		}
		$room = self::MAX_LENGTH - mb_strlen($head);
		if (mb_strlen($json) > $room) {
			// troncature propre : on raccourcit les chaînes longues, puis on retire des clés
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
				// Eventlog::add() (statique) n'existe que dans les Providence récents ; avant, log() d'instance
				return method_exists('\Eventlog', 'add') ? (bool)\Eventlog::add($entry) : (bool)(new \Eventlog())->log($entry);
			}
			if (function_exists('caLogEvent')) {
				return (bool)caLogEvent($code, $message, Plugin::LOG_SOURCE);
			}
		} catch (\Throwable $e) {
			error_log('labelstudio: journal indisponible : ' . $e->getMessage());
		}
		return false;
	}
}
