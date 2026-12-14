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

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Http;
use LabelStudio\Plugin;

/**
 * Static files (CONTRAT.md § a): /LsAssets/Get/<dir>/<file>, which
 * Providence reads as the parameter <dir>=<file>. Closed list of
 * directories, names and extensions; served even if wkhtmltopdf is missing.
 * The files sit behind the Providence authentication: the browser may keep
 * them (private cache), shared caches may not.
 */
class LsAssetsController extends ActionController
{
	private const DIRS = [
		'assets' => ['path' => 'ui/dist/assets', 'ext' => ['js', 'mjs', 'css', 'json', 'svg', 'png', 'jpg', 'ttf', 'woff2']],
		'print' => ['path' => 'print', 'ext' => ['js', 'css']],
		'host' => ['path' => 'host', 'ext' => ['js', 'css']],
		'fonts' => ['path' => 'fonts/ttf', 'ext' => ['ttf', 'woff2']],
		'image' => ['path' => '', 'ext' => ['png']],
	];

	private const TYPES = [
		'js' => 'text/javascript; charset=utf-8', 'mjs' => 'text/javascript; charset=utf-8',
		'css' => 'text/css; charset=utf-8', 'json' => 'application/json; charset=utf-8',
		'svg' => 'image/svg+xml', 'png' => 'image/png', 'jpg' => 'image/jpeg',
		'ttf' => 'font/ttf', 'woff2' => 'font/woff2',
	];

	/** Files of the print/ directory (qrcode.js is stored in print/vendor/). */
	private const PRINT_FILES = ['render.js' => 'render.js', 'print.css' => 'print.css', 'qrcode.js' => 'vendor/qrcode.js'];

	/**
	 * Scripts and styles of the plugin pages (message, fallback, installation)
	 * and of the launcher inserted in the Providence pages: no inline script
	 * or style (plan 1.4).
	 */
	private const HOST_FILES = ['launcher.js' => 'launcher.js', 'launcher.css' => 'launcher.css', 'install.js' => 'install.js', 'page.css' => 'page.css'];

	/** Plugin images served to the Providence pages (logo of the inspector button). */
	private const IMAGE_FILES = ['logo-labelstudio.png' => 'logo-labelstudio.png'];

	public function Get(): void
	{
		$this->request->isDownload(true);
		if (!Plugin::isEnabled()) {
			$this->notFound();
			return;
		}
		// parameters read without the getParameter() of the core (die() on a wrong type, see Http::param);
		// a value of the wrong type gives the usual 404
		$version = Http::param($this->request, 'v', 40);
		$found = null;
		foreach (self::DIRS as $dir => $def) {
			$name = Http::param($this->request, $dir, 200);
			if ($name === null) {
				break;
			}
			if ($name !== '') {
				$found = [$dir, $name];
				break;
			}
		}
		if ($version === null || !$found || !preg_match('/^[A-Za-z0-9][A-Za-z0-9._-]{0,150}$/', $found[1]) || str_contains($found[1], '..')) {
			$this->notFound();
			return;
		}
		[$dir, $name] = $found;
		$ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
		if (!in_array($ext, self::DIRS[$dir]['ext'], true)) {
			$this->notFound();
			return;
		}
		if ($dir === 'print') {
			if (!isset(self::PRINT_FILES[$name])) {
				$this->notFound();
				return;
			}
			$file = Plugin::path('print/' . self::PRINT_FILES[$name]);
		} elseif ($dir === 'host') {
			if (!isset(self::HOST_FILES[$name])) {
				$this->notFound();
				return;
			}
			$file = Plugin::path('host/' . self::HOST_FILES[$name]);
		} elseif ($dir === 'image') {
			if (!isset(self::IMAGE_FILES[$name])) {
				$this->notFound();
				return;
			}
			$file = Plugin::path(self::IMAGE_FILES[$name]);
		} else {
			$file = Plugin::path(self::DIRS[$dir]['path'] . '/' . $name);
		}
		$base = realpath(Plugin::dir());
		$real = realpath($file);
		if ($real === false || $base === false || strncmp($real, $base . '/', strlen($base) + 1) !== 0 || !is_file($real)) {
			$this->notFound();
			return;
		}
		$etag = '"' . sha1($real . '|' . filesize($real) . '|' . filemtime($real)) . '"';
		// files whose name or address carries the version of their content: kept by the browser
		$hashed = (($dir === 'assets') && preg_match('/-[A-Za-z0-9_-]{8,}\.[a-z]+$/', $name))
			|| ($version !== '' && hash_equals(Plugin::fileVersion($real), $version));
		$this->response->addHeader('Content-Type', self::TYPES[$ext], true);
		Http::applySecurityHeaders($this->response, Http::CSP_DATA);
		$this->response->addHeader('Cache-Control', $hashed ? 'private, max-age=31536000, immutable' : 'private, no-cache', true);
		// the Expires date in the past set by the core would contradict the cache lifetime: removed, as Pragma
		$this->response->clearHeader('Pragma');
		$this->response->clearHeader('Expires');
		$this->response->addHeader('ETag', $etag, true);
		if (trim((string)($_SERVER['HTTP_IF_NONE_MATCH'] ?? '')) === $etag) {
			$this->response->setHTTPResponseCode(304, 'Not Modified');
			return;
		}
		$this->response->setHTTPResponseCode(200, 'OK');
		$this->response->addContent((string)file_get_contents($real));
	}

	public function __call($method, $args)
	{
		$this->request->isDownload(true);
		$this->notFound();
	}

	private function notFound(): void
	{
		$this->response->setHTTPResponseCode(404, 'Not Found');
		$this->response->addHeader('Content-Type', 'text/plain; charset=utf-8', true);
		$this->response->addHeader('Cache-Control', 'no-store', true);
		Http::applySecurityHeaders($this->response, Http::CSP_DATA);
		$this->response->addContent('Not Found');
	}
}
