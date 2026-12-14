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

namespace LabelStudio\Print;

use LabelStudio\EventLog;
use LabelStudio\I18n;
use LabelStudio\Plugin;
use LabelStudio\Settings;

/**
 * The only call to wkhtmltopdf in the plugin (CONTRAT.md § i.4).
 *
 * proc_open with an array of arguments (no shell),
 * reduced environment, access limited to the font files and to the job
 * directory, network proxy closed, timeout with SIGTERM then SIGKILL, check of
 * the output (exit code, LSOK, %PDF-, number of pages).
 *
 * The "patched qt" build segfaults instead of reporting an error when it runs
 * out of file descriptors, and the web server user usually has a soft limit of
 * 1024. render() therefore raises that limit for the child process through
 * prlimit (still without a shell), and reports a process killed by a signal
 * as ENGINE_CRASHED.
 *
 * Isolation (security plan 1.3): prlimit also caps the address space (--as)
 * and the processor time (--cpu) of the rendering process, from the
 * jobMemoryLimit and pdfTimeoutSeconds settings with a margin; the sandbox
 * prefix of conf/labelstudio.conf (sandbox_command, checked by Engine) is put
 * between prlimit and wkhtmltopdf, as array items, never through a shell.
 */
final class Wkhtmltopdf
{
	/** Timeout for reading the version. */
	public const VERSION_TIMEOUT = 2;

	/** Last characters of the error stream kept for the event log. */
	public const STDERR_TAIL = 2000;

	/** Longest line of the engine kept for the event log (logExcerpt). */
	public const LOG_LINE_MAX = 200;

	/** Longest message of an LSERR line kept for the event log (its code is always kept). */
	public const LOG_LSERR_MAX = 120;

	/** Open files limit wanted for the rendering process (soft limit, capped by the hard limit). */
	public const NOFILE_TARGET = 65536;

	/** Where prlimit (util-linux) is looked for. Absent on macOS and BSD: the limit is then left as is. */
	private const PRLIMIT_PATHS = ['/usr/bin/prlimit', '/bin/prlimit'];

	/** Signals worth naming in a message. */
	private const SIGNAL_NAMES = [4 => 'SIGILL', 6 => 'SIGABRT', 7 => 'SIGBUS', 8 => 'SIGFPE', 9 => 'SIGKILL', 11 => 'SIGSEGV', 15 => 'SIGTERM', 24 => 'SIGXCPU'];

	/**
	 * Smallest address space given to the rendering process (bytes): the JIT
	 * of QtWebKit alone reserves 1 to 2 GB of virtual memory.
	 */
	public const MIN_ADDRESS_SPACE = 4 * 1024 * 1024 * 1024;

	/** Address space of the rendering process: this many times jobMemoryLimit, at least MIN_ADDRESS_SPACE. */
	public const ADDRESS_SPACE_FACTOR = 4;

	/**
	 * Limits of the rendering process (security plan 1.3), from the settings:
	 * address space (bytes) and processor time (soft and hard limits, seconds).
	 * Null values when conf/labelstudio.conf has engine_limits = 0.
	 * @return array{as: ?int, cpuSoft: ?int, cpuHard: ?int}
	 */
	public static function limits(string $memoryLimit, int $timeoutSeconds): array
	{
		$off = Plugin::conf('engine_limits');
		if ($off !== null && is_scalar($off) && trim((string)$off) === '0') {
			return ['as' => null, 'cpuSoft' => null, 'cpuHard' => null];
		}
		$bytes = 0;
		if (preg_match('/^([0-9]{1,6})([MG])$/', $memoryLimit, $m)) {
			$bytes = (int)$m[1] * ($m[2] === 'G' ? 1024 * 1024 * 1024 : 1024 * 1024);
		}
		$cpuSoft = 2 * max(1, $timeoutSeconds) + 30;
		return ['as' => max(self::MIN_ADDRESS_SPACE, self::ADDRESS_SPACE_FACTOR * $bytes), 'cpuSoft' => $cpuSoft, 'cpuHard' => $cpuSoft + 30];
	}

	/**
	 * Reads "wkhtmltopdf X.Y.Z[.W] (with patched qt)".
	 * @return array{version: ?string, patchedQt: bool, raw: string}
	 */
	public static function version(string $binary): array
	{
		// same conditions as a rendering (plan 1.3): limits of prlimit, sandbox if one is configured
		$sandbox = Engine::sandbox();
		if ($sandbox['error'] !== null) {
			return ['version' => null, 'patchedQt' => false, 'raw' => ''];
		}
		$args = [$binary, '--version'];
		$plain = array_merge($sandbox['command'], $args);
		$limited = self::command($args, $sandbox['command'], self::limits((string)Settings::get('jobMemoryLimit'), self::VERSION_TIMEOUT));
		$r = self::run($limited, sys_get_temp_dir(), self::VERSION_TIMEOUT);
		if ($limited !== $plain && $r['exitCode'] !== 0 && preg_match('/^prlimit: /m', $r['stderr'])) {
			$r = self::run($plain, sys_get_temp_dir(), self::VERSION_TIMEOUT);
		}
		$raw = trim($r['stdout'] . "\n" . $r['stderr']);
		$version = null;
		if (preg_match('/wkhtmltopdf\s+(\d+\.\d+\.\d+(?:\.\d+)?)/i', $raw, $m)) {
			$version = $m[1];
		}
		return ['version' => $version, 'patchedQt' => (bool)preg_match('/with patched qt/i', $raw), 'raw' => mb_substr($raw, 0, 200)];
	}

	/**
	 * Arguments of § i.4, in this order.
	 * @return list<string>
	 */
	public static function arguments(string $binary, float $pageWidthMm, float $pageHeightMm, string $title, string $jobDir): array
	{
		$mm = static fn (float $v): string => rtrim(rtrim(sprintf('%.3F', $v), '0'), '.') . 'mm';
		$title = trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $title) ?? '');
		return [
			$binary,
			'--encoding', 'utf-8',
			'--page-width', $mm($pageWidthMm), '--page-height', $mm($pageHeightMm),
			'--margin-top', '0', '--margin-right', '0', '--margin-bottom', '0', '--margin-left', '0',
			'--disable-smart-shrinking', '--zoom', '1', '--dpi', '300',
			'--print-media-type', '--background', '--image-dpi', '600', '--image-quality', '94',
			'--no-outline', '--disable-external-links', '--disable-internal-links',
			'--disable-local-file-access', '--allow', Plugin::path('fonts/ttf'), '--allow', $jobDir,
			'--proxy', 'http://127.0.0.1:1',
			'--load-error-handling', 'abort', '--load-media-error-handling', 'abort',
			'--enable-javascript', '--no-stop-slow-scripts', '--debug-javascript',
			'--window-status', 'labelstudio-ready',
			'--title', ($title === '' ? 'labelstudio' : mb_substr($title, 0, 200)),
			$jobDir . '/document.html', $jobDir . '/document.pdf',
		];
	}

	/**
	 * Prefixes the command with prlimit so that the child process gets a higher
	 * soft limit of open files. No shell is involved: prlimit replaces itself
	 * with the program (same pid, same signals).
	 *
	 * Returns the arguments unchanged when prlimit or the POSIX extension is
	 * missing, or when the current limit is already high enough. The target is
	 * capped by the hard limit, which an unprivileged user cannot exceed.
	 *
	 * @param list<string> $args
	 * @return list<string>
	 */
	public static function withFileLimit(array $args): array
	{
		return self::withLimits($args, null, null, null);
	}

	/** Path of prlimit, or null. Tests may give another (false: none). */
	public static string|false|null $prlimitOverride = null;

	/** Current limits of the process (posix_getrlimit), or null. Tests may give others. @var array<string, mixed>|null */
	public static ?array $rlimitOverride = null;

	private static function prlimit(): ?string
	{
		if (self::$prlimitOverride !== null) {
			return self::$prlimitOverride === false ? null : self::$prlimitOverride;
		}
		foreach (self::PRLIMIT_PATHS as $prlimit) {
			if (@is_executable($prlimit)) {
				return $prlimit;
			}
		}
		return null;
	}

	/** @return array<string, mixed>|null */
	private static function currentLimits(): ?array
	{
		if (self::$rlimitOverride !== null) {
			return self::$rlimitOverride;
		}
		if (!function_exists('posix_getrlimit')) {
			return null;
		}
		$limits = @posix_getrlimit();
		return is_array($limits) ? $limits : null;
	}

	/**
	 * Prefixes the command with prlimit: open files (soft limit raised, as in
	 * withFileLimit), address space and processor time (lowered, plan 1.3).
	 * Each target is capped by the current hard limit, which an unprivileged
	 * user cannot exceed. Arguments unchanged when prlimit is missing or when
	 * no limit needs to be set.
	 *
	 * @param list<string> $args
	 * @return list<string>
	 */
	public static function withLimits(array $args, ?int $asBytes, ?int $cpuSoft, ?int $cpuHard): array
	{
		$prlimit = self::prlimit();
		if ($prlimit === null) {
			return $args;
		}
		$limits = self::currentLimits() ?? [];
		$hardOf = static function (string $name) use ($limits): ?int {
			$v = $limits['hard ' . $name] ?? null;
			return is_numeric($v) ? (int)$v : null;
		};
		$options = [];
		if (isset($limits['soft openfiles'])) {
			$hard = $hardOf('openfiles');
			$target = $hard !== null ? min(self::NOFILE_TARGET, $hard) : self::NOFILE_TARGET;
			if (is_numeric($limits['soft openfiles']) && (int)$limits['soft openfiles'] < $target) {
				// "N:" sets the soft limit only
				$options[] = '--nofile=' . $target . ':';
			}
		}
		if ($asBytes !== null && $asBytes > 0) {
			$hard = $hardOf('totalmem');
			$value = $hard !== null ? min($asBytes, $hard) : $asBytes;
			$options[] = '--as=' . $value . ':' . $value;
		}
		if ($cpuSoft !== null && $cpuSoft > 0) {
			$hard = $hardOf('cpu');
			$h = max($cpuSoft, (int)$cpuHard);
			$h = $hard !== null ? min($h, $hard) : $h;
			$options[] = '--cpu=' . min($cpuSoft, $h) . ':' . $h;
		}
		if (!$options) {
			return $args;
		}
		return array_merge([$prlimit], $options, ['--'], $args);
	}

	/**
	 * Full command line of a rendering: [prlimit … --] [sandbox prefix] wkhtmltopdf …
	 * @param list<string> $args arguments of wkhtmltopdf (arguments())
	 * @param list<string> $sandbox validated prefix (Engine::sandbox()), or []
	 * @param array{as: ?int, cpuSoft: ?int, cpuHard: ?int} $limits
	 * @return list<string>
	 */
	public static function command(array $args, array $sandbox, array $limits): array
	{
		return self::withLimits(array_merge($sandbox, $args), $limits['as'], $limits['cpuSoft'], $limits['cpuHard']);
	}

	/** "SIGSEGV", or "signal N" for a signal without a usual name. */
	public static function signalName(int $signal): string
	{
		return self::SIGNAL_NAMES[$signal] ?? ('signal ' . $signal);
	}

	/**
	 * Produces $jobDir/document.pdf from $jobDir/document.html.
	 *
	 * @param callable(int $page, int $pages, int $pid): void|null $onProgress
	 * @param callable(): bool|null $shouldCancel
	 * @return array{ok: bool, errorCode: ?string, message: ?string, renderCode: ?string, pages: int, labels: int,
	 *               exitCode: int, signal: int, durationMs: int, stderrTail: string, pdf: string, bytes: int, pid: int}
	 */
	public static function render(
		string $binary,
		string $jobDir,
		float $pageWidthMm,
		float $pageHeightMm,
		string $title,
		int $timeoutSeconds,
		?callable $onProgress = null,
		?callable $shouldCancel = null
	): array {
		$pdf = $jobDir . '/document.pdf';
		@unlink($pdf);
		$args = self::arguments($binary, $pageWidthMm, $pageHeightMm, $title, $jobDir);
		$lastPage = 0;
		$totalPages = 0;
		$progress = static function (string $chunk, int $pid) use (&$lastPage, &$totalPages, $onProgress): void {
			if (preg_match_all('/Page\s+(\d+)\s+of\s+(\d+)/', $chunk, $m, PREG_SET_ORDER)) {
				foreach ($m as $hit) {
					$lastPage = max($lastPage, (int)$hit[1]);
					$totalPages = max($totalPages, (int)$hit[2]);
				}
				if ($onProgress) {
					$onProgress($lastPage, $totalPages, $pid);
				}
			}
		};
		$sandbox = Engine::sandbox();
		if ($sandbox['error'] !== null) {
			// never run without the sandbox that the configuration asks for
			return [
				'ok' => false, 'errorCode' => 'ENGINE_FAILED', 'message' => $sandbox['error'], 'renderCode' => null,
				'pages' => 0, 'labels' => 0, 'exitCode' => -1, 'signal' => 0, 'durationMs' => 0,
				'stderrTail' => '', 'pdf' => $pdf, 'bytes' => 0, 'pid' => 0,
			];
		}
		$plain = array_merge($sandbox['command'], $args);
		$limited = self::command($args, $sandbox['command'], self::limits((string)Settings::get('jobMemoryLimit'), $timeoutSeconds));
		$r = self::run($limited, $jobDir, $timeoutSeconds, $progress, $shouldCancel);
		if ($limited !== $plain && !$r['cancelled'] && !$r['timedOut'] && $r['exitCode'] !== 0 && preg_match('/^prlimit: /m', $r['stderr'])) {
			// prlimit itself refused to set the limits: run the program (still in its sandbox) with the limits as they are
			EventLog::err('engine.limits_refused', 'prlimit refused the limits of the rendering process', ['stderr' => mb_substr(self::logExcerpt($r['stderr']), 0, 500)]);
			$lastPage = 0;
			$totalPages = 0;
			$r = self::run($plain, $jobDir, $timeoutSeconds, $progress, $shouldCancel);
		}
		$stderr = $r['stderr'];
		@file_put_contents($jobDir . '/engine.log', $stderr);
		$out = [
			'ok' => false, 'errorCode' => null, 'message' => null, 'renderCode' => null,
			'pages' => 0, 'labels' => 0, 'exitCode' => $r['exitCode'], 'signal' => $r['signal'], 'durationMs' => $r['durationMs'],
			// filtered (security plan 2.8): the tail goes to the event log
			'stderrTail' => self::logExcerpt($stderr), 'pdf' => $pdf, 'bytes' => 0, 'pid' => $r['pid'],
		];
		if ($r['cancelled']) {
			$out['errorCode'] = 'CANCELLED';
			$out['message'] = I18n::t('print.error.cancelled');
			return $out;
		}
		if ($r['timedOut']) {
			$out['errorCode'] = 'ENGINE_TIMEOUT';
			$out['message'] = I18n::t('print.error.timeout', ['seconds' => $timeoutSeconds]);
			return $out;
		}
		// Killed by a signal we did not send: a crash of the engine, not an error
		// of the document. Without a shell the signal is read from the process
		// status; exit codes 128 + N cover a wrapper that would report it that way.
		$signal = $r['signal'];
		if ($signal === 0 && in_array($r['exitCode'], [132, 134, 135, 136, 139, 152], true)) {
			$signal = $r['exitCode'] - 128;
		}
		if ($signal > 0) {
			$out['signal'] = $signal;
			$out['errorCode'] = 'ENGINE_CRASHED';
			// SIGSEGV and SIGABRT: also what a process gets at the address space limit; SIGXCPU: processor time limit
			$out['message'] = (stripos($stderr, 'Too many open files') !== false || in_array($signal, [6, 11, 24], true))
				? I18n::t('print.error.crashed_resources', ['signal' => self::signalName($signal)])
				: I18n::t('print.error.crashed', ['signal' => self::signalName($signal)]);
			return $out;
		}
		if (preg_match('/LSERR:([A-Z0-9_]+):([^\r\n]*)/', $stderr, $m)) {
			$out['errorCode'] = 'ENGINE_RENDER_ERROR';
			$out['renderCode'] = $m[1];
			$out['message'] = I18n::t('print.error.render', ['code' => $m[1]]);
			return $out;
		}
		if ($r['exitCode'] !== 0) {
			if (preg_match('/(ConnectionRefused|HostNotFound|ProtocolUnknown|ContentNotFound|ContentAccessDenied|ContentOperationNotPermitted|Blocked access|Failed loading|Failed to load|Network Error|ProxyConnection)/i', $stderr)) {
				$out['errorCode'] = 'ENGINE_RESOURCE_BLOCKED';
				$out['message'] = I18n::t('print.error.resource_blocked');
			} else {
				$out['errorCode'] = 'ENGINE_FAILED';
				$out['message'] = I18n::t('print.error.engine_failed', ['code' => $r['exitCode']]);
			}
			return $out;
		}
		if (!preg_match_all('/LSOK:(\d+):(\d+)/', $stderr, $mm, PREG_SET_ORDER)) {
			$out['errorCode'] = 'ENGINE_FAILED';
			$out['message'] = I18n::t('print.error.no_confirmation');
			return $out;
		}
		$last = end($mm);
		$lsPages = (int)$last[1];
		$out['labels'] = (int)$last[2];
		$head = is_file($pdf) ? (string)file_get_contents($pdf, false, null, 0, 5) : '';
		$size = is_file($pdf) ? (int)filesize($pdf) : 0;
		if ($size === 0 || $head !== '%PDF-') {
			$out['errorCode'] = 'ENGINE_FAILED';
			$out['message'] = I18n::t('print.error.pdf_invalid');
			return $out;
		}
		$pdfPages = self::countPdfPages($pdf);
		if ($lsPages !== $pdfPages || ($totalPages > 0 && $totalPages !== $pdfPages)) {
			$out['errorCode'] = 'ENGINE_OUTPUT_MISMATCH';
			$out['message'] = I18n::t('print.error.page_mismatch', ['rendered' => $lsPages, 'pdf' => $pdfPages, 'engine' => $totalPages]);
			$out['pages'] = $pdfPages;
			return $out;
		}
		$out['ok'] = true;
		$out['pages'] = $pdfPages;
		$out['bytes'] = $size;
		return $out;
	}

	/**
	 * Part of the error stream of wkhtmltopdf that may go to the event log
	 * (security plan 2.8). With --debug-javascript the console of the page
	 * comes out there, and the page holds the values of the records: only the
	 * lines of the rendering engine are kept as they are (LSOK:pages:labels,
	 * LSCHECK:name:ok|ko, LSERR:CODE with its message cut to LOG_LSERR_MAX
	 * characters); the other messages of the page script (source:line text)
	 * are left out and counted; the messages of wkhtmltopdf itself (loading,
	 * network errors, Qt) are kept, each cut to LOG_LINE_MAX characters. The
	 * last $max characters of the result are returned.
	 */
	public static function logExcerpt(string $stderr, int $max = self::STDERR_TAIL): string
	{
		$out = [];
		$left = 0;
		foreach (preg_split('/\r\n|\r|\n/', $stderr) ?: [] as $line) {
			$line = trim((string)preg_replace('/[\x00-\x1F\x7F]+/', ' ', $line));
			if ($line === '' || preg_match('/^\[[\s=>]*\]/', $line)) {
				// empty lines and progress bars
				continue;
			}
			if (preg_match('/(LSOK:\d+:\d+|LSCHECK:[A-Za-z0-9_.-]{1,40}:(?:ok|ko))/', $line, $m)) {
				// details of LSCHECK left out: only the name and the outcome
				$out[] = $m[1];
				continue;
			}
			if (preg_match('/LSERR:([A-Z0-9_]{1,40}):?(.*)$/', $line, $m)) {
				$out[] = 'LSERR:' . $m[1] . ($m[2] !== '' ? ':' . mb_substr($m[2], 0, self::LOG_LSERR_MAX) : '');
				continue;
			}
			if (preg_match('/LS[A-Z]{2,10}:/', $line) || preg_match('/^(?:Warning:\s*)?\S*:\d+\s/', $line)) {
				// other lines of the page script (LSCASE, console messages, script errors): may hold record values
				$left++;
				continue;
			}
			$out[] = mb_substr($line, 0, self::LOG_LINE_MAX);
		}
		if ($left > 0) {
			$out[] = '[' . $left . ' message(s) of the page script left out]';
		}
		$text = implode("\n", $out);
		if (mb_strlen($text) > $max) {
			$text = mb_substr($text, -$max);
		}
		return $text;
	}

	/** Number of /Type /Page objects of a PDF (wkhtmltopdf does not use object streams). */
	public static function countPdfPages(string $file): int
	{
		$data = (string)file_get_contents($file);
		return (int)preg_match_all('#/Type\s*/Page(?![A-Za-z])#', $data);
	}

	/**
	 * Runs a program without a shell, with a timeout.
	 * @param list<string> $args
	 * @return array{exitCode: int, signal: int, stdout: string, stderr: string, timedOut: bool, cancelled: bool, durationMs: int, pid: int}
	 *         signal: number of the signal that ended the process (0 if it exited by itself)
	 */
	public static function run(array $args, string $cwd, int $timeoutSeconds, ?callable $onStderr = null, ?callable $shouldCancel = null): array
	{
		$t0 = microtime(true);
		$result = ['exitCode' => -1, 'signal' => 0, 'stdout' => '', 'stderr' => '', 'timedOut' => false, 'cancelled' => false, 'durationMs' => 0, 'pid' => 0];
		if (!function_exists('proc_open')) {
			$result['stderr'] = 'proc_open unavailable';
			return $result;
		}
		$env = ['PATH' => '/usr/bin:/bin', 'LANG' => 'C.UTF-8', 'HOME' => $cwd, 'TMPDIR' => $cwd];
		$proc = @proc_open($args, [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes, $cwd, $env);
		if (!is_resource($proc)) {
			$result['stderr'] = 'unable to start the process';
			return $result;
		}
		fclose($pipes[0]);
		stream_set_blocking($pipes[1], false);
		stream_set_blocking($pipes[2], false);
		// first status of the ended process, kept: PHP reaps the child on the call that sees it ended, and later calls
		// give exitcode -1, signaled false (a crash right after the start would read as an ordinary failure)
		$final = null;
		$status = self::status($proc, $final);
		$result['pid'] = (int)($status['pid'] ?? 0);
		$deadline = $t0 + $timeoutSeconds;
		$exit = null;
		$lastCancelCheck = 0.0;
		while (true) {
			$read = [$pipes[1], $pipes[2]];
			$w = null;
			$e = null;
			if (@stream_select($read, $w, $e, 0, 200000) > 0) {
				foreach ($read as $pipe) {
					$chunk = (string)fread($pipe, 65536);
					if ($pipe === $pipes[1]) {
						$result['stdout'] .= $chunk;
					} else {
						$result['stderr'] .= $chunk;
						if ($onStderr && $chunk !== '') {
							$onStderr($chunk, $result['pid']);
						}
					}
				}
			}
			$status = self::status($proc, $final);
			if (!$status['running']) {
				$exit = (int)$status['exitcode'];
				if (!empty($status['signaled'])) {
					$result['signal'] = (int)$status['termsig'];
				}
				break;
			}
			$now = microtime(true);
			if ($shouldCancel && $now - $lastCancelCheck >= 1.0) {
				$lastCancelCheck = $now;
				if ($shouldCancel()) {
					$result['cancelled'] = true;
					self::terminate($proc, $final);
					break;
				}
			}
			if ($now > $deadline) {
				$result['timedOut'] = true;
				self::terminate($proc, $final);
				break;
			}
		}
		$result['stdout'] .= (string)stream_get_contents($pipes[1]);
		$result['stderr'] .= (string)stream_get_contents($pipes[2]);
		fclose($pipes[1]);
		fclose($pipes[2]);
		$closed = proc_close($proc);
		$result['exitCode'] = $exit ?? ($final !== null ? (int)$final['exitcode'] : $closed);
		$result['durationMs'] = (int)round((microtime(true) - $t0) * 1000);
		return $result;
	}

	/**
	 * Status of the process, the first ended status being kept in $final and
	 * returned from then on: only the call that reaps the child reads its exit
	 * code and signal (PHP 8.3+), every later call gives -1 and no signal.
	 * @param resource $proc
	 * @param array<string, mixed>|null $final
	 * @return array<string, mixed>
	 */
	private static function status($proc, ?array &$final): array
	{
		if ($final !== null) {
			return $final;
		}
		$s = proc_get_status($proc);
		if (!$s['running']) {
			$final = $s;
		}
		return $s;
	}

	/**
	 * SIGTERM, then SIGKILL after 5 s.
	 * @param resource $proc
	 * @param array<string, mixed>|null $final first ended status (see status())
	 */
	private static function terminate($proc, ?array &$final): void
	{
		if ($final !== null) {
			return;
		}
		proc_terminate($proc, 15);
		$until = microtime(true) + 5;
		while (microtime(true) < $until) {
			$s = self::status($proc, $final);
			if (!$s['running']) {
				return;
			}
			usleep(100000);
		}
		proc_terminate($proc, 9);
	}
}
