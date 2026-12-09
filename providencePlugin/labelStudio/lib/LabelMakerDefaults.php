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

namespace LabelStudio;

/**
 * Champs par défaut repris du labelMaker de l'instance (Q-L2-2, décision de
 * GM du 09/12). Lecture seule du greffon voisin app/plugins/labelMaker :
 *  - conf/labelMaker.conf : <table>.available_bundles (code, titre,
 *    display_template) ;
 *  - layouts/* : gabarits data-template des blocs de chaque format, table
 *    déduite comme au lot L7 (CONTRAT.md § j.3).
 * Sans labelMaker, rien n'est rendu et le catalogue reste celui de § e.6.
 */
final class LabelMakerDefaults
{
	/** @var array<string, list<array<string, mixed>>>|null */
	private static ?array $byTable = null;

	public static function dir(): ?string
	{
		$dir = dirname(Plugin::dir()) . '/labelMaker';
		return is_file($dir . '/conf/labelMaker.conf') ? $dir : null;
	}

	public static function reset(): void
	{
		self::$byTable = null;
	}

	/**
	 * Champs labelMaker d'une table, dans l'ordre de labelMaker.conf puis des
	 * formats : {label, kind, bundle|template, keyHint, origin}.
	 * @return list<array<string, mixed>>
	 */
	public static function fieldsFor(string $table): array
	{
		if (self::$byTable === null) {
			self::$byTable = self::load();
		}
		return self::$byTable[$table] ?? [];
	}

	/** @return array<string, list<array<string, mixed>>> */
	private static function load(): array
	{
		$dir = self::dir();
		if ($dir === null) {
			return [];
		}
		$out = [];
		$seen = [];
		$push = static function (string $table, array $f) use (&$out, &$seen): void {
			$sig = $f['kind'] === 'bundle' ? 'b:' . $f['bundle'] : 't:' . $f['template'];
			if (isset($seen[$table][$sig])) {
				return;
			}
			$seen[$table][$sig] = true;
			$out[$table][] = $f;
		};
		try {
			// 1. labelMaker.conf
			$conf = \Configuration::load($dir . '/conf/labelMaker.conf');
			foreach (Plugin::TABLES as $table) {
				$def = $conf->getAssoc($table);
				$bundles = is_array($def['available_bundles'] ?? null) ? $def['available_bundles'] : [];
				foreach ($bundles as $code => $opts) {
					$code = (string)$code;
					$opts = is_array($opts) ? $opts : [];
					$label = trim((string)($opts['titre'] ?? ''));
					$tpl = trim(html_entity_decode((string)($opts['display_template'] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
					if ($tpl !== '') {
						$push($table, ['label' => $label !== '' ? $label : self::elementLabel($code), 'kind' => 'template', 'template' => $tpl, 'keyHint' => $code, 'origin' => 'conf']);
					} elseif (preg_match('/^[A-Za-z0-9_]+$/', $code)) {
						$bundle = $code === 'preferred_labels' ? FieldCatalog::labelBundle($table) : $table . '.' . $code;
						$push($table, ['label' => $label, 'kind' => 'bundle', 'bundle' => $bundle, 'keyHint' => $code, 'origin' => 'conf']);
					}
				}
			}
			// 2. formats (layouts)
			foreach ((array)glob($dir . '/layouts/*') as $file) {
				if (!is_file($file) || filesize($file) > 5 * 1024 * 1024) {
					continue;
				}
				$blocks = self::layoutBlocks((string)file_get_contents($file));
				if (!$blocks) {
					continue;
				}
				$table = self::rootTable(array_column($blocks, 'template'));
				if (!in_array($table, Plugin::TABLES, true)) {
					continue;
				}
				foreach ($blocks as $b) {
					$t = $b['template'];
					if (preg_match('/^\^(ca_[a-z_]+)\.([A-Za-z0-9_.]+)$/', $t, $m) && $m[1] === $table) {
						$bundle = $m[2] === 'preferred_labels' ? FieldCatalog::labelBundle($table) : $table . '.' . $m[2];
						$push($table, ['label' => $b['label'], 'kind' => 'bundle', 'bundle' => $bundle, 'keyHint' => $m[2], 'origin' => 'layout']);
					} else {
						$push($table, ['label' => $b['label'], 'kind' => 'template', 'template' => $t, 'keyHint' => $b['id'], 'origin' => 'layout']);
					}
				}
			}
		} catch (\Throwable $e) {
			EventLog::err('labelmaker.read', 'Lecture du paramétrage labelMaker impossible', ['error' => $e->getMessage()]);
			return [];
		}
		return $out;
	}

	/**
	 * Blocs à gabarit d'un format labelMaker (CONTRAT.md § j.2) :
	 * {template, label, id}. @return list<array{template: string, label: string, id: string}>
	 */
	public static function layoutBlocks(string $raw): array
	{
		$content = null;
		foreach (explode('&', $raw) as $part) {
			if (strncmp($part, 'labelContent=', 13) === 0) {
				$v = rawurldecode(substr($part, 13));
				$v .= str_repeat('=', (4 - strlen($v) % 4) % 4);
				$content = (string)base64_decode($v, false);
			}
		}
		if ($content === null || $content === '') {
			return [];
		}
		$blocks = [];
		// balise ouvrante dont les attributs peuvent contenir « > » entre guillemets
		if (!preg_match_all('/<div\b((?:[^>"\']|"[^"]*"|\'[^\']*\')*)>(.*?)(?=<div\b|<\/div>)/s', $content, $mm, PREG_SET_ORDER)) {
			return [];
		}
		foreach ($mm as $m) {
			if (!preg_match('/data-template="([^"]*)"/', $m[1], $tm)) {
				continue;
			}
			$t = trim(html_entity_decode($tm[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
			if (str_starts_with($t, '^<unit')) {
				$t = substr($t, 1);
			}
			if ($t === '') {
				continue;
			}
			$label = trim((string)preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags(str_replace('✗', '', $m[2])), ENT_QUOTES | ENT_HTML5, 'UTF-8')));
			$id = preg_match('/\bid="([^"]*)"/', $m[1], $im) ? (string)$im[1] : '';
			$id = (string)preg_replace('/\d{10,}$/', '', (string)preg_replace('/^bundleName_/', '', $id));
			$blocks[] = ['template' => $t, 'label' => $label !== '' ? mb_substr($label, 0, 100) : $t, 'id' => $id];
		}
		return $blocks;
	}

	/** Libellé d'un élément de métadonnées, ou son code. */
	private static function elementLabel(string $code): string
	{
		try {
			if (class_exists('\\ca_metadata_elements') && method_exists('\\ca_metadata_elements', 'getElementLabel')) {
				$l = (string)\ca_metadata_elements::getElementLabel($code);
				if ($l !== '') {
					return $l;
				}
			}
		} catch (\Throwable $e) {
			// code brut
		}
		return $code;
	}

	/** Table d'un format, règle de § j.3 (D14). @param list<string> $templates */
	public static function rootTable(array $templates): string
	{
		$direct = [];
		foreach ($templates as $t) {
			$t2 = (string)preg_replace('/<unit.*?<\/unit>/s', '', $t);
			if (preg_match_all('/\^(ca_[a-z_]+)\./', $t2, $m)) {
				foreach ($m[1] as $x) {
					$direct[$x] = true;
				}
			}
		}
		if (isset($direct['ca_objects'])) {
			return 'ca_objects';
		}
		if ($direct && array_keys($direct) === ['ca_entities']) {
			return 'ca_entities';
		}
		return 'ca_collections';
	}
}
