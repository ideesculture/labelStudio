<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
declare(strict_types=1);

/* LabelStudio\Print\Engine is loaded from lib/Print/Engine.php. */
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
