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

return [
	'plugin.description' => "Étiquettes : modèles et impression PDF (labelStudio)",

	'role.edit.label' => "Étiquettes : créer et modifier ses modèles",
	'role.edit.description' => "Ouvre l'éditeur ; crée, modifie, copie et supprime ses modèles personnels.",
	'role.shared.label' => "Étiquettes : gérer les modèles partagés",
	'role.shared.description' => "Publie, modifie et supprime les modèles de ses groupes et les modèles communs à tous. Donne accès à l'éditeur même sans l'action précédente.",
	'role.configure.label' => "Étiquettes : configurer",
	'role.configure.description' => "Installe et met à jour les tables, choisit les champs proposés par table et par type, modifie les réglages, indique et vérifie le chemin de wkhtmltopdf.",

	'menu.templates' => "Modèles d'étiquettes",
	'menu.configuration' => "Configuration des étiquettes",
	'menu.versions' => "(labelStudio {plugin}, schéma {schema}/{latest})",
	'menu.install_required' => "Installer labelStudio",

	'host.title' => "Étiquettes",
	'host.unavailable' => "L'impression d'étiquettes n'est pas disponible sur ce serveur. Contactez l'administrateur de CollectiveAccess.",
	'host.not_installed' => "labelStudio n'est pas encore installé (ou est en cours de mise à jour). Contactez l'administrateur de CollectiveAccess.",
	'host.install_title' => "Installer labelStudio",
	'host.upgrade_title' => "Mettre à jour labelStudio",
	'host.install_button' => "Installer",
	'host.upgrade_button' => "Mettre à jour",
	'host.recheck_button' => "Vérifier de nouveau",
	'host.close' => "Fermer",
	'host.ui_missing' => "L'interface compilée (ui/dist) est absente : écran de secours du plugin.",
	'host.schema_ok' => "Tables installées, schéma à jour (version {version}).",
	'host.engine' => "Moteur PDF",
	'host.versions' => "labelStudio {plugin}, schéma {schema}/{latest}.",
	'host.tables' => "Tables",
	'host.tables_absent' => "Les tables de labelStudio ne sont pas encore installées. L'installation applique les migrations et crée les tables suivantes :",
	'host.tables_outdated' => "Les tables de labelStudio doivent être mises à jour. Migrations à appliquer :",
	'host.migration' => "Migration {version} ({name})",
	'host.engine_path' => "Chemin de wkhtmltopdf :",
	'host.engine_state.ok' => "En service",
	'host.engine_state.missing' => "Introuvable",
	'host.engine_state.misconfigured' => "Mal configuré",
	'host.engine_state.unsupported' => "Version non prise en charge",
	'host.engine_state.failing' => "En échec à l'essai",
	'host.engine_message' => "labelStudio a besoin de wkhtmltopdf 0.12.6, version « with patched qt », sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur https://github.com/wkhtmltopdf/packaging/releases (par exemple `apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb`), puis cliquez sur « Vérifier de nouveau ». Le paquet wkhtmltopdf fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas. Si le programme est installé hors du PATH, indiquez son chemin ci-dessous.",

	'error.BAD_REQUEST' => "Requête incorrecte.",
	'error.VALIDATION_FAILED' => "Données non conformes.",
	'error.CSRF_INVALID' => "Jeton de sécurité absent ou invalide. Rechargez la page.",
	'error.FORBIDDEN' => "Vous n'avez pas le droit d'effectuer cette action.",
	'error.NOT_FOUND' => "Élément introuvable.",
	'error.PLUGIN_DISABLED' => "Le plugin labelStudio est désactivé.",
	'error.METHOD_NOT_ALLOWED' => "Méthode HTTP non autorisée pour cette action.",
	'error.CONFLICT' => "Conflit : l'élément a changé entre-temps.",
	'error.CONFLICT_MIGRATE' => "Mise à jour déjà en cours.",
	'error.TOO_LARGE' => "Demande trop volumineuse.",
	'error.INTERNAL_ERROR' => "Erreur interne du serveur.",
	'error.NOT_INSTALLED' => "labelStudio n'est pas encore installé.",
	'error.SCHEMA_OUTDATED' => "Les tables de labelStudio doivent être mises à jour.",
	'error.SCHEMA_NEWER' => "La base est plus récente que le plugin : modification désactivée.",
	'error.ENGINE_UNAVAILABLE' => "L'impression d'étiquettes n'est pas disponible sur ce serveur (wkhtmltopdf).",
	'error.NOT_IMPLEMENTED' => "Fonction prévue dans un lot ultérieur, pas encore disponible.",

	'engine.reason.missing' => "wkhtmltopdf est introuvable (réglage, external_applications.conf, PATH).",
	'engine.reason.setting_invalid' => "Le chemin du réglage wkhtmltopdfPath n'est pas un programme wkhtmltopdf exécutable.",
	'engine.reason.providence_invalid' => "Le chemin de wkhtmltopdf_app (external_applications.conf) n'est pas un programme wkhtmltopdf exécutable.",
	'engine.reason.proc_open' => "La fonction PHP proc_open est désactivée.",
	'engine.reason.version_unreadable' => "La version de wkhtmltopdf n'a pas pu être lue.",
	'engine.reason.version_old' => "Version {version} trouvée, 0.12.6 exigée.",
	'engine.reason.unpatched' => "Version {version} sans Qt patché (« with patched qt » exigé).",
	'engine.reason.selftest' => "L'essai de rendu a échoué : {detail}",
	'engine.reason.fonts' => "Le répertoire des polices fonts/ttf n'est pas lisible.",
	'engine.reason.tempdir' => "Le répertoire temporaire labelStudio n'est pas accessible en écriture.",
	'engine.reason.not_checked' => "Vérification complète pas encore faite.",
	'launcher.record_button' => "Étiquettes",
	'launcher.set_button' => "Étiquettes de l'ensemble",
	'launcher.block_title' => "Étiquettes",
	'launcher.print_all' => "Imprimer des étiquettes… (tous les résultats : {count})",
	'launcher.print_checked' => "Les {count} fiches cochées",
	'launcher.no_results' => "Aucun résultat à imprimer.",
	'launcher.loading' => "Chargement des étiquettes…",
];
