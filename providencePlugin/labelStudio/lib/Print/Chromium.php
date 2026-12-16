<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio\Print;

use LabelStudio\Plugin;

/** Headless Chromium or Google Chrome: command line and version. The page size comes from the document (@page). */
final class Chromium
{
	public const MIN_VERSION = '132';

	/** @return list<string> */
	public static function arguments(string $binary, string $jobDir): array
	{
		return [
			$binary,
			...(Plugin::confOff('chromium_sandbox') ? ['--no-sandbox'] : []),
			'--headless', '--no-pdf-header-footer', '--disable-pdf-tagging', '--disable-extensions',
			// console of the page: LSOK and LSERR lines
			'--enable-logging=stderr',
			// no network, loopback included
			'--proxy-server=http://127.0.0.1:1', '--proxy-bypass-list=<-loopback>',
			'--print-to-pdf=' . $jobDir . '/document.pdf',
			Document::fileUrl($jobDir . '/document.html'),
		];
	}

	/** @return array{version: ?string, patchedQt: null} */
	public static function parseVersion(string $output): array
	{
		return [
			'version' => preg_match('/(?:Chromium|Google Chrome)\s+(\d+(?:\.\d+)+)/', $output, $m) ? $m[1] : null,
			'patchedQt' => null,
		];
	}
}
