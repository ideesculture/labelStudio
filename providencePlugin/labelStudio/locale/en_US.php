<?php
/* ----------------------------------------------------------------------
 * labelstudio, plugin CollectiveAccess Providence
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

// Les chaînes absentes ici retombent sur fr_FR.
return [
	'plugin.description' => "Labels: templates and PDF printing (labelStudio)",

	'role.edit.label' => "Labels: create and edit own templates",
	'role.edit.description' => "Opens the editor; creates, edits, copies and deletes personal templates.",
	'role.shared.label' => "Labels: manage shared templates",
	'role.shared.description' => "Publishes, edits and deletes group templates and templates shared with everyone. Grants editor access even without the previous action.",
	'role.configure.label' => "Labels: configure",
	'role.configure.description' => "Installs and upgrades tables, chooses the fields offered per table and type, changes settings, sets and checks the wkhtmltopdf path.",

	'menu.templates' => "Label templates",
	'menu.configuration' => "Label configuration",
	'menu.versions' => "(labelStudio {plugin}, schema {schema}/{latest})",
	'menu.install_required' => "Install labelStudio",

	'host.title' => "Labels",
	'host.unavailable' => "Label printing is not available on this server. Please contact your CollectiveAccess administrator.",
	'host.not_installed' => "labelStudio is not installed yet (or is being upgraded). Please contact your CollectiveAccess administrator.",
	'host.install_title' => "Install labelStudio",
	'host.upgrade_title' => "Upgrade labelStudio",
	'host.install_button' => "Install",
	'host.upgrade_button' => "Upgrade",
	'host.recheck_button' => "Check again",
	'host.close' => "Close",
	'host.versions' => "labelStudio {plugin}, schema {schema}/{latest}.",
	'host.tables' => "Tables",
	'host.tables_absent' => "The labelStudio tables are not installed yet. Installing applies the migrations and creates the following tables:",
	'host.tables_outdated' => "The labelStudio tables must be upgraded. Migrations to apply:",
	'host.migration' => "Migration {version} ({name})",
	'host.engine' => "PDF engine",
	'host.engine_path' => "Path to wkhtmltopdf:",
	'host.engine_state.ok' => "Running",
	'host.engine_state.missing' => "Not found",
	'host.engine_state.misconfigured' => "Misconfigured",
	'host.engine_state.unsupported' => "Unsupported version",
	'host.engine_state.failing' => "Failing its self-test",
	'launcher.record_button' => "Labels",
	'launcher.set_button' => "Labels for this set",
	'launcher.block_title' => "Labels",
	'launcher.print_all' => "Print labels… (all results: {count})",
	'launcher.print_checked' => "The {count} checked records",
	'launcher.no_results' => "No results to print.",
	'launcher.loading' => "Loading labels…",
];
