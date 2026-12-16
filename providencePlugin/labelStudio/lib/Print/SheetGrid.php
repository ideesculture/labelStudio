<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio\Print;

/** Page and label counts for the quotas. Keep in sync with src/lib/engine.js (tests/fixtures/grid-cases.json). */
final class SheetGrid
{
	private const EPS = 0.01;

	/** In mm, portrait. */
	public const PAPERS = ['A5' => [148.0, 210.0], 'A4' => [210.0, 297.0], 'A3' => [297.0, 420.0]];

	/** @param array<string, mixed> $sheet @return array{w: float, h: float} */
	public static function paperSize(array $sheet): array
	{
		if (($sheet['paper'] ?? 'A4') === 'custom') {
			$w = (float)($sheet['custom']['w'] ?? 210);
			$h = (float)($sheet['custom']['h'] ?? 297);
		} else {
			[$w, $h] = self::PAPERS[(string)($sheet['paper'] ?? 'A4')] ?? self::PAPERS['A4'];
		}
		$short = min($w, $h);
		$long = max($w, $h);
		return (($sheet['orientation'] ?? 'portrait') === 'landscape') ? ['w' => $long, 'h' => $short] : ['w' => $short, 'h' => $long];
	}

	private static function fitCount(float $avail, float $size, float $gap): int
	{
		if ($size <= 0 || $avail <= 0) {
			return 0;
		}
		return max(0, (int)floor(($avail + $gap + self::EPS) / ($size + $gap)));
	}

	/** JavaScript Math.round: halves go up. */
	private static function jsRound(float $v): int
	{
		return (int)floor($v + 0.5);
	}

	/**
	 * @param array<string, mixed> $sheet @param array<string, mixed> $label
	 * @return array{paper: array{w: float, h: float}, cols: int, rows: int, perPage: int}
	 */
	public static function layout(array $sheet, array $label): array
	{
		$p = self::paperSize($sheet);
		$m = $sheet['margins'] ?? [];
		$g = $sheet['gap'] ?? [];
		$availW = $p['w'] - (float)($m['left'] ?? 0) - (float)($m['right'] ?? 0);
		$availH = $p['h'] - (float)($m['top'] ?? 0) - (float)($m['bottom'] ?? 0);
		$lw = (float)($label['width'] ?? 0);
		$lh = (float)($label['height'] ?? 0);
		if (!empty($sheet['force'])) {
			$cols = max(1, self::jsRound((float)($sheet['cols'] ?? 1)) ?: 1);
			$rows = max(1, self::jsRound((float)($sheet['rows'] ?? 1)) ?: 1);
		} else {
			$cols = self::fitCount($availW, $lw, (float)($g['h'] ?? 0));
			$rows = self::fitCount($availH, $lh, (float)($g['v'] ?? 0));
		}
		return ['paper' => $p, 'cols' => $cols, 'rows' => $rows, 'perPage' => $cols * $rows];
	}

	/**
	 * @param array<string, mixed> $sheet @param array<string, mixed> $label
	 * @return array{pages: int, labels: int, perPage: int}
	 */
	public static function count(array $sheet, array $label, int $records): array
	{
		$layout = self::layout($sheet, $label);
		$per = $layout['perPage'];
		if ($per <= 0) {
			return ['pages' => 0, 'labels' => 0, 'perPage' => 0];
		}
		$start = min(max(0, self::jsRound((float)($sheet['start'] ?? 0))), $per);
		$copies = max(1, self::jsRound((float)($sheet['copies'] ?? 1)) ?: 1);
		if (($sheet['fill'] ?? 'successive') === 'page') {
			if ($records === 0) {
				return ['pages' => 1, 'labels' => 0, 'perPage' => $per];
			}
			return ['pages' => $records, 'labels' => ($per - $start) + ($records - 1) * $per, 'perPage' => $per];
		}
		$seq = $records * $copies;
		$firstRoom = $per - $start;
		$pages = 1;
		if ($seq > $firstRoom) {
			$pages += (int)ceil(($seq - $firstRoom) / $per);
		}
		return ['pages' => $pages, 'labels' => $seq, 'perPage' => $per];
	}
}
