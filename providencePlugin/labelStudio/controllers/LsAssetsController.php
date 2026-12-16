<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Http;
use LabelStudio\Plugin;

/**
 * Static files: Providence reads /LsAssets/Get/<dir>/<file> as the parameter <dir>=<file>.
 * Only listed directories, names and extensions are served, with a private cache.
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

	private const PRINT_FILES = ['render.js' => 'render.js', 'print.css' => 'print.css', 'qrcode.js' => 'vendor/qrcode.js'];

	private const HOST_FILES = ['launcher.js' => 'launcher.js', 'launcher.css' => 'launcher.css', 'install.js' => 'install.js', 'page.css' => 'page.css'];

	private const IMAGE_FILES = ['logo-labelstudio.png' => 'logo-labelstudio.png'];

	public function Get(): void
	{
		$this->request->isDownload(true);
		if (!Plugin::isEnabled()) {
			$this->notFound();
			return;
		}
		// Not getParameter() of the core, which dies on a wrong type.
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
		// Versioned name or URL: cached for good.
		$hashed = (($dir === 'assets') && preg_match('/-[A-Za-z0-9_-]{8,}\.[a-z]+$/', $name))
			|| ($version !== '' && hash_equals(Plugin::fileVersion($real), $version));
		$this->response->addHeader('Content-Type', self::TYPES[$ext], true);
		Http::applySecurityHeaders($this->response, Http::CSP_DATA);
		$this->response->addHeader('Cache-Control', $hashed ? 'private, max-age=31536000, immutable' : 'private, no-cache', true);
		// Set by the core, they would contradict Cache-Control.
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
