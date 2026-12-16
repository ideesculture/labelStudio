<?php
/*
 * labelStudio, CollectiveAccess Providence plugin
 * Copyright (C) 2026 IdéesCulture. GNU GPL version 3, see LICENSE.
 */
/*
 * Manual processing of the PDF queue (optional fallback), as the web server user:
 *   php app/plugins/labelStudio/bin/process-jobs.php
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
