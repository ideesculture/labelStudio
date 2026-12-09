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
 * Chaînes du PHP (boutons, menu, erreurs, actions de rôle), en fr_FR par
 * défaut, en en_US si la langue de l'interface Providence est l'anglais.
 */
final class I18n
{
	/** @var array<string, array<string, string>> */
	private static array $tables = [];

	public static function locale(): string
	{
		global $g_ui_locale;
		$locale = is_string($g_ui_locale ?? null) ? $g_ui_locale : 'fr_FR';
		return (strncmp($locale, 'en', 2) === 0) ? 'en_US' : 'fr_FR';
	}

	/**
	 * @param array<string, string|int> $vars remplacements {nom}
	 */
	public static function t(string $key, array $vars = []): string
	{
		$text = self::table(self::locale())[$key] ?? self::table('fr_FR')[$key] ?? $key;
		foreach ($vars as $name => $value) {
			$text = str_replace('{' . $name . '}', (string)$value, $text);
		}
		return $text;
	}

	/** @return array<string, string> */
	private static function table(string $locale): array
	{
		if (!isset(self::$tables[$locale])) {
			$file = Plugin::path('locale/' . $locale . '.php');
			$data = is_file($file) ? include $file : [];
			self::$tables[$locale] = is_array($data) ? $data : [];
		}
		return self::$tables[$locale];
	}
}
