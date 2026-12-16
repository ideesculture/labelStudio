<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio\Print;

use LabelStudio\Plugin;

/** wkhtmltopdf "with patched qt": command line and version. */
final class Wkhtmltopdf
{
	public const MIN_VERSION = '0.12.6';

	/** @return list<string> */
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

	/** @return array{version: ?string, patchedQt: bool} */
	public static function parseVersion(string $output): array
	{
		return [
			'version' => preg_match('/wkhtmltopdf\s+(\d+\.\d+\.\d+(?:\.\d+)?)/i', $output, $m) ? $m[1] : null,
			'patchedQt' => (bool)preg_match('/with patched qt/i', $output),
		];
	}
}
