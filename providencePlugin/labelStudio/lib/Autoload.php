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

/*
 * Loader of the plugin classes, limited to the LabelStudio\ namespace.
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
