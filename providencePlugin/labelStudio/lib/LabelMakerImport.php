<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/**
 * Imports labelMaker layouts as shared templates. Running it again only updates templates
 * whose layout or converter changed and that were never edited (revision 1).
 */
final class LabelMakerImport
{
	public const ORIGIN = 'labelmaker';
	public const CONVERTER = 'L7-8';
	private const PX_MM = 25.4 / 96;
	private const TAG_DIV = '<div\b((?:[^>"\']|"[^"]*"|\'[^\']*\')*)>';

	public static function defaultSource(): ?string
	{
		$dir = LabelMakerDefaults::dir();
		return $dir !== null && is_dir($dir . '/layouts') ? $dir . '/layouts' : null;
	}

	/** @return list<string> */
	public static function files(string $dir): array
	{
		$out = [];
		foreach ((array)glob(rtrim($dir, '/') . '/*') as $f) {
			if (is_file((string)$f)) {
				$out[] = (string)$f;
			}
		}
		sort($out, SORT_STRING);
		return $out;
	}

	/** @return array<string, string> form fields, plus html and _sha1 */
	public static function load(string $raw): array
	{
		$out = [];
		$lc = '';
		foreach (explode('&', $raw) as $part) {
			if (!str_contains($part, '=')) {
				continue;
			}
			[$k, $v] = explode('=', $part, 2);
			if ($k === 'labelContent') {
				$lc = rawurldecode($v);
			} else {
				$out[$k] = urldecode($v);
			}
		}
		$lc .= str_repeat('=', (4 - strlen($lc) % 4) % 4);
		$out['html'] = (string)base64_decode($lc, false);
		if (!mb_check_encoding($out['html'], 'UTF-8')) {
			$out['html'] = mb_convert_encoding($out['html'], 'UTF-8', 'UTF-8');
		}
		$out['_sha1'] = sha1($raw);
		return $out;
	}

	private static function num(mixed $v): ?float
	{
		$s = str_replace(',', '.', trim((string)$v));
		return is_numeric($s) ? (float)$s : null;
	}

	private static function r2(float $v): float
	{
		return round($v + 0.0, 2);
	}

	/** @return array<string, string> */
	private static function styleMap(string $s): array
	{
		$d = [];
		foreach (explode(';', $s) as $part) {
			if (str_contains($part, ':')) {
				[$k, $v] = explode(':', $part, 2);
				$d[trim($k)] = trim($v);
			}
		}
		return $d;
	}

	private static function px(?string $v): ?float
	{
		return ($v !== null && preg_match('/^(-?[\d.]+)px/', $v, $m)) ? (float)$m[1] : null;
	}

	private static function slug(string $s): string
	{
		$s = (string)preg_replace('/\d{10,}$/', '', $s);
		return substr(trim((string)preg_replace('/[^a-z0-9_]+/', '_', strtolower($s)), '_'), 0, 40);
	}

	private static function attr(string $attrs, string $name): ?string
	{
		return preg_match('/\b' . preg_quote($name, '/') . '="([^"]*)"/', $attrs, $m) ? $m[1] : null;
	}

	/** @return list<string> top-level blocks */
	private static function splitBlocks(string $h): array
	{
		$blocks = [];
		$depth = 0;
		$start = null;
		if (!preg_match_all('~' . self::TAG_DIV . '|</div>~', $h, $mm, PREG_OFFSET_CAPTURE)) {
			return [];
		}
		foreach ($mm[0] as [$tag, $pos]) {
			if (str_starts_with($tag, '<div')) {
				if ($depth === 0) {
					$start = $pos;
				}
				$depth++;
			} else {
				$depth--;
				if ($depth === 0 && $start !== null) {
					$blocks[] = substr($h, $start, $pos + strlen($tag) - $start);
					$start = null;
				}
			}
		}
		return $blocks;
	}

	/** @return array<string, mixed> */
	private static function baseStyle(): array
	{
		return ['font' => 'arial', 'size' => 9, 'weight' => 400, 'italic' => false, 'color' => '#000000', 'bg' => '',
			'padding' => 0, 'align' => 'left', 'valign' => 'top', 'fit' => 'wrap', 'lineHeight' => 1.15,
			'letterSpacing' => 0, 'uppercase' => false, 'borderWidth' => 0, 'borderColor' => '#000000', 'radius' => 0];
	}

	/** @return array<string, mixed> */
	private static function baseEl(string $id, string $type): array
	{
		return ['id' => $id, 'type' => $type, 'name' => '', 'source' => null, 'text' => '', 'prefix' => '', 'suffix' => '',
			'x' => 0, 'y' => 0, 'w' => 10, 'h' => 5, 'rotation' => 0, 'locked' => false, 'hidden' => false,
			'style' => self::baseStyle(), 'code' => ['showText' => true],
			'shape' => ['strokeWidth' => 0.26, 'strokeColor' => '#000000', 'dash' => 'solid', 'fill' => '']];
	}

	/** JPEG on white, 600 px at most. @return array{0: string, 1: int, 2: int}|null */
	private static function jpeg(string $path): ?array
	{
		if (!function_exists('imagecreatefromstring')) {
			return null;
		}
		$src = @imagecreatefromstring((string)file_get_contents($path));
		if (!$src) {
			return null;
		}
		$w = imagesx($src);
		$h = imagesy($src);
		$k = min(1.0, 600 / max($w, $h));
		$nw = max(1, (int)round($w * $k));
		$nh = max(1, (int)round($h * $k));
		$dst = imagecreatetruecolor($nw, $nh);
		imagefill($dst, 0, 0, (int)imagecolorallocate($dst, 255, 255, 255));
		imagecopyresampled($dst, $src, 0, 0, 0, 0, $nw, $nh, $w, $h);
		ob_start();
		imagejpeg($dst, null, 85);
		$data = (string)ob_get_clean();
		if (strlen($data) > TemplateValidator::MAX_IMAGE_BYTES) {
			return null;
		}
		return ['data:image/jpeg;base64,' . base64_encode($data), $nw, $nh];
	}

	private static function themeImage(string $src): ?string
	{
		$path = (string)parse_url($src, PHP_URL_PATH);
		$p = strpos($path, '/themes/');
		if ($p === false || !defined('__CA_BASE_DIR__')) {
			return null;
		}
		$rel = substr($path, $p);
		if (str_contains($rel, '..')) {
			return null;
		}
		$file = __CA_BASE_DIR__ . $rel;
		return is_file($file) ? $file : null;
	}

	/** Signature -> [key, definition]. @return array<string, array{0: string, 1: array<string, mixed>}> */
	private static function catalogIndex(string $table): array
	{
		static $cache = [];
		if (!isset($cache[$table])) {
			$idx = [];
			foreach (FieldCatalog::defaults($table, null) as $f) {
				$sig = FieldCatalog::signature($f);
				if ($sig !== null && !isset($idx[$sig])) {
					$idx[$sig] = [(string)$f['key'], $f];
				}
			}
			$cache[$table] = $idx;
		}
		return $cache[$table];
	}

	/** @return array{status: string, template: ?array<string, mixed>, warnings: list<string>, losses: list<string>, reason: ?string, region: ?string, sha1: string, name: string} */
	public static function convert(string $file, bool $useCatalog = true): array
	{
		$raw = (string)file_get_contents($file);
		$o = self::load($raw);
		$fileName = basename($file);
		$name = trim((string)($o['saveSettingsName'] ?? '')) !== '' ? trim((string)$o['saveSettingsName']) : $fileName;
		$region = isset($o['region']) && trim($o['region']) !== '' ? trim($o['region']) : null;
		$res = ['status' => 'non converti', 'template' => null, 'warnings' => [], 'losses' => [], 'reason' => null, 'region' => $region, 'sha1' => $o['_sha1'], 'name' => $name];
		$warn = [];
		$loss = [];
		$W = self::num($o['labelWidth'] ?? null);
		$H = self::num($o['labelHeight'] ?? null);
		if (!$W || !$H || $W <= 0 || $H <= 0) {
			$res['reason'] = I18n::t('import.reason.label_size', ['width' => $o['labelWidth'] ?? '?', 'height' => $o['labelHeight'] ?? '?']);
			return $res;
		}
		$pw = self::num($o['paperWidth'] ?? null) ?: 210.0;
		$ph = self::num($o['paperHeight'] ?? null) ?: 297.0;
		$cols = (int)(self::num($o['nbColumns'] ?? null) ?? 0);
		$rows = (int)(self::num($o['nbRows'] ?? null) ?? 0);
		if ($cols < 1 || $rows < 1) {
			$warn[] = I18n::t('import.warn.grid_default', ['cols' => $cols, 'rows' => $rows]);
			$cols = max(1, $cols);
			$rows = max(1, $rows);
		}
		// labelMaker always prints on A4 portrait: paperWidth only wraps the labels, paperHeight is unused.
		$mt = max(0.0, self::num($o['marginTop'] ?? null) ?? 0.0);
		$ml = max(0.0, self::num($o['marginLeft'] ?? null) ?? 0.0);
		$gh = max(0.0, self::num($o['horizontalPadding'] ?? null) ?? 0.0);
		$gv = max(0.0, self::num($o['verticalPadding'] ?? null) ?? 0.0);
		$pair = [(int)round($pw), (int)round($ph)];
		sort($pair);
		if ($pair !== [210, 297]) {
			$warn[] = I18n::t('import.warn.paper_declared', ['width' => self::fmt($pw), 'height' => self::fmt($ph)]);
		} elseif ($pw > $ph) {
			$warn[] = I18n::t('import.warn.paper_landscape');
		}
		// labelMaker prints (width - 0.5) x (height - 0.4) mm plus a 1 pt border, in rows of fixed height.
		// Keep this pitch, which matches the sheets in use. wkhtmltopdf rounds 1 pt to 1 px at 100 dpi.
		$border = 2 * 25.4 / 100;
		$LW = self::r2($W - 0.5 + $border);
		$LH = self::r2($H - 0.4 + $border);
		$pitchH = $LW + $gh;
		$rowPitch = (int)$H - 0.4 + (int)$gv;
		// In labelMaker PDFs, the border does not count in the placement of floated labels.
		$floatCols = max(1, (int)floor(($pw + 0.5) / ($W - 0.5 + $gh)));
		if ($cols > $floatCols) {
			$warn[] = I18n::t('import.warn.columns_overflow', ['declared' => $cols, 'width' => self::fmt($pw), 'fit' => $floatCols]);
		}
		$vPitch = $cols > $floatCols ? $LH : max($rowPitch, $LH);
		if (abs($vPitch - ($H + $gv)) > 0.3) {
			$warn[] = I18n::t('import.warn.vertical_pitch', ['pitch' => self::fmt(self::r2($vPitch)), 'height' => self::fmt($H), 'gap' => self::fmt($gv)]);
		}
		$paperW = 210.0;
		$paperH = 297.0;
		$orient = 'portrait';
		// Ignore the border: it can overflow the paper by 0.2 mm.
		$cw = $W - 0.5;
		$ch = $H - 0.4;
		if ($LW > $paperW - $ml || $LH > $paperH - $mt) {
			if ($cw <= $paperW + 0.01 && $ch <= $paperH + 0.01) {
				$warn[] = I18n::t('import.warn.clipped_margins', ['width' => self::fmt($W), 'height' => self::fmt($H), 'top' => self::fmt($mt), 'left' => self::fmt($ml)]);
			} elseif ($cw <= $paperH + 0.01 && $ch <= $paperW + 0.01) {
				$orient = 'landscape';
				[$paperW, $paperH] = [$paperH, $paperW];
				$warn[] = I18n::t('import.warn.landscape', ['width' => self::fmt($W), 'height' => self::fmt($H)]);
			} else {
				$res['reason'] = I18n::t('import.reason.too_big', ['width' => self::fmt($W), 'height' => self::fmt($H)]);
				return $res;
			}
			$LW = min($LW, $paperW);
			$LH = min($LH, $paperH);
			$ml = max(0.0, min($ml, $paperW - $LW));
			$mt = max(0.0, min($mt, $paperH - $LH));
		}
		$effCols = max(1, min($cols, $floatCols, (int)floor(($paperW - $ml - $LW + 0.5) / $pitchH) + 1));
		$want = min($cols, $floatCols);
		if ($effCols < $want) {
			// Last column clipped by 2 mm at most: reduce the left margin, then the labels.
			$over = $ml + $want * $LW + ($want - 1) * $gh - $paperW;
			if ($over <= 2.0) {
				$cut = min($ml, $over);
				$ml -= $cut;
				$warn[] = $over - $cut > 0.01
					? I18n::t('import.warn.last_column_shrunk', ['over' => self::fmt(self::r2($over)), 'cut' => self::fmt(self::r2($cut)), 'shrink' => self::fmt(self::r2(($over - $cut) / $want))])
					: I18n::t('import.warn.last_column_margin', ['over' => self::fmt(self::r2($over)), 'cut' => self::fmt(self::r2($cut))]);
				$effCols = $want;
			}
		}
		if ($effCols < $want) {
			$warn[] = I18n::t('import.warn.last_column_cut', ['printed' => min($cols, $floatCols), 'kept' => $effCols]);
		}
		// The border can add a few hundredths of a millimetre.
		$LW = min($LW, self::r2(floor(($paperW - $ml - ($effCols - 1) * $gh) / $effCols * 100) / 100));
		$pageRows = max(1, (int)floor(($paperH - $mt - $LH + 0.01) / $vPitch) + 1);
		$effRows = max(1, min((int)ceil($cols * $rows / $effCols), $pageRows));
		if ($effCols !== $cols || $effRows !== $rows) {
			$warn[] = I18n::t('import.warn.grid_effective', ['cols' => $cols, 'rows' => $rows, 'effCols' => $effCols, 'effRows' => $effRows]);
		}
		if ($effCols * $effRows < $cols * $rows) {
			$warn[] = I18n::t('import.warn.page_break');
		}
		$sheet = ['paper' => 'A4', 'custom' => ['w' => 210, 'h' => 297], 'orientation' => $orient,
			'margins' => ['top' => self::r2($mt), 'right' => 0, 'bottom' => 0, 'left' => self::r2($ml)],
			'gap' => ['h' => self::r2($gh), 'v' => max(0.0, self::r2($vPitch - $LH))],
			'force' => true, 'cols' => $effCols, 'rows' => $effRows, 'copies' => max(1, (int)(self::num($o['multiple'] ?? null) ?? 1)),
			'fill' => 'successive', 'start' => 0, 'records' => null, 'allowPaperChange' => false];

		$h = (string)preg_replace('~<div class="ui-resizable-handle[^>]*></div>~', '', $o['html']);
		$h = (string)preg_replace('~<span class="remove">[^<]*</span>~', '', $h);
		$blocks = self::splitBlocks($h);
		$templates = [];
		if (preg_match_all('/data-template="([^"]*)"/', $h, $tm)) {
			foreach ($tm[1] as $t) {
				$t = trim(html_entity_decode($t, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
				$templates[] = str_starts_with($t, '^<unit') ? substr($t, 1) : $t;
			}
		}
		$table = LabelMakerDefaults::rootTable($templates);
		$index = $useCatalog ? self::catalogIndex($table) : [];
		$fields = [];
		$elements = [];
		$images = [];
		$flowY = 0.0;
		$n = 0;
		foreach ($blocks as $b) {
			if (!preg_match('~^' . self::TAG_DIV . '~', $b, $m)) {
				continue;
			}
			$attrs = $m[1];
			$cls = preg_split('/\s+/', (string)self::attr($attrs, 'class'), -1, PREG_SPLIT_NO_EMPTY) ?: [];
			$st = self::styleMap(html_entity_decode((string)self::attr($attrs, 'style'), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
			$tpl = self::attr($attrs, 'data-template');
			$bid = (string)(self::attr($attrs, 'id') ?? '');
			$left = self::px($st['left'] ?? null) ?? 0.0;
			$top = self::px($st['top'] ?? null) ?? 0.0;
			$w = self::px($st['width'] ?? null);
			$hh = self::px($st['height'] ?? null);
			$size = null;
			if (isset($st['font-size']) && preg_match('/^([\d.]+)/', $st['font-size'], $fm)) {
				$size = (float)$fm[1];
			}
			if ($size === null && $tpl !== null) {
				$ds = self::num(self::attr($attrs, 'data-size'));
				$size = $ds ? $ds * 1.2 + 5 : 9.0;
			}
			$estH = $hh ?? (($size ?? 9.0) * 1.15 / 72 * 96);
			if (($st['position'] ?? '') === 'relative' || !isset($st['position'])) {
				$topAbs = $flowY + $top;
				$flowY += $estH;
				$warn[] = I18n::t('import.warn.relative_position', ['id' => $bid, 'top' => self::fmt(self::r2($topAbs * self::PX_MM))]);
			} else {
				$topAbs = $top;
			}
			if (($w !== null && $w <= 0) || ($hh !== null && $hh <= 0)) {
				$warn[] = I18n::t('import.warn.zero_size', ['id' => $bid]);
				continue;
			}
			$rot = in_array('rotate270', $cls, true) ? 270 : (in_array('rotate90', $cls, true) ? 90 : (in_array('rotate180', $cls, true) ? 180 : 0));
			if ($rot === 180) {
				// The labelMaker stylesheet rotates rotate180 by 90 degrees in WebKit.
				$rot = 90;
				$warn[] = I18n::t('import.warn.rotation_180', ['id' => $bid]);
			}
			$n++;
			$eid = sprintf('lm%02d', $n);
			$x = self::r2($left * self::PX_MM);
			$y = self::r2($topAbs * self::PX_MM);
			$ww = self::r2(($w ?? 100.0) * self::PX_MM);
			$color = in_array('red', $cls, true) ? '#ff0000' : (in_array('blue', $cls, true) ? '#0000ff' : '#000000');
			if (str_contains($b, '<img')) {
				$src = preg_match('/<img[^>]*\bsrc="([^"]*)"/', $b, $sm) ? html_entity_decode($sm[1]) : '';
				$path = self::themeImage($src);
				$jpg = $path !== null ? self::jpeg($path) : null;
				if ($jpg === null) {
					// labelMaker cannot display it either.
					$warn[] = I18n::t('import.warn.image_missing', ['name' => basename((string)parse_url($src, PHP_URL_PATH))]);
					continue;
				}
				$fn = basename($path);
				$imgId = 'img_' . self::slug(pathinfo($fn, PATHINFO_FILENAME));
				if (!array_filter($images, static fn (array $i): bool => $i['id'] === $imgId)) {
					$images[] = ['id' => $imgId, 'name' => pathinfo($fn, PATHINFO_FILENAME) . '.jpg', 'src' => $jpg[0], 'width' => $jpg[1], 'height' => $jpg[2]];
				}
				$el = self::baseEl($eid, 'image');
				$imgStyle = preg_match('/<img[^>]*\bstyle="([^"]*)"/', $b, $ism) ? self::styleMap(html_entity_decode($ism[1])) : [];
				$mh = self::px($imgStyle['max-height'] ?? null) ?? $hh;
				$mw = self::px($imgStyle['max-width'] ?? null) ?? $w;
				// labelMaker scales the image down from the top left corner: use that exact size,
				// or "contain" would centre it.
				$nat = @getimagesize($path) ?: [$jpg[1], $jpg[2]];
				$k = min(1.0, $mw ? $mw / max(1, $nat[0]) : 1.0, $mh ? $mh / max(1, $nat[1]) : 1.0);
				$el = array_merge($el, ['imageId' => $imgId, 'fileName' => $fn, 'fit' => 'contain', 'x' => $x, 'y' => $y,
					'w' => max(0.5, self::r2($nat[0] * $k * self::PX_MM)), 'h' => max(0.5, self::r2($nat[1] * $k * self::PX_MM)), 'name' => 'Logo']);
				$elements[] = $el;
				continue;
			}
			if (str_contains($b, '<hr')) {
				$el = self::baseEl($eid, 'line');
				$length = ($w ?? 100.0) * 0.93;
				$el['shape']['strokeColor'] = $color;
				if ($rot === 90 || $rot === 270) {
					$cx = $left + ($w ?? 0) / 2;
					$cy = $topAbs + ($hh ?? 0) / 2;
					$el = array_merge($el, ['x' => self::r2(($cx - 0.5 / self::PX_MM) * self::PX_MM), 'y' => self::r2(($cy - $length / 2) * self::PX_MM), 'w' => 1, 'h' => self::r2($length * self::PX_MM)]);
					$warn[] = I18n::t('import.warn.rotated_line', ['id' => $bid]);
				} else {
					$el = array_merge($el, ['x' => $x, 'y' => $y, 'w' => self::r2($length * self::PX_MM), 'h' => 1]);
				}
				$el['name'] = I18n::t('import.element.line');
				$elements[] = $el;
				continue;
			}
			if (in_array('inputToDiv', $cls, true) || str_contains($b, '<input')) {
				$el = self::baseEl($eid, 'text');
				$el = array_merge($el, ['source' => 'input', 'text' => (string)($o['inputToDiv'] ?? ''), 'name' => I18n::t('import.element.input'),
					'x' => $x, 'y' => $y, 'w' => $ww, 'h' => self::r2($estH * self::PX_MM)]);
				$elements[] = $el;
				continue;
			}
			if ($tpl === null) {
				$loss[] = I18n::t('import.loss.no_field', ['id' => $bid]);
				continue;
			}
			$t = trim(html_entity_decode($tpl, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
			if (str_starts_with($t, '^<unit')) {
				$t = substr($t, 1);
			}
			if ($t === '') {
				$loss[] = I18n::t('import.loss.empty_template', ['id' => $bid]);
				continue;
			}
			$inner = substr($b, strlen($m[0]));
			$label = trim((string)preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags(str_replace('✗', '', $inner)), ENT_QUOTES | ENT_HTML5, 'UTF-8')));
			$label = mb_substr($label !== '' ? $label : $t, 0, 100);
			if (preg_match('/^\^(ca_[a-z_]+)\.([A-Za-z0-9_.]+)$/', $t, $sm) && $sm[1] === $table) {
				$bundle = $sm[2] === 'preferred_labels' ? FieldCatalog::labelBundle($table) : $table . '.' . $sm[2];
				$def = ['label' => $label, 'kind' => 'bundle', 'bundle' => $bundle];
				$key = $bundle;
			} else {
				$def = ['label' => $label, 'kind' => 'template', 'template' => $t];
				$key = 't_' . ($bid !== '' ? self::slug((string)preg_replace('/^bundleName_/', '', $bid)) : 'champ_' . $n);
			}
			$sig = FieldCatalog::signature($def);
			if ($sig !== null && isset($index[$sig])) {
				$key = $index[$sig][0];
				if (isset($index[$sig][1]['group']) && is_string($index[$sig][1]['group'])) {
					$def['group'] = $index[$sig][1]['group'];
				}
			} elseif ($useCatalog) {
				$warn[] = I18n::t('import.warn.not_in_catalog', ['id' => $bid]);
			}
			if (isset($fields[$key]) && FieldCatalog::signature($fields[$key]) !== $sig) {
				$key = substr($key, 0, 70) . '_' . $n;
			}
			if (!isset($fields[$key])) {
				$fields[$key] = $def;
			}
			$el = self::baseEl($eid, 'text');
			// No height in labelMaker: text may run down to the edge of the label.
			$hText = $hh === null ? max($estH * self::PX_MM, $H - 0.4 - $topAbs * self::PX_MM) : $estH * self::PX_MM;
			$el = array_merge($el, ['source' => $key, 'x' => $x, 'y' => $y, 'w' => $ww, 'h' => self::r2($hText), 'rotation' => $rot]);
			if ($rot === 90 || $rot === 270) {
				// labelMaker rotates a one-line block around its centre: keep the centre, swap the footprint.
				$lineH = ($size ?? 9.0) * 1.25 / 72 * 96;
				$wPx = $w ?? 100.0;
				$cx = $left + $wPx / 2;
				$cy = $topAbs + $lineH / 2;
				$el['x'] = self::r2(($cx - $lineH / 2) * self::PX_MM);
				$el['y'] = self::r2(($cy - $wPx / 2) * self::PX_MM);
				$el['w'] = self::r2($lineH * self::PX_MM);
				$el['h'] = self::r2($wPx * self::PX_MM);
			}
			$el['style'] = array_merge($el['style'], ['size' => $size ?? 9.0, 'color' => $color,
				'weight' => in_array('addBold', $cls, true) ? 700 : 400, 'italic' => in_array('addItalic', $cls, true),
				'align' => in_array('alignCenter', $cls, true) ? 'center' : (in_array('alignRight', $cls, true) ? 'right' : 'left')]);
			if (in_array('addUnderline', $cls, true)) {
				$loss[] = I18n::t('import.loss.underline', ['id' => $bid]);
			}
			if ($rot) {
				$warn[] = I18n::t('import.warn.rotated_text', ['id' => $bid, 'angle' => $rot]);
			}
			if ($el['x'] + $el['w'] > $W + 0.5 || $el['y'] + $el['h'] > $H + 0.5) {
				$warn[] = I18n::t('import.warn.overflow', ['id' => $bid, 'x' => self::fmt($el['x']), 'y' => self::fmt($el['y']), 'w' => self::fmt($el['w']), 'h' => self::fmt($el['h'])]);
			}
			$elements[] = $el;
		}
		// The content starts inside the border.
		foreach ($elements as &$e) {
			$e['x'] = self::r2($e['x'] + $border / 2);
			$e['y'] = self::r2($e['y'] + $border / 2);
		}
		unset($e);
		if (!$elements) {
			$res['reason'] = I18n::t('import.reason.empty');
			$res['warnings'] = $warn;
			$res['losses'] = $loss;
			return $res;
		}
		$res['template'] = [
			'schemaVersion' => 2,
			'name' => mb_substr($name, 0, 255),
			'description' => I18n::t('import.description'),
			'table' => $table,
			'types' => [],
			'scope' => $region !== null ? 'group' : 'global',
			'group' => $region,
			'label' => ['width' => $LW, 'height' => $LH, 'radius' => 0, 'bg' => '#ffffff', 'showCut' => true, 'safety' => 0, 'showSafety' => false],
			'sheet' => $sheet,
			'fields' => $fields,
			'elements' => $elements,
			'images' => $images,
			'origin' => ['kind' => self::ORIGIN, 'name' => $fileName, 'region' => $region, 'sha1' => $o['_sha1'],
				'convertedOn' => date('Y-m-d'), 'converter' => self::CONVERTER, 'warnings' => array_values(array_merge($loss, $warn))],
		];
		$res['warnings'] = $warn;
		$res['losses'] = $loss;
		$res['status'] = $loss ? 'partiel' : 'converti';
		return $res;
	}

	private static function fmt(float $v): string
	{
		return rtrim(rtrim(number_format($v, 2, ',', ''), '0'), ',');
	}

	public static function toObject(array $tpl): \stdClass
	{
		$o = json_decode((string)json_encode($tpl, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION));
		if (!$tpl['fields']) {
			$o->fields = new \stdClass();
		}
		return $o;
	}

	/** @return list<array{key: string, tables: list<string>, catalog: bool, refused: bool}> */
	public static function foreignReads(array $tpl): array
	{
		$out = [];
		foreach ((array)$tpl['fields'] as $key => $def) {
			if (($def['kind'] ?? '') !== 'template') {
				continue;
			}
			$tables = FieldCatalog::foreignTables((string)$tpl['table'], (string)$def['template']);
			if (!$tables) {
				continue;
			}
			$out[] = ['key' => (string)$key, 'tables' => $tables,
				'catalog' => FieldCatalog::isDefaultDefinition((string)$tpl['table'], $def),
				'refused' => FieldCatalog::freeTemplateRefusal((string)$tpl['table'], $def, (string)$key) !== null];
		}
		return $out;
	}

	/** The column collation ignores case and accents: the hash keeps similar file names apart. */
	public static function originKey(string $fileName): string
	{
		return mb_substr($fileName, 0, 170) . ' #' . substr(sha1($fileName), 0, 12);
	}

	/** Deleted ones included. @return array<string, mixed>|null */
	public static function existing(string $originKey): ?array
	{
		$res = Schema::db()->query('SELECT template_id, name, revision, deleted, json FROM labelstudio_templates WHERE origin_kind = ? AND origin_key = ?', [self::ORIGIN, $originKey]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	public static function groupId(?string $code): ?int
	{
		if ($code === null || $code === '') {
			return null;
		}
		$res = Schema::db()->query('SELECT group_id FROM ca_user_groups WHERE code = ?', [$code]);
		return ($res && $res->nextRow()) ? (int)$res->get('group_id') : null;
	}

	/**
	 * Actions are French strings, compared and reported as they are.
	 * @param array<string, mixed> $conv result of convert()
	 * @return array{0: string, 1: ?int, 2: string} action, template_id, message
	 */
	public static function import(\ca_users $user, string $originKey, array &$conv, bool $dryRun): array
	{
		$tpl = $conv['template'];
		$groupId = null;
		if ($tpl['scope'] === 'group') {
			$groupId = self::groupId((string)$tpl['group']);
			if ($groupId === null) {
				$conv['warnings'][] = I18n::t('import.warn.group_missing', ['group' => (string)$tpl['group']]);
				$tpl['scope'] = 'global';
				$tpl['group'] = null;
				$conv['template'] = $tpl;
			}
		}
		$obj = self::toObject($tpl);
		$errors = TemplateValidator::validate(TemplateValidator::upgrade($obj));
		if ($errors) {
			return ['refusé', null, I18n::t('import.message.invalid', ['errors' => implode(' ; ', array_map(static fn (array $e): string => $e['path'] . ' ' . $e['message'], array_slice($errors, 0, 3)))])];
		}
		$old = self::existing($originKey);
		if ($old !== null) {
			$oldJson = json_decode((string)$old['json'], true);
			$oldSha = is_array($oldJson) ? ($oldJson['origin']['sha1'] ?? null) : null;
			if ((int)$old['deleted'] === 1) {
				return ['ignoré (supprimé dans labelstudio)', (int)$old['template_id'], I18n::t('import.message.deleted')];
			}
			$oldConverter = is_array($oldJson) ? ($oldJson['origin']['converter'] ?? null) : null;
			if ($oldSha === $conv['sha1'] && $oldConverter === self::CONVERTER) {
				return ['inchangé', (int)$old['template_id'], ''];
			}
			if ((int)$old['revision'] !== 1) {
				return ['ignoré (modifié dans labelstudio)', (int)$old['template_id'], I18n::t('import.message.modified')];
			}
			if ($dryRun) {
				return ['à mettre à jour', (int)$old['template_id'], ''];
			}
			$json = (string)json_encode($obj, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
			Schema::db()->query(
				'UPDATE labelstudio_templates SET table_num = ?, name = ?, scope = ?, group_id = ?, json = ?, updated_on = ?, updated_by = ? WHERE template_id = ? AND revision = 1',
				[(int)\Datamodel::getTableNum((string)$tpl['table']), mb_substr((string)$tpl['name'], 0, 255), $tpl['scope'], $groupId, $json, time(), (int)$user->getPrimaryKey(), (int)$old['template_id']]
			);
			EventLog::sys('labelmaker.update', sprintf('Template "%s" updated from labelMaker', (string)$tpl['name']), ['template_id' => (int)$old['template_id'], 'origin_key' => $originKey]);
			return ['mis à jour', (int)$old['template_id'], ''];
		}
		if ($dryRun) {
			return ['à créer', null, ''];
		}
		$body = ['scope' => $tpl['scope']];
		if ($groupId !== null) {
			$body['groupId'] = $groupId;
		}
		try {
			$rec = TemplateStore::save($user, $body, $obj);
		} catch (ApiException $e) {
			return ['refusé', null, $e->apiCode . ' ' . $e->getMessage() . ($e->details ? ' ' . json_encode($e->details, JSON_UNESCAPED_UNICODE) : '')];
		}
		$id = (int)$rec['id'];
		Schema::db()->query('UPDATE labelstudio_templates SET origin_kind = ?, origin_key = ? WHERE template_id = ?', [self::ORIGIN, $originKey, $id]);
		EventLog::sys('labelmaker.import', sprintf('Template "%s" imported from labelMaker', (string)$tpl['name']), ['template_id' => $id, 'origin_key' => $originKey]);
		return ['créé', $id, ''];
	}

	/**
	 * Permanent deletion. Templates edited since the import are kept, unless $all.
	 * @return array{removed: list<array{id: int, name: string}>, kept: list<array{id: int, name: string, revision: int}>}
	 */
	public static function remove(bool $all, bool $dryRun, ?string $fileName = null): array
	{
		$out = ['removed' => [], 'kept' => []];
		if ($fileName !== null) {
			$res = Schema::db()->query('SELECT template_id, name, revision FROM labelstudio_templates WHERE origin_kind = ? AND origin_key = ? ORDER BY template_id', [self::ORIGIN, self::originKey($fileName)]);
		} else {
			$res = Schema::db()->query('SELECT template_id, name, revision FROM labelstudio_templates WHERE origin_kind = ? ORDER BY template_id', [self::ORIGIN]);
		}
		while ($res && $res->nextRow()) {
			$id = (int)$res->get('template_id');
			$rev = (int)$res->get('revision');
			if ($rev !== 1 && !$all) {
				$out['kept'][] = ['id' => $id, 'name' => (string)$res->get('name'), 'revision' => $rev];
				continue;
			}
			$out['removed'][] = ['id' => $id, 'name' => (string)$res->get('name')];
		}
		if (!$dryRun && $out['removed']) {
			$ids = implode(',', array_map(static fn (array $r): int => $r['id'], $out['removed']));
			Schema::db()->query('DELETE FROM labelstudio_templates WHERE template_id IN (' . $ids . ') AND origin_kind = ?', [self::ORIGIN]);
			EventLog::sys('labelmaker.remove', sprintf('%d template(s) imported from labelMaker removed', count($out['removed'])), ['ids' => $ids, 'format' => $fileName]);
		}
		return $out;
	}
}
