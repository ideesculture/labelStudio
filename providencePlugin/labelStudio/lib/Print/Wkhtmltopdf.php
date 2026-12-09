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

use LabelStudio\Plugin;

/**
 * Seul appel à wkhtmltopdf du greffon (CONTRAT.md § i.4).
 *
 * proc_open avec un tableau d'arguments (aucun interpréteur de commandes),
 * environnement réduit, accès aux seuls fichiers des polices et du dossier du
 * travail, relais réseau fermé, délai avec SIGTERM puis SIGKILL, contrôle de
 * la sortie (code, LSOK, %PDF-, nombre de pages).
 */
final class Wkhtmltopdf
{
	/** Délai de lecture de la version. */
	public const VERSION_TIMEOUT = 2;

	/** Derniers caractères du canal d'erreur gardés pour le journal. */
	public const STDERR_TAIL = 2000;

	/**
	 * Lit « wkhtmltopdf X.Y.Z[.W] (with patched qt) ».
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
	 * Arguments de § i.4, dans cet ordre.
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
	 * Produit $jobDir/document.pdf à partir de $jobDir/document.html.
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
			$out['message'] = 'Travail annulé.';
			return $out;
		}
		if ($r['timedOut']) {
			$out['errorCode'] = 'ENGINE_TIMEOUT';
			$out['message'] = "Délai de génération du PDF dépassé ({$timeoutSeconds} s).";
			return $out;
		}
		if (preg_match('/LSERR:([A-Z0-9_]+):([^\r\n]*)/', $stderr, $m)) {
			$out['errorCode'] = 'ENGINE_RENDER_ERROR';
			$out['renderCode'] = $m[1];
			$out['message'] = 'Erreur du moteur de rendu : ' . $m[1];
			return $out;
		}
		if ($r['exitCode'] !== 0) {
			if (preg_match('/(ConnectionRefused|HostNotFound|ProtocolUnknown|ContentNotFound|ContentAccessDenied|ContentOperationNotPermitted|Blocked access|Failed loading|Failed to load|Network Error|ProxyConnection)/i', $stderr)) {
				$out['errorCode'] = 'ENGINE_RESOURCE_BLOCKED';
				$out['message'] = 'Le document demande une ressource interdite (réseau ou fichier).';
			} else {
				$out['errorCode'] = 'ENGINE_FAILED';
				$out['message'] = 'wkhtmltopdf a échoué (code ' . $r['exitCode'] . ').';
			}
			return $out;
		}
		if (!preg_match_all('/LSOK:(\d+):(\d+)/', $stderr, $mm, PREG_SET_ORDER)) {
			$out['errorCode'] = 'ENGINE_FAILED';
			$out['message'] = "Le moteur de rendu n'a pas confirmé le rendu (LSOK absent).";
			return $out;
		}
		$last = end($mm);
		$lsPages = (int)$last[1];
		$out['labels'] = (int)$last[2];
		$head = is_file($pdf) ? (string)file_get_contents($pdf, false, null, 0, 5) : '';
		$size = is_file($pdf) ? (int)filesize($pdf) : 0;
		if ($size === 0 || $head !== '%PDF-') {
			$out['errorCode'] = 'ENGINE_FAILED';
			$out['message'] = 'Fichier PDF absent ou invalide.';
			return $out;
		}
		$pdfPages = self::countPdfPages($pdf);
		if ($lsPages !== $pdfPages || ($totalPages > 0 && $totalPages !== $pdfPages)) {
			$out['errorCode'] = 'ENGINE_OUTPUT_MISMATCH';
			$out['message'] = "Nombre de pages incohérent (rendu {$lsPages}, PDF {$pdfPages}, wkhtmltopdf {$totalPages}).";
			$out['pages'] = $pdfPages;
			return $out;
		}
		$out['ok'] = true;
		$out['pages'] = $pdfPages;
		$out['bytes'] = $size;
		return $out;
	}

	/** Nombre d'objets /Type /Page d'un PDF (wkhtmltopdf n'emploie pas de flux d'objets). */
	public static function countPdfPages(string $file): int
	{
		$data = (string)file_get_contents($file);
		return (int)preg_match_all('#/Type\s*/Page(?![A-Za-z])#', $data);
	}

	/**
	 * Lance un programme sans interpréteur de commandes, avec délai.
	 * @param list<string> $args
	 * @return array{exitCode: int, stdout: string, stderr: string, timedOut: bool, cancelled: bool, durationMs: int, pid: int}
	 */
	public static function run(array $args, string $cwd, int $timeoutSeconds, ?callable $onStderr = null, ?callable $shouldCancel = null): array
	{
		$t0 = microtime(true);
		$result = ['exitCode' => -1, 'stdout' => '', 'stderr' => '', 'timedOut' => false, 'cancelled' => false, 'durationMs' => 0, 'pid' => 0];
		if (!function_exists('proc_open')) {
			$result['stderr'] = 'proc_open indisponible';
			return $result;
		}
		$env = ['PATH' => '/usr/bin:/bin', 'LANG' => 'C.UTF-8', 'HOME' => $cwd, 'TMPDIR' => $cwd];
		$proc = @proc_open($args, [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes, $cwd, $env);
		if (!is_resource($proc)) {
			$result['stderr'] = 'lancement impossible';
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

	/** SIGTERM, puis SIGKILL après 5 s. @param resource $proc */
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
