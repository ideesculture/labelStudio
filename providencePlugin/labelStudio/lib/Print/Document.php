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

use LabelStudio\Plugin;

/**
 * HTML print document of a PDF (CONTRAT.md § i.3).
 *
 * The server lays nothing out: it assembles the @font-face rules (file://),
 * print/print.css, print/vendor/qrcode.js, print/render.js (lot L4) and the
 * PrintDocument, then calls LabelStudioPrint.run(). Without render.js (copy of
 * the repository under development), tests/fixtures/render-stub.js replaces
 * it; the installation archive ships render.js and leaves tests/ out.
 */
final class Document
{
	/** Flags used to embed the JSON in <script> (§ i.3). */
	public const JSON_FLAGS = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE;

	/** File of the rendering engine in use (render.js or, failing that, the test stub). */
	public static function rendererFile(): string
	{
		$render = Plugin::path('print/render.js');
		return is_file($render) ? $render : Plugin::path('tests/fixtures/render-stub.js');
	}

	public static function usesStub(): bool
	{
		return !is_file(Plugin::path('print/render.js'));
	}

	/** file:// prefix of the fonts. */
	public static function fontBaseFile(): string
	{
		return 'file://' . str_replace('%2F', '/', rawurlencode(Plugin::path('fonts/ttf'))) . '/';
	}

	/**
	 * Builds the PrintDocument (pdf mode).
	 * @param array<string, mixed> $template snapshot of the template (schemaVersion 2)
	 * @param array<string, mixed> $sheet effective sheet
	 * @param list<array{id: int, type: ?string, values: array<string, string>}> $records
	 * @param array<string, string> $inputs
	 * @return array<string, mixed>
	 */
	public static function printDocument(array $template, array $sheet, array $records, array $inputs, string $today, int $maxPages, int $from = 1, ?int $to = null): array
	{
		return [
			'v' => 1,
			'mode' => 'pdf',
			'template' => $template,
			'sheet' => $sheet,
			'records' => $records,
			'inputs' => (object)$inputs,
			'today' => $today,
			'fontBase' => self::fontBaseFile(),
			'pageRange' => ['from' => max(1, $from), 'to' => $to],
			'limits' => ['maxPages' => max(1, $maxPages)],
		];
	}

	/** @-font-face rules of fonts/fonts.json, as file:// (manifest of lot L4). */
	public static function fontFaceCss(): string
	{
		$manifest = Plugin::path('fonts/fonts.json');
		if (!is_file($manifest)) {
			return '';
		}
		$data = json_decode((string)file_get_contents($manifest), true);
		if (!is_array($data)) {
			return '';
		}
		$fonts = $data['fonts'] ?? $data;
		$css = '';
		$base = self::fontBaseFile();
		foreach (is_array($fonts) ? $fonts : [] as $key => $font) {
			if (!is_array($font)) {
				continue;
			}
			$id = (string)($font['id'] ?? (is_string($key) ? $key : ''));
			$family = (string)($font['family'] ?? ($id !== '' ? 'ls-' . $id : ''));
			if ($family === '' || !preg_match('/^[A-Za-z0-9 _-]+$/', $family)) {
				continue;
			}
			foreach ((array)($font['files'] ?? []) as $file) {
				if (!is_array($file) || !isset($file['file']) || !preg_match('/^[A-Za-z0-9][A-Za-z0-9._-]*\.ttf$/', (string)$file['file'])) {
					continue;
				}
				$weight = (int)($file['weight'] ?? 400);
				$style = (($file['style'] ?? 'normal') === 'italic') ? 'italic' : 'normal';
				$css .= sprintf(
					"@font-face{font-family:'%s';src:url(\"%s%s\") format(\"truetype\");font-weight:%d;font-style:%s;}\n",
					$family, $base, rawurlencode((string)$file['file']), $weight, $style
				);
			}
		}
		return $css;
	}

	private static function readAsset(string $relative): string
	{
		$file = Plugin::path($relative);
		return is_file($file) ? (string)file_get_contents($file) : '';
	}

	/** Neutralises a possible closing tag inside the content of a <style> or <script>. */
	private static function inline(string $code, string $tag): string
	{
		return str_ireplace('</' . $tag, '<\/' . $tag, $code);
	}

	/**
	 * Full HTML of the print document.
	 * @param array<string, mixed> $doc PrintDocument
	 */
	public static function html(array $doc, string $title): string
	{
		$json = json_encode($doc, self::JSON_FLAGS | JSON_PRESERVE_ZERO_FRACTION);
		if (!is_string($json)) {
			throw new \RuntimeException('PrintDocument cannot be serialised: ' . json_last_error_msg());
		}
		$scripts = self::readAsset('print/vendor/qrcode.js') . "\n" . (string)file_get_contents(self::rendererFile());
		return "<!DOCTYPE html><html lang=\"fr\"><head><meta charset=\"utf-8\"><title>"
			. htmlspecialchars($title, ENT_QUOTES | ENT_HTML5, 'UTF-8') . "</title>\n"
			. '<style>' . self::inline(self::fontFaceCss(), 'style') . "</style>\n"
			. '<style>' . self::inline(self::readAsset('print/print.css'), 'style') . "</style>\n"
			. "</head><body class=\"ls-pdf\">\n"
			. '<script>' . self::inline($scripts, 'script') . "</script>\n"
			. '<script>window.LS_DOC = ' . $json . ";</script>\n"
			. "<script>LabelStudioPrint.run(window.LS_DOC);</script>\n"
			. "</body></html>\n";
	}

	/**
	 * Document of the EngineCheck test (§ i.1): a 30 × 20 mm label,
	 * a text, a Code 128 and a QR code, from the built-in template below
	 * (print/selftest.html, a page for testing render.js in a browser, is not
	 * read and is left out of the installation archive).
	 * @return array<string, mixed>
	 */
	public static function selftestDocument(): array
	{
		$template = [
			'schemaVersion' => 2, 'name' => 'Self-test', 'table' => 'ca_objects', 'types' => [],
			'label' => ['width' => 30, 'height' => 20, 'radius' => 0, 'bg' => '#ffffff', 'showCut' => false, 'safety' => 0, 'showSafety' => false],
			'sheet' => ['paper' => 'custom', 'custom' => ['w' => 30, 'h' => 20], 'orientation' => 'landscape',
				'margins' => ['top' => 0, 'right' => 0, 'bottom' => 0, 'left' => 0], 'gap' => ['h' => 0, 'v' => 0],
				'force' => true, 'cols' => 1, 'rows' => 1, 'copies' => 1, 'fill' => 'successive', 'start' => 0, 'records' => null, 'allowPaperChange' => false],
			'fields' => ['ca_objects.idno' => ['label' => 'Identifier', 'kind' => 'bundle', 'bundle' => 'ca_objects.idno']],
			'elements' => [
				['id' => 'e1', 'type' => 'text', 'source' => 'ca_objects.idno', 'x' => 1, 'y' => 1, 'w' => 28, 'h' => 5, 'rotation' => 0,
					'style' => ['font' => 'arial', 'size' => 8, 'weight' => 400, 'fit' => 'shrinkLine', 'align' => 'left', 'valign' => 'top']],
				['id' => 'e2', 'type' => 'barcode', 'source' => 'ca_objects.idno', 'x' => 1, 'y' => 7, 'w' => 18, 'h' => 12, 'rotation' => 0,
					'code' => ['symbology' => 'code128']],
				['id' => 'e3', 'type' => 'qr', 'source' => 'ca_objects.idno', 'x' => 20, 'y' => 8, 'w' => 9, 'h' => 9, 'rotation' => 0,
					'code' => ['ecc' => 'M']],
			],
			'images' => [], 'origin' => null,
		];
		$records = [['id' => 1, 'type' => null, 'values' => ['ca_objects.idno' => 'LS-2026-0001']]];
		return self::printDocument($template, $template['sheet'], $records, [], date('d/m/Y'), 1);
	}
}
