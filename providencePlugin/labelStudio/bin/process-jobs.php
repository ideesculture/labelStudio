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
/*
 * Traitement manuel de la file PDF (secours ; jamais requis, CONTRAT.md § i.8).
 *   php app/plugins/labelStudio/bin/process-jobs.php
 * Lancer sous l'utilisateur du serveur web (fichiers temporaires partagés).
 */
declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
	exit(1);
}
$setup = dirname(__DIR__, 4) . '/setup.php';
if (!is_file($setup)) {
	fwrite(STDERR, "setup.php de Providence introuvable : $setup\n");
	exit(2);
}
require_once $setup;
require_once dirname(__DIR__) . '/lib/Autoload.php';

use LabelStudio\Jobs;
use LabelStudio\Plugin;
use LabelStudio\Schema;

if (!Plugin::isEnabled()) {
	fwrite(STDERR, "greffon désactivé\n");
	exit(1);
}
if (!in_array(Schema::state()['state'], ['ok', 'newer'], true)) {
	fwrite(STDERR, "tables absentes ou à mettre à jour\n");
	exit(1);
}
Jobs::housekeeping();
$n = Jobs::runQueue();
echo "travaux traités : $n\n";
