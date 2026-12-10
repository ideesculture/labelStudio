![logo-labelstudio.png](logo-labelstudio.png)

# labelStudio : plugin d'étiquettes pour CollectiveAccess Providence

Copyright (C) 2026 IdéesCulture. Licence publique générale GNU, version 3 (fichier `LICENSE`).

labelstudio permet de concevoir des modèles d'étiquettes et de les imprimer en PDF depuis les fiches, les ensembles et les résultats de recherche de Providence. Les PDF sont produits sur le serveur par wkhtmltopdf.

## Prérequis

- CollectiveAccess Providence 2.0 ou plus récent ;
- PHP 8.1 à 8.4, avec la fonction `proc_open` autorisée (absente de `disable_functions`) ;
- **wkhtmltopdf 0.12.6 ou plus récent, version « with patched qt »**, sur le serveur web. Installez le paquet wkhtmltox 0.12.6.1 qui correspond à votre système, publié sur [https://github.com/wkhtmltopdf/packaging/releases](https://github.com/wkhtmltopdf/packaging/releases) (par exemple `apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb`). Le paquet `wkhtmltopdf` fourni par Debian et Ubuntu n'a pas le Qt patché et ne convient pas.

Sans wkhtmltopdf utilisable, ou tant que ses tables ne sont pas installées, le plugin reste **bloqué** : aucun bouton ni bloc n'apparaît, pour personne. Seuls les titulaires du droit « Étiquettes : configurer » voient l'entrée de menu « Installer labelStudio », qui mène à l'écran d'installation.

## Installation

1. Copier ce répertoire `labelStudio` dans `app/plugins/` de Providence, depuis une copie du dépôt (`providencePlugin/labelStudio`) ou depuis l'archive `labelstudio-<version>.tar.gz` (ou `.zip`). Le nom du répertoire doit rester `labelStudio`. Aucun fichier de configuration n'est nécessaire, et aucun fichier du cœur ni du thème n'est modifié. L'interface est déjà compilée (`ui/dist`) : aucun serveur Node.js n'est nécessaire.
2. Se connecter en administrateur, puis ouvrir **Gérer > Installer labelStudio**. L'écran d'installation liste les tables à créer ; le bouton **Installer** les crée.
3. Accorder les droits (ci-dessous) aux rôles concernés.

Les tables créées portent toutes le préfixe `labelstudio_` : `labelstudio_schema`, `labelstudio_templates`, `labelstudio_fields`, `labelstudio_settings`, `labelstudio_selections`, `labelstudio_jobs`. Le plugin n'écrit dans aucune table de CollectiveAccess, sauf le journal des événements (`ca_eventlog`, source `labelstudio`).

Si wkhtmltopdf est installé hors des chemins habituels, indiquez son chemin absolu dans la rubrique « Moteur PDF » de l'écran d'installation (réglage `wkhtmltopdfPath`), puis cliquez sur **Vérifier de nouveau**. Sinon le plugin le cherche dans `external_applications.conf` (`wkhtmltopdf_app`), puis dans le `PATH`, `/usr/local/bin` et `/usr/bin`.

Les fichiers de l'interface (JavaScript, CSS, polices) sont servis par une action PHP du plugin (`index.php/labelStudio/LsAssets/…`), donc derrière l'authentification de Providence, SSO compris. Le `.htaccess` du plugin interdit tout accès direct au répertoire.

Versions : l'écran d'installation (`index.php/labelStudio/LsHost/Index/route/installation`), qui reste accessible après l'installation, affiche la version du plugin et celle des tables. Par exemple : « labelStudio 1.0.0-rc.14, schéma 1/1 ». Le menu Gérer n'affiche aucun numéro de version. Elles figurent aussi dans `LsApi/Status` (`pluginVersion`, `schema`).

## Droits

L'impression est ouverte à tout utilisateur connecté. Les autres fonctions sont refusées par défaut et s'accordent par les rôles (éditeur de rôles, rubrique « Plugin actions ») :


| Action de rôle                                                                         | Effet                                                                                       |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Étiquettes : créer et modifier ses modèles (`can_edit_labelstudio_templates`)        | ouvre l'éditeur ; modèles personnels                                                      |
| Étiquettes : gérer les modèles partagés (`can_manage_shared_labelstudio_templates`) | modèles des groupes et modèles communs                                                    |
| Étiquettes : configurer (`can_configure_labelstudio`)                                  | installation et mise à jour des tables, champs proposés, réglages, chemin de wkhtmltopdf |

L'administrateur de Providence et les rôles « administrateur » ont les trois droits. La barre de menus de Providence peut rester en cache jusqu'à 10 minutes (`do_menu_bar_caching`) : un changement de droits apparaît alors au plus tard à la reconnexion.

**Lecture des fiches liées.** Les champs du catalogue par défaut, dont ceux repris de labelMaker, peuvent afficher des données de fiches liées (lieu, opération, responsable…). Tant que le contrôle d'accès par fiche de Providence est désactivé (`perform_item_level_access_checking = 0` dans `app.conf`), ils les lisent sans filtrage, comme labelMaker. Si ce contrôle est activé, labelStudio refuse ces lectures : le champ disparaît de l'éditeur, une impression le signale et l'imprime vide, et le journal reçoit une entrée `[acl.cross_table_refused]`. Seuls restent permis les champs « fiches liées » du catalogue (libellé et numéro des fiches liées, parent, emplacement), qui filtrent chaque fiche liée selon les droits de l'utilisateur. Essai : `sudo -u www-data php app/plugins/labelStudio/tests/acl-l7.php --utilisateur=<administrateur> --table=ca_objects --id=<fiche>`.

## Mise à jour

Remplacer le répertoire `app/plugins/labelStudio/` par la nouvelle version, puis ouvrir labelstudio en administrateur : si les tables doivent évoluer, l'écran d'installation propose **Mettre à jour**. Aucune mise à jour de tables ne s'exécute toute seule.

## Vocabulaire des modèles partagés

Par défaut, les modèles partagés se rangent sous « Mon groupe » (groupe d'utilisateurs de Providence) et « Toute la base ». Pour d'autres termes, par exemple « Ma région » et « National », copier `conf/labelstudio.conf.exemple` en `conf/labelstudio.conf` et renseigner les lignes `scope_group_…` et `scope_global_…`. Un utilisateur membre de plusieurs groupes choisit le groupe au moment d'enregistrer un modèle partagé.

## Désactivation sans retrait

Copier `conf/labelstudio.conf.exemple` en `conf/labelstudio.conf` et y mettre `enabled = 0`. Le plugin devient inactif (menu, boutons et API).

## Retrait

1. Supprimer le répertoire `app/plugins/labelStudio/`. Providence continue de fonctionner sans erreur.
2. Facultatif : `support/bin/caUtils clear-caches` (vide le cache des actions de rôle et le résultat de la vérification de wkhtmltopdf).
3. Facultatif : supprimer les PDF temporaires, dans le sous-répertoire `labelstudio/` du répertoire temporaire de Providence (`app/tmp/labelstudio/` par défaut).

Les tables `labelstudio_` et les entrées du journal sont **conservées** : une réinstallation retrouve les modèles et les réglages. Les actions de rôle déjà accordées restent dans les rôles, sans effet.

Suppression définitive des tables (opération manuelle et **irréversible**, à faire seulement après une sauvegarde de la base) : exécuter `migrations/uninstall.sql` sur la base de Providence. Le plugin ne lance jamais ce fichier.

## Reprise des formats labelMaker

Les deux plugins cohabitent : la reprise ne modifie ni les formats ni le plugin labelMaker. Sous l'utilisateur du serveur web, depuis la racine de Providence :

1. Essai à blanc : `php app/plugins/labelStudio/bin/convert-labelmaker.php --utilisateur=<administrateur> --simuler`. Le rapport CSV (une ligne par format : converti, partiellement, non converti, avec les pertes, les remarques et les champs qui lisent d'autres tables) est écrit dans le sous-répertoire `labelstudio/` du répertoire temporaire de Providence, ou là où l'indique `--rapport=<fichier.csv>`.
2. Reprise : la même commande sans `--simuler`. Chaque format devient un modèle partagé du groupe de sa région (portée commune sans région) ; il garde son origine (`labelmaker`, nom du fichier).
3. Relance possible à tout moment : aucun doublon ; un modèle est mis à jour si son format ou le convertisseur a changé, et seulement s'il n'a pas été retouché dans labelstudio.
4. Retour arrière : `--retirer` supprime définitivement les modèles repris restés tels quels (`--simuler` pour la liste) ; `--retirer-tout` supprime aussi ceux qui ont été retouchés depuis. Avec `--format=<nom du fichier>`, seul le modèle repris de ce format est supprimé. Une option inconnue, mal écrite, répétée ou sans valeur arrête la commande sans rien faire.

Autres options : `--source=<répertoire des formats>` (défaut : `app/plugins/labelMaker/layouts`), `--format=<nom du fichier>`, `--aide`.

## Exploitation

- Journal : `SELECT * FROM ca_eventlog WHERE source = 'labelstudio'`. Codes `SYS` (impressions, installations, configuration) et `ERR` (erreurs) ; l'événement précis est en tête du message, entre crochets (`[print.server]`, `[engine.unavailable]`…), suivi d'un JSON.
- File des PDF : les gros documents sont produits en arrière-plan, dans la suite de la requête (PHP-FPM), sans cron. Commande de secours : `php app/plugins/labelStudio/bin/process-jobs.php`, sous l'utilisateur du serveur web.
- Limite de fichiers ouverts : wkhtmltopdf « patched qt » plante (SIGSEGV) au lieu de signaler l'erreur quand il épuise ses descripteurs de fichiers, et l'utilisateur du serveur web n'en a souvent que 1024. Le plugin relève cette limite pour le seul processus de rendu, par `prlimit` (paquet util-linux, extension PHP `posix`), jusqu'à 65 536 ou jusqu'à la limite stricte du compte si elle est plus basse. Sans `prlimit`, la limite reste celle du service : la relever alors dans l'unité PHP-FPM ou Apache (`LimitNOFILE=65536`). Un arrêt de wkhtmltopdf par un signal est rapporté par l'erreur `ENGINE_CRASHED`, avec le signal dans le journal.
- Essais d'API par rôle (lot L2, instance de recette seulement) : `sudo -u www-data LS_RECETTE=1 php app/plugins/labelStudio/tests/prepare-l2.php < mot-de-passe`, puis `php app/plugins/labelStudio/tests/api-l2.php <adresse> <fichier du mot de passe>` (variable `LS_ADMIN_PASSWORD_FILE` pour le compte admin).
- Essais : `php app/plugins/labelStudio/tests/run-tests.php` (sans base de données) ; rendu d'un modèle d'essai : `php app/plugins/labelStudio/bin/render-fixture.php <modèle.json> <nombre de fiches> <sortie.pdf>`.
