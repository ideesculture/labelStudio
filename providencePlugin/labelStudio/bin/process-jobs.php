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
/*
 * Manual processing of the PDF queue (fallback; never required, CONTRAT.md § i.8).
 *   php app/plugins/labelStudio/bin/process-jobs.php
 * Run as the web server user (shared temporary files).
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$setup = dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "Providence setup.php not found: $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Jobs;
use LabelStudio\Plugin;
use LabelStudio\Schema;

if (!Plugin::isEnabled()) {
	fwrite(STDERR, "plugin disabled\n");
	exit(1);
}
if (!in_array(Schema::state()['state'], ['ok', 'newer'], true)) {
	fwrite(STDERR, "tables missing or in need of an update\n");
	exit(1);
}
Jobs::housekeeping();
$n = Jobs::runQueue();
echo "jobs processed: $n\n";
