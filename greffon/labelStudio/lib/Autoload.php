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

/*
 * Chargeur des classes du greffon, limité à l'espace de noms LabelStudio\.
 * LabelStudio\Print\Engine -> lib/Print/Engine.php
 */
if (!defined('__LABELSTUDIO_AUTOLOAD__')) {
	define('__LABELSTUDIO_AUTOLOAD__', 1);
	spl_autoload_register(static function (string $class): void {
		$prefix = 'LabelStudio\\';
		if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
			return;
		}
		$relative = substr($class, strlen($prefix));
		if (!preg_match('/^[A-Za-z0-9_\\\\]+$/', $relative)) {
			return;
		}
		$file = __DIR__ . '/' . str_replace('\\', '/', $relative) . '.php';
		if (is_file($file)) {
			require_once $file;
		}
	});
}
