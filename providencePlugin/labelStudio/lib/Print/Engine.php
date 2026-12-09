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

namespace LabelStudio\Print;

use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Plugin;
use LabelStudio\Settings;

/**
 * Recherche et vérification de wkhtmltopdf, état de blocage
 * (CONTRAT.md § i.1, i.2).
 *
 * Le résultat de la vérification complète est gardé dans CompositeCache
 * (espace labelstudio, clé engine), associé à l'empreinte du programme
 * (chemin, taille, date, inode) et au réglage wkhtmltopdfPath. À chaque
 * requête : recherche et stat() seulement ; vérification complète si
 * l'empreinte a changé, après 24 heures, ou sur demande (EngineCheck).
 */
final class Engine
{
	public const MIN_VERSION = '0.12.6';
	public const CHECK_TTL = 86400;
	public const SELFTEST_TIMEOUT = 10;
	private const CACHE_KEY = 'engine';
	private const CACHE_NS = 'labelstudio';

	/** @var array<string, mixed>|null */
	private static ?array $state = null;

	/**
	 * Candidat retenu : chemin absolu d'un fichier ordinaire exécutable dont
	 * le nom commence par wkhtmltopdf.
	 */
	public static function isValidCandidate(string $path): bool
	{
		if ($path === '' || $path[0] !== '/' || str_contains($path, "\0")) {
			return false;
		}
		if (strncmp(basename($path), 'wkhtmltopdf', 11) !== 0) {
			return false;
		}
		$real = @realpath($path);
		return $real !== false && is_file($real) && is_executable($real);
	}

	/**
	 * Recherche (§ i.1) : réglage, puis external_applications.conf, puis PATH,
	 * /usr/local/bin et /usr/bin. Une source configurée invalide ne retombe
	 * pas sur la suivante.
	 * @return array{path: ?string, source: ?string, state: ?string, reason: ?string}
	 */
	public static function locate(): array
	{
		$setting = (string)(Settings::get('wkhtmltopdfPath') ?? '');
		if ($setting !== '') {
			return self::isValidCandidate($setting)
				? ['path' => $setting, 'source' => 'setting', 'state' => null, 'reason' => null]
				: ['path' => $setting, 'source' => 'setting', 'state' => 'misconfigured', 'reason' => I18n::t('engine.reason.setting_invalid')];
		}
		$providence = null;
		if (function_exists('caGetExternalApplicationPath')) {
			try {
				$providence = caGetExternalApplicationPath('wkhtmltopdf');
			} catch (\Throwable $e) {
				$providence = null;
			}
		}
		if (is_string($providence) && trim($providence) !== '') {
			$providence = trim($providence);
			if (self::isValidCandidate($providence)) {
				return ['path' => $providence, 'source' => 'providence', 'state' => null, 'reason' => null];
			}
			// Providence liste plusieurs chemins par défaut : seul un chemin
			// existant compte comme source configurée.
			if (file_exists($providence)) {
				return ['path' => $providence, 'source' => 'providence', 'state' => 'misconfigured', 'reason' => I18n::t('engine.reason.providence_invalid')];
			}
		}
		$dirs = array_filter(explode(':', (string)getenv('PATH')));
		$dirs[] = '/usr/local/bin';
		$dirs[] = '/usr/bin';
		foreach (array_unique($dirs) as $dir) {
			$candidate = rtrim($dir, '/') . '/wkhtmltopdf';
			if ($dir !== '' && $dir[0] === '/' && self::isValidCandidate($candidate)) {
				return ['path' => $candidate, 'source' => 'path', 'state' => null, 'reason' => null];
			}
		}
		return ['path' => null, 'source' => null, 'state' => 'missing', 'reason' => I18n::t('engine.reason.missing')];
	}

	private static function fingerprint(?string $path): string
	{
		$setting = (string)(Settings::get('wkhtmltopdfPath') ?? '');
		if ($path === null) {
			return 'none|' . $setting;
		}
		$st = @stat($path);
		return implode('|', [$path, $st['size'] ?? 0, $st['mtime'] ?? 0, $st['ino'] ?? 0, $setting]);
	}

	/** @return array<string, mixed>|null */
	private static function cacheFetch(): ?array
	{
		if (!class_exists('\CompositeCache')) {
			return null;
		}
		try {
			$v = \CompositeCache::fetch(self::CACHE_KEY, self::CACHE_NS);
			return is_array($v) ? $v : null;
		} catch (\Throwable $e) {
			return null;
		}
	}

	/** @param array<string, mixed> $value */
	private static function cacheSave(array $value): void
	{
		if (!class_exists('\CompositeCache')) {
			return;
		}
		try {
			\CompositeCache::save(self::CACHE_KEY, $value, self::CACHE_NS, self::CHECK_TTL * 2);
		} catch (\Throwable $e) {
			// cache indisponible : vérification refaite à la requête suivante
		}
	}

	/**
	 * État courant. $allowCheck = false (accroches) : jamais de processus ;
	 * sans résultat valable en cache, l'état est « failing » (non vérifié).
	 * @return array<string, mixed>
	 */
	public static function state(bool $allowCheck = true): array
	{
		if (self::$state !== null) {
			return self::$state;
		}
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		if ($loc['state'] !== null) {
			// absent ou mal configuré : constat sans processus
			$result = self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason']);
			return self::$state = self::remember($result, $fp, $cached);
		}
		if ($cached && ($cached['fingerprint'] ?? '') === $fp && (time() - (int)($cached['checkedTs'] ?? 0)) < self::CHECK_TTL) {
			return self::$state = $cached['result'];
		}
		if (!$allowCheck) {
			return self::result('failing', $loc['path'], $loc['source'], null, null, I18n::t('engine.reason.not_checked'));
		}
		return self::$state = self::check(true);
	}

	public static function isOk(bool $allowCheck = true): bool
	{
		return (self::state($allowCheck)['state'] ?? '') === 'ok';
	}

	/**
	 * Accroches (boutons, bloc des résultats, menu, § i.2) : jamais de
	 * processus. Vrai si l'état est ok ; faux si le programme manque ou est
	 * mal configuré, ou si la dernière vérification connue a échoué. Quand la
	 * vérification de 24 heures est simplement échue (programme trouvé,
	 * empreinte inchangée, dernier résultat ok ou aucun résultat), les boutons
	 * restent proposés : la page hôte refait la vérification au clic. Sinon
	 * les boutons disparaîtraient faute de visite de la page hôte.
	 */
	public static function launchersAllowed(): bool
	{
		$state = self::state(false);
		if (($state['state'] ?? '') === 'ok') {
			return true;
		}
		if (self::$state !== null) {
			// constat définitif de la requête (absent, mal configuré, échec vérifié)
			return false;
		}
		$loc = self::locate();
		if ($loc['state'] !== null) {
			return false;
		}
		$cached = self::cacheFetch();
		if (!$cached) {
			return true;
		}
		if (($cached['fingerprint'] ?? '') !== self::fingerprint($loc['path'])) {
			return true;
		}
		return (($cached['result']['state'] ?? '') === 'ok');
	}

	/**
	 * Vérification complète (§ i.1), sans tenir compte du cache.
	 * @return array<string, mixed>
	 */
	public static function check(bool $updateCache = true): array
	{
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		if ($loc['state'] !== null) {
			$result = self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason']);
		} else {
			$result = self::fullCheck((string)$loc['path'], (string)$loc['source']);
		}
		self::$state = $updateCache ? self::remember($result, $fp, $cached) : $result;
		return self::$state;
	}

	/** @return array<string, mixed> */
	private static function fullCheck(string $path, string $source): array
	{
		if (!function_exists('proc_open')) {
			return self::result('failing', $path, $source, null, null, I18n::t('engine.reason.proc_open'));
		}
		$v = Wkhtmltopdf::version($path);
		if ($v['version'] === null) {
			return self::result('unsupported', $path, $source, null, null, I18n::t('engine.reason.version_unreadable'));
		}
		if (version_compare($v['version'], self::MIN_VERSION, '<')) {
			return self::result('unsupported', $path, $source, $v['version'], $v['patchedQt'], I18n::t('engine.reason.version_old', ['version' => $v['version']]));
		}
		if (!$v['patchedQt']) {
			return self::result('unsupported', $path, $source, $v['version'], false, I18n::t('engine.reason.unpatched', ['version' => $v['version']]));
		}
		// polices : exigées dès que le manifeste du lot L4 est livré
		if (is_file(Plugin::path('fonts/fonts.json')) && !is_readable(Plugin::path('fonts/ttf'))) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.fonts'));
		}
		$tmp = Plugin::tempDir();
		if (!is_dir($tmp) || !is_writable($tmp)) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.tempdir'));
		}
		$dir = $tmp . '/jobs/selftest-' . bin2hex(random_bytes(6));
		if (!@mkdir($dir, 0700, true)) {
			return self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.tempdir'));
		}
		try {
			file_put_contents($dir . '/document.html', Document::html(Document::selftestDocument(), 'labelstudio'));
			$r = Wkhtmltopdf::render($path, $dir, 30, 20, 'labelstudio', self::SELFTEST_TIMEOUT);
			if (!$r['ok'] || $r['pages'] !== 1 || $r['labels'] !== 1) {
				$detail = trim(($r['errorCode'] ?? 'ENGINE_FAILED') . ' ' . ($r['message'] ?? ''));
				$res = self::result('failing', $path, $source, $v['version'], true, I18n::t('engine.reason.selftest', ['detail' => $detail]));
				$res['_stderrTail'] = $r['stderrTail'];
				return $res;
			}
		} finally {
			self::removeDir($dir);
		}
		return self::result('ok', $path, $source, $v['version'], true, null);
	}

	/** @return array<string, mixed> EngineState d'openapi.yaml */
	private static function result(string $state, ?string $path, ?string $source, ?string $version, ?bool $patched, ?string $reason): array
	{
		return [
			'state' => $state,
			'name' => 'wkhtmltopdf',
			'version' => $version,
			'patchedQt' => $patched,
			'path' => $path,
			'source' => $source,
			'reason' => $reason,
			'checkedAt' => Plugin::isoDate(time()),
			'asyncWorker' => function_exists('fastcgi_finish_request'),
			'renderVersion' => Document::usesStub() ? 'stub' : Plugin::VERSION,
		];
	}

	/**
	 * Met le résultat en cache et journalise les changements d'état (§ i.2) :
	 * ERR engine.unavailable à la première détection, à chaque changement,
	 * puis au plus une fois par 24 heures ; SYS engine.ok au retour à ok.
	 * @param array<string, mixed> $result @param array<string, mixed>|null $cached
	 * @return array<string, mixed>
	 */
	private static function remember(array $result, string $fp, ?array $cached, bool $forceOkLog = false): array
	{
		$tail = $result['_stderrTail'] ?? null;
		unset($result['_stderrTail']);
		$prevState = $cached['result']['state'] ?? null;
		$lastErrLog = (int)($cached['lastErrLog'] ?? 0);
		$now = time();
		if ($result['state'] !== 'ok') {
			if ($prevState !== $result['state'] || ($now - $lastErrLog) >= self::CHECK_TTL) {
				$data = ['state' => $result['state'], 'path' => $result['path'], 'source' => $result['source'],
					'version' => $result['version'], 'reason' => $result['reason']];
				if ($tail) {
					$data['stderr'] = $tail;
				}
				EventLog::err('engine.unavailable', 'wkhtmltopdf inutilisable (' . $result['state'] . ')', $data);
				$lastErrLog = $now;
			}
		} elseif ($prevState !== 'ok' || $forceOkLog) {
			EventLog::sys('engine.ok', 'wkhtmltopdf ' . $result['version'] . ' vérifié', [
				'path' => $result['path'], 'source' => $result['source'], 'version' => $result['version'],
			]);
		}
		// un état absent/mal configuré n'est pas « vérifié » : il est recalculé à chaque requête
		self::cacheSave(['fingerprint' => $fp, 'checkedTs' => $now, 'result' => $result, 'lastErrLog' => $lastErrLog]);
		return $result;
	}

	/** EngineCheck : vérification forcée, engine.ok journalisé même si l'état était déjà ok. @return array<string, mixed> */
	public static function checkOnDemand(): array
	{
		$loc = self::locate();
		$fp = self::fingerprint($loc['path']);
		$cached = self::cacheFetch();
		$result = ($loc['state'] !== null)
			? self::result($loc['state'], $loc['path'], $loc['source'], null, null, $loc['reason'])
			: self::fullCheck((string)$loc['path'], (string)$loc['source']);
		return self::$state = self::remember($result, $fp, $cached, true);
	}

	/** Oublie l'état de la requête (après un changement de réglage). */
	public static function reset(): void
	{
		self::$state = null;
	}

	/** Vue publique : path, source et reason réservés au droit configure. @param array<string, mixed> $state @return array<string, mixed> */
	public static function publicView(array $state, bool $configure): array
	{
		if (!$configure) {
			$state['path'] = null;
			$state['source'] = null;
			$state['reason'] = null;
		}
		return $state;
	}

	public static function removeDir(string $dir): void
	{
		if (!is_dir($dir) || is_link($dir)) {
			return;
		}
		foreach (scandir($dir) ?: [] as $f) {
			if ($f === '.' || $f === '..') {
				continue;
			}
			$p = $dir . '/' . $f;
			if (is_dir($p) && !is_link($p)) {
				self::removeDir($p);
			} else {
				@unlink($p);
			}
		}
		@rmdir($dir);
	}
}
