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

use LabelStudio\I18n;
use LabelStudio\Plugin;

/**
 * The only call to wkhtmltopdf in the plugin (CONTRAT.md § i.4).
 *
 * proc_open with an array of arguments (no shell),
 * reduced environment, access limited to the font files and to the job
 * directory, network proxy closed, timeout with SIGTERM then SIGKILL, check of
 * the output (exit code, LSOK, %PDF-, number of pages).
 */
final class Wkhtmltopdf
{
	/** Timeout for reading the version. */
	public const VERSION_TIMEOUT = 2;

	/** Last characters of the error stream kept for the event log. */
	public const STDERR_TAIL = 2000;

	/**
	 * Reads "wkhtmltopdf X.Y.Z[.W] (with patched qt)".
	 * @return array{version: ?string, patchedQt: bool, raw: string}
	 */
	public static function version(string $binary): array
	{
		$r = self::run([$binary, '--version'], sys_get_temp_dir(), self::VERSION_TIMEOUT);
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
	 * Produces $jobDir/document.pdf from $jobDir/document.html.
	 *
	 * @param callable(int $page, int $pages, int $pid): void|null $onProgress
	 * @param callable(): bool|null $shouldCancel
	 * @return array{ok: bool, errorCode: ?string, message: ?string, renderCode: ?string, pages: int, labels: int,
	 *               exitCode: int, durationMs: int, stderrTail: string, pdf: string, bytes: int, pid: int}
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
		$r = self::run($args, $jobDir, $timeoutSeconds, $progress, $shouldCancel);
		$stderr = $r['stderr'];
		@file_put_contents($jobDir . '/engine.log', $stderr);
		$out = [
			'ok' => false, 'errorCode' => null, 'message' => null, 'renderCode' => null,
			'pages' => 0, 'labels' => 0, 'exitCode' => $r['exitCode'], 'durationMs' => $r['durationMs'],
			'stderrTail' => substr($stderr, -self::STDERR_TAIL), 'pdf' => $pdf, 'bytes' => 0, 'pid' => $r['pid'],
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

	/** Number of /Type /Page objects of a PDF (wkhtmltopdf does not use object streams). */
	public static function countPdfPages(string $file): int
	{
		$data = (string)file_get_contents($file);
		return (int)preg_match_all('#/Type\s*/Page(?![A-Za-z])#', $data);
	}

	/**
	 * Runs a program without a shell, with a timeout.
	 * @param list<string> $args
	 * @return array{exitCode: int, stdout: string, stderr: string, timedOut: bool, cancelled: bool, durationMs: int, pid: int}
	 */
	public static function run(array $args, string $cwd, int $timeoutSeconds, ?callable $onStderr = null, ?callable $shouldCancel = null): array
	{
		$t0 = microtime(true);
		$result = ['exitCode' => -1, 'stdout' => '', 'stderr' => '', 'timedOut' => false, 'cancelled' => false, 'durationMs' => 0, 'pid' => 0];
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
		$status = proc_get_status($proc);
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
			$status = proc_get_status($proc);
			if (!$status['running']) {
				$exit = (int)$status['exitcode'];
				break;
			}
			$now = microtime(true);
			if ($shouldCancel && $now - $lastCancelCheck >= 1.0) {
				$lastCancelCheck = $now;
				if ($shouldCancel()) {
					$result['cancelled'] = true;
					self::terminate($proc);
					break;
				}
			}
			if ($now > $deadline) {
				$result['timedOut'] = true;
				self::terminate($proc);
				break;
			}
		}
		$result['stdout'] .= (string)stream_get_contents($pipes[1]);
		$result['stderr'] .= (string)stream_get_contents($pipes[2]);
		fclose($pipes[1]);
		fclose($pipes[2]);
		$closed = proc_close($proc);
		$result['exitCode'] = $exit ?? $closed;
		$result['durationMs'] = (int)round((microtime(true) - $t0) * 1000);
		return $result;
	}

	/** SIGTERM, then SIGKILL after 5 s. @param resource $proc */
	private static function terminate($proc): void
	{
		proc_terminate($proc, 15);
		$until = microtime(true) + 5;
		while (microtime(true) < $until) {
			$s = proc_get_status($proc);
			if (!$s['running']) {
				return;
			}
			usleep(100000);
		}
		proc_terminate($proc, 9);
	}
}
