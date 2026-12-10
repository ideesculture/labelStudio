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
declare(strict_types=1);

namespace LabelStudio;

/**
 * Reprise des formats labelMaker en modèles partagés (lot L7, CONTRAT.md § j).
 * Réécriture PHP du prototype L0 (reprise/convertir_prototype.py), avec deux
 * ajouts : les champs reprennent la clé et la définition du catalogue par
 * défaut quand elles existent (formats et labelMaker.conf de l'instance,
 * Q-L2-2), et chaque format reçoit un statut (converti, partiel, non converti).
 *
 * Idempotent : un modèle repris porte origin_kind = 'labelmaker' et
 * origin_key = nom du fichier. Relancé, l'import ne recrée rien ; il met à
 * jour un modèle dont le fichier (SHA-1) ou le convertisseur a changé, seulement s'il n'a pas été
 * modifié dans labelstudio (révision 1). Réversible : remove() supprime les
 * modèles repris restés en révision 1.
 */
final class LabelMakerImport
{
	public const ORIGIN = 'labelmaker';
	public const CONVERTER = 'L7-8';
	private const PX_MM = 25.4 / 96;
	private const TAG_DIV = '<div\b((?:[^>"\']|"[^"]*"|\'[^\']*\')*)>';

	/** Répertoire des formats du labelMaker voisin, ou null. */
	public static function defaultSource(): ?string
	{
		$dir = LabelMakerDefaults::dir();
		return $dir !== null && is_dir($dir . '/layouts') ? $dir . '/layouts' : null;
	}

	/** @return list<string> chemins des formats (fichiers), triés */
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

	/** @return array<string, string> champs du formulaire labelMaker, plus html et _sha1 */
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

	/** Blocs de premier niveau (structure plate du format). @return list<string> */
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

	/** Logo du thème de Providence en JPEG (fond blanc, 600 px au plus). @return array{0: string, 1: int, 2: int}|null */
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

	/** Fichier d'image du thème désigné par un src labelMaker, ou null. */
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

	/**
	 * Correspondance signature -> [clé, définition] du catalogue PAR DÉFAUT d'une table.
	 * @return array<string, array{0: string, 1: array<string, mixed>}>
	 */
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

	/**
	 * Convertit un format. Ne touche pas à la base.
	 * @return array{status: string, template: ?array<string, mixed>, warnings: list<string>, losses: list<string>, reason: ?string, region: ?string, sha1: string, name: string}
	 */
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
			$res['reason'] = sprintf('dimensions d\'étiquette illisibles (%s × %s)', $o['labelWidth'] ?? '?', $o['labelHeight'] ?? '?');
			return $res;
		}
		$pw = self::num($o['paperWidth'] ?? null) ?: 210.0;
		$ph = self::num($o['paperHeight'] ?? null) ?: 297.0;
		$cols = (int)(self::num($o['nbColumns'] ?? null) ?? 0);
		$rows = (int)(self::num($o['nbRows'] ?? null) ?? 0);
		if ($cols < 1 || $rows < 1) {
			$warn[] = sprintf('grille %d × %d remplacée par 1 × 1 (comportement de l\'ancien moteur)', $cols, $rows);
			$cols = max(1, $cols);
			$rows = max(1, $rows);
		}
		// labelMaker imprime toujours sur A4 portrait (wkhtmltopdf --page-size A4) :
		// paperWidth ne règle que la largeur de la « planche » où les étiquettes se
		// placent les unes après les autres ; paperHeight n'est pas utilisé. Ce qui
		// sort de la page est rogné. La reprise suit ce qui s'imprimait vraiment.
		$mt = max(0.0, self::num($o['marginTop'] ?? null) ?? 0.0);
		$ml = max(0.0, self::num($o['marginLeft'] ?? null) ?? 0.0);
		$gh = max(0.0, self::num($o['horizontalPadding'] ?? null) ?? 0.0);
		$gv = max(0.0, self::num($o['verticalPadding'] ?? null) ?? 0.0);
		$pair = [(int)round($pw), (int)round($ph)];
		sort($pair);
		if ($pair !== [210, 297]) {
			$warn[] = sprintf('papier déclaré %s × %s mm, mais labelMaker imprime sur A4 portrait : repris en A4 portrait', self::fmt($pw), self::fmt($ph));
		} elseif ($pw > $ph) {
			$warn[] = 'papier déclaré A4 paysage, mais labelMaker imprime sur A4 portrait : repris en A4 portrait';
		}
		// Géométrie réelle de labelMaker (views/generate_pdf.php) : étiquette de
		// (largeur − 0,5) × (hauteur − 0,4) mm plus une bordure de 1 pt, flottante,
		// marge droite = écart horizontal ; rangées de hauteur fixe
		// (int)hauteur − 0,4 + (int)écart vertical, la rangée suivante passant sous
		// les étiquettes de la précédente (clear: both). La reprise garde ce pas,
		// calé sur les planches d'étiquettes des utilisateurs.
		// 1 pt de bordure, arrondi par wkhtmltopdf (--dpi 100) à 1 pixel, soit 0,254 mm
		$border = 2 * 25.4 / 100;
		$LW = self::r2($W - 0.5 + $border);
		$LH = self::r2($H - 0.4 + $border);
		$pitchH = $LW + $gh;
		$rowPitch = (int)$H - 0.4 + (int)$gv;
		// constaté sur les PDF de labelMaker : la bordure ne compte pas dans le
		// placement des étiquettes flottantes (arrondi au pixel à 100 dpi)
		$floatCols = max(1, (int)floor(($pw + 0.5) / ($W - 0.5 + $gh)));
		if ($cols > $floatCols) {
			$warn[] = sprintf('%d colonnes déclarées, mais la planche (%s mm) n\'en contient que %d : les étiquettes se suivaient en %d colonne(s)', $cols, self::fmt($pw), $floatCols, $floatCols);
		}
		$vPitch = $cols > $floatCols ? $LH : max($rowPitch, $LH);
		if (abs($vPitch - ($H + $gv)) > 0.3) {
			$warn[] = sprintf('pas vertical repris tel que labelMaker l\'imprimait : %s mm (étiquette %s + écart %s déclarés)', self::fmt(self::r2($vPitch)), self::fmt($H), self::fmt($gv));
		}
		$paperW = 210.0;
		$paperH = 297.0;
		$orient = 'portrait';
		// la bordure peut faire dépasser de 0,2 mm une étiquette de la taille du papier
		$cw = $W - 0.5;
		$ch = $H - 0.4;
		if ($LW > $paperW - $ml || $LH > $paperH - $mt) {
			if ($cw <= $paperW + 0.01 && $ch <= $paperH + 0.01) {
				$warn[] = sprintf('étiquette %s × %s mm rognée par labelMaker avec les marges %s / %s mm : marges réduites pour l\'imprimer entière', self::fmt($W), self::fmt($H), self::fmt($mt), self::fmt($ml));
			} elseif ($cw <= $paperH + 0.01 && $ch <= $paperW + 0.01) {
				$orient = 'landscape';
				[$paperW, $paperH] = [$paperH, $paperW];
				$warn[] = sprintf('étiquette %s × %s mm plus large que l\'A4 portrait (labelMaker la rognait) : reprise en A4 paysage', self::fmt($W), self::fmt($H));
			} else {
				$res['reason'] = sprintf('étiquette %s × %s mm plus grande qu\'une feuille A4', self::fmt($W), self::fmt($H));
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
			// dernière colonne rognée de 2 mm au plus : marge gauche réduite, puis
			// étiquettes ramenées à la largeur disponible (quelques dixièmes)
			$over = $ml + $want * $LW + ($want - 1) * $gh - $paperW;
			if ($over <= 2.0) {
				$cut = min($ml, $over);
				$ml -= $cut;
				$warn[] = sprintf('dernière colonne rognée de %s mm par labelMaker : marge gauche réduite de %s mm%s', self::fmt(self::r2($over)), self::fmt(self::r2($cut)), $over - $cut > 0.01 ? ', étiquettes rétrécies de ' . self::fmt(self::r2(($over - $cut) / $want)) . ' mm' : '');
				$effCols = $want;
			}
		}
		if ($effCols < $want) {
			$warn[] = sprintf('labelMaker imprimait %d colonne(s), la dernière coupée au bord de la page : reprise en %d colonne(s) entières', min($cols, $floatCols), $effCols);
		}
		// quelques centièmes de trop (bordure) : étiquette ramenée à la largeur disponible
		$LW = min($LW, self::r2(floor(($paperW - $ml - ($effCols - 1) * $gh) / $effCols * 100) / 100));
		$pageRows = max(1, (int)floor(($paperH - $mt - $LH + 0.01) / $vPitch) + 1);
		$effRows = max(1, min((int)ceil($cols * $rows / $effCols), $pageRows));
		if ($effCols !== $cols || $effRows !== $rows) {
			$warn[] = sprintf('grille déclarée %d × %d ; labelMaker en imprimait %d × %d par page : reprise en %d × %d', $cols, $rows, $effCols, $effRows, $effCols, $effRows);
		}
		if ($effCols * $effRows < $cols * $rows) {
			$warn[] = 'labelMaker passait à la page suivante au milieu d\'une planche : l\'enchaînement des pages peut différer';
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
				$warn[] = sprintf('« %s » : position relative (dans le flux) convertie en position absolue (%s mm)', $bid, self::fmt(self::r2($topAbs * self::PX_MM)));
			} else {
				$topAbs = $top;
			}
			if (($w !== null && $w <= 0) || ($hh !== null && $hh <= 0)) {
				$warn[] = sprintf('« %s » : bloc de taille nulle (invisible dans labelMaker), ignoré', $bid);
				continue;
			}
			$rot = in_array('rotate270', $cls, true) ? 270 : (in_array('rotate90', $cls, true) ? 90 : (in_array('rotate180', $cls, true) ? 180 : 0));
			if ($rot === 180) {
				// la feuille de style de labelMaker donne -webkit-transform: rotate(90deg) à rotate180 :
				// wkhtmltopdf (WebKit) l'imprime donc à 90°
				$rot = 90;
				$warn[] = sprintf('« %s » : rotation 180° imprimée à 90° par labelMaker : reprise à 90°', $bid);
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
					// absente du thème : labelMaker ne peut pas l'afficher non plus (rien de perdu à l'impression)
					$warn[] = sprintf('image « %s » absente du thème de cette instance (labelMaker ne l\'affiche pas non plus) : non reprise', basename((string)parse_url($src, PHP_URL_PATH)));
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
				// labelMaker affiche l'image à sa taille naturelle, réduite pour tenir dans
				// max-width × max-height, calée en haut à gauche du bloc : la boîte reprise
				// prend exactement cette taille (sinon « contain » la centrerait)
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
					$warn[] = sprintf('« %s » : trait pivoté converti en trait vertical, à vérifier', $bid);
				} else {
					$el = array_merge($el, ['x' => $x, 'y' => $y, 'w' => self::r2($length * self::PX_MM), 'h' => 1]);
				}
				$el['name'] = 'Trait';
				$elements[] = $el;
				continue;
			}
			if (in_array('inputToDiv', $cls, true) || str_contains($b, '<input')) {
				$el = self::baseEl($eid, 'text');
				$el = array_merge($el, ['source' => 'input', 'text' => (string)($o['inputToDiv'] ?? ''), 'name' => 'Texte saisi à l\'impression',
					'x' => $x, 'y' => $y, 'w' => $ww, 'h' => self::r2($estH * self::PX_MM)]);
				$elements[] = $el;
				continue;
			}
			if ($tpl === null) {
				$loss[] = sprintf('bloc « %s » sans champ ni image : non repris', $bid);
				continue;
			}
			$t = trim(html_entity_decode($tpl, ENT_QUOTES | ENT_HTML5, 'UTF-8'));
			if (str_starts_with($t, '^<unit')) {
				$t = substr($t, 1);
			}
			if ($t === '') {
				$loss[] = sprintf('bloc « %s » au gabarit vide : non repris', $bid);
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
				$warn[] = sprintf('« %s » : gabarit absent du catalogue par défaut de cette instance', $bid);
			}
			if (isset($fields[$key]) && FieldCatalog::signature($fields[$key]) !== $sig) {
				$key = substr($key, 0, 70) . '_' . $n;
			}
			if (!isset($fields[$key])) {
				$fields[$key] = $def;
			}
			$el = self::baseEl($eid, 'text');
			// bloc sans hauteur : hauteur automatique dans labelMaker, les lignes suivantes
			// restent visibles jusqu'au bord de l'étiquette
			$hText = $hh === null ? max($estH * self::PX_MM, $H - 0.4 - $topAbs * self::PX_MM) : $estH * self::PX_MM;
			$el = array_merge($el, ['source' => $key, 'x' => $x, 'y' => $y, 'w' => $ww, 'h' => self::r2($hText), 'rotation' => $rot]);
			if ($rot === 90 || $rot === 270) {
				// labelMaker : bloc en largeur et hauteur automatiques (une ligne), tourné
				// autour de son centre. Repris : cadre local large comme le bloc d'origine
				// (pas de retour à la ligne), même centre, emprise tournée.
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
				$loss[] = sprintf('« %s » : soulignement non repris (non pris en charge)', $bid);
			}
			if ($rot) {
				$warn[] = sprintf('« %s » : texte pivoté de %d°, à vérifier visuellement', $bid, $rot);
			}
			if ($el['x'] + $el['w'] > $W + 0.5 || $el['y'] + $el['h'] > $H + 0.5) {
				$warn[] = sprintf('« %s » : dépasse de l\'étiquette (%s, %s, %s × %s mm)', $bid, self::fmt($el['x']), self::fmt($el['y']), self::fmt($el['w']), self::fmt($el['h']));
			}
			$elements[] = $el;
		}
		// le contenu commence à l'intérieur de la bordure de 1 pt de labelMaker
		foreach ($elements as &$e) {
			$e['x'] = self::r2($e['x'] + $border / 2);
			$e['y'] = self::r2($e['y'] + $border / 2);
		}
		unset($e);
		if (!$elements) {
			$res['reason'] = 'format vide (aucun élément)';
			$res['warnings'] = $warn;
			$res['losses'] = $loss;
			return $res;
		}
		$res['template'] = [
			'schemaVersion' => 2,
			'name' => mb_substr($name, 0, 255),
			'description' => 'Repris de labelMaker',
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

	/** Forme objet (stdClass) attendue par TemplateValidator et TemplateStore. */
	public static function toObject(array $tpl): \stdClass
	{
		$o = json_decode((string)json_encode($tpl, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION));
		if (!$tpl['fields']) {
			$o->fields = new \stdClass();
		}
		return $o;
	}

	/**
	 * Lecture d'autres tables par les champs d'un modèle (point 6 de L2).
	 * @return list<array{key: string, tables: list<string>, catalog: bool, refused: bool}>
	 */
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

	/**
	 * Clé d'origine d'un format : nom du fichier suivi d'une empreinte du nom.
	 * La colonne origin_key suit une collation insensible à la casse et aux
	 * accents : deux fichiers comme « Étiquettes_24x » et « ETIQUETTES_24x »
	 * y seraient confondus sans l'empreinte.
	 */
	public static function originKey(string $fileName): string
	{
		return mb_substr($fileName, 0, 170) . ' #' . substr(sha1($fileName), 0, 12);
	}

	/** @return array<string, mixed>|null modèle repris existant (même supprimé) */
	public static function existing(string $originKey): ?array
	{
		$res = Schema::db()->query('SELECT template_id, name, revision, deleted, json FROM labelstudio_templates WHERE origin_kind = ? AND origin_key = ?', [self::ORIGIN, $originKey]);
		return ($res && $res->nextRow()) ? $res->getRow() : null;
	}

	/** Identifiant d'un groupe CollectiveAccess par son code, ou null. */
	public static function groupId(?string $code): ?int
	{
		if ($code === null || $code === '') {
			return null;
		}
		$res = Schema::db()->query('SELECT group_id FROM ca_user_groups WHERE code = ?', [$code]);
		return ($res && $res->nextRow()) ? (int)$res->get('group_id') : null;
	}

	/**
	 * Importe un format converti. Renvoie [action, template_id, message].
	 * action : créé, mis à jour, inchangé, ignoré (modifié dans labelstudio), ignoré (supprimé dans labelstudio), refusé
	 * @param array<string, mixed> $conv résultat de convert()
	 * @return array{0: string, 1: ?int, 2: string}
	 */
	public static function import(\ca_users $user, string $originKey, array &$conv, bool $dryRun): array
	{
		$tpl = $conv['template'];
		$groupId = null;
		if ($tpl['scope'] === 'group') {
			$groupId = self::groupId((string)$tpl['group']);
			if ($groupId === null) {
				$conv['warnings'][] = sprintf('groupe « %s » absent de cette instance : modèle commun (portée globale)', (string)$tpl['group']);
				$tpl['scope'] = 'global';
				$tpl['group'] = null;
				$conv['template'] = $tpl;
			}
		}
		$obj = self::toObject($tpl);
		$errors = TemplateValidator::validate(TemplateValidator::upgrade($obj));
		if ($errors) {
			return ['refusé', null, 'non conforme : ' . implode(' ; ', array_map(static fn (array $e): string => $e['path'] . ' ' . $e['message'], array_slice($errors, 0, 3)))];
		}
		$old = self::existing($originKey);
		if ($old !== null) {
			$oldJson = json_decode((string)$old['json'], true);
			$oldSha = is_array($oldJson) ? ($oldJson['origin']['sha1'] ?? null) : null;
			if ((int)$old['deleted'] === 1) {
				return ['ignoré (supprimé dans labelstudio)', (int)$old['template_id'], 'supprimé par un utilisateur : non recréé'];
			}
			$oldConverter = is_array($oldJson) ? ($oldJson['origin']['converter'] ?? null) : null;
			if ($oldSha === $conv['sha1'] && $oldConverter === self::CONVERTER) {
				return ['inchangé', (int)$old['template_id'], ''];
			}
			if ((int)$old['revision'] !== 1) {
				return ['ignoré (modifié dans labelstudio)', (int)$old['template_id'], 'format labelMaker ou convertisseur modifié depuis la reprise, mais le modèle a été retouché dans labelstudio : non écrasé'];
			}
			if ($dryRun) {
				return ['à mettre à jour', (int)$old['template_id'], ''];
			}
			$json = (string)json_encode($obj, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
			Schema::db()->query(
				'UPDATE labelstudio_templates SET table_num = ?, name = ?, scope = ?, group_id = ?, json = ?, updated_on = ?, updated_by = ? WHERE template_id = ? AND revision = 1',
				[(int)\Datamodel::getTableNum((string)$tpl['table']), mb_substr((string)$tpl['name'], 0, 255), $tpl['scope'], $groupId, $json, time(), (int)$user->getPrimaryKey(), (int)$old['template_id']]
			);
			EventLog::sys('labelmaker.update', sprintf('Modèle « %s » mis à jour depuis labelMaker', (string)$tpl['name']), ['template_id' => (int)$old['template_id'], 'origin_key' => $originKey]);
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
		EventLog::sys('labelmaker.import', sprintf('Modèle « %s » repris de labelMaker', (string)$tpl['name']), ['template_id' => $id, 'origin_key' => $originKey]);
		return ['créé', $id, ''];
	}

	/**
	 * Retrait des modèles repris (révision 1 seulement ; les modèles retouchés
	 * dans labelstudio sont gardés, sauf $all). Suppression définitive.
	 * $fileName : seulement le modèle repris de ce format (nom du fichier).
	 * @return array{removed: list<array{id: int, name: string}>, kept: list<array{id: int, name: string, revision: int}>}
	 */
	public static function remove(bool $all, bool $dryRun, ?string $fileName = null): array
	{
		$out = ['removed' => [], 'kept' => []];
		if ($fileName !== null) {
			// un seul format : sa clé d'origine (nom du fichier et empreinte)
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
			EventLog::sys('labelmaker.remove', sprintf('%d modèle(s) repris de labelMaker supprimé(s)', count($out['removed'])), ['ids' => $ids, 'format' => $fileName]);
		}
		return $out;
	}
}
