<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

namespace LabelStudio;

/** Strings of the PHP side, in the language of the Providence interface (French or English). */
final class I18n
{
	/** @var array<string, array<string, string>> */
	private static array $tables = [];

	public static function locale(): string
	{
		global $g_ui_locale;
		$locale = is_string($g_ui_locale ?? null) ? $g_ui_locale : 'en_US';
		return (strncmp($locale, 'fr', 2) === 0) ? 'fr_FR' : 'en_US';
	}

	/** @param array<string, string|int> $vars values of the {name} placeholders */
	public static function t(string $key, array $vars = []): string
	{
		$text = self::table(self::locale())[$key] ?? self::table('en_US')[$key] ?? self::table('fr_FR')[$key] ?? $key;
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
