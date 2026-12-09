<?php
/* ----------------------------------------------------------------------
 * labelstudio, plugin CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 */

require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Plugin;

/**
 * Fichiers statiques (CONTRAT.md § a) : /LsAssets/Get/<dir>/<file>, que
 * Providence lit comme le paramètre <dir>=<file>. Trois répertoires, liste
 * blanche de noms et d'extensions ; servis même si wkhtmltopdf manque.
 */
class LsAssetsController extends ActionController
{
	private const DIRS = [
		'assets' => ['path' => 'ui/dist/assets', 'ext' => ['js', 'mjs', 'css', 'json', 'svg', 'png', 'jpg', 'map', 'ttf', 'woff2']],
		'print' => ['path' => 'print', 'ext' => ['js', 'css']],
		'fonts' => ['path' => 'fonts/ttf', 'ext' => ['ttf', 'woff2']],
		'image' => ['path' => '', 'ext' => ['png']],
	];

	private const TYPES = [
		'js' => 'text/javascript; charset=utf-8', 'mjs' => 'text/javascript; charset=utf-8',
		'css' => 'text/css; charset=utf-8', 'json' => 'application/json; charset=utf-8',
		'svg' => 'image/svg+xml', 'png' => 'image/png', 'jpg' => 'image/jpeg', 'map' => 'application/json; charset=utf-8',
		'ttf' => 'font/ttf', 'woff2' => 'font/woff2',
	];

	/** Fichiers du répertoire print/ (qrcode.js est rangé dans print/vendor/). */
	private const PRINT_FILES = ['render.js' => 'render.js', 'print.css' => 'print.css', 'qrcode.js' => 'vendor/qrcode.js'];

	/** Images du plugin servies aux pages de Providence (logo du bouton de l'inspecteur). */
	private const IMAGE_FILES = ['logo-labelstudio.png' => 'logo-labelstudio.png'];

	public function Get(): void
	{
		$this->request->isDownload(true);
		if (!Plugin::isEnabled()) {
			$this->notFound();
			return;
		}
		$found = null;
		foreach (self::DIRS as $dir => $def) {
			$name = $this->request->getParameter($dir, pString);
			if (is_string($name) && $name !== '') {
				$found = [$dir, $name];
				break;
			}
		}
		if (!$found || !preg_match('/^[A-Za-z0-9][A-Za-z0-9._-]{0,150}$/', $found[1]) || str_contains($found[1], '..')) {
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
		$hashed = ($dir === 'assets') && preg_match('/-[A-Za-z0-9_-]{8,}\.[a-z]+$/', $name);
		$this->response->addHeader('Content-Type', self::TYPES[$ext], true);
		$this->response->addHeader('X-Content-Type-Options', 'nosniff', true);
		$this->response->addHeader('Cache-Control', $hashed ? 'public, max-age=31536000, immutable' : 'no-cache', true);
		$this->response->addHeader('Pragma', '', true);
		$this->response->addHeader('Expires', '', true);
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
		$this->response->addContent('Not Found');
	}
}
