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

Chemin de wkhtmltopdf : il se règle uniquement dans les fichiers de configuration du serveur, jamais depuis l'interface. Le plugin prend `wkhtmltopdf_path` de `conf/labelstudio.conf` (copie de `conf/labelstudio.conf.exemple`), sinon `wkhtmltopdf_app` de `external_applications.conf` de Providence s'il diffère de la valeur livrée avec Providence (`[/usr/bin/wkhtmltopdf, /usr/local/bin/wkhtmltopdf]`, ignorée sans message ; une liste modifiée est lue comme Providence la lit, premier chemin existant), sinon l'emplacement par défaut `/usr/local/bin/wkhtmltopdf`, celui où le paquet wkhtmltox 0.12.6.1 l'installe (avec ce paquet, rien à configurer), sinon il cherche `wkhtmltopdf` dans `/usr/bin`, `/usr/local/bin`, `/bin`, `/usr/sbin`, `/usr/local/sbin`, `/opt/wkhtmltox/bin` et `/usr/local/wkhtmltox/bin` (plus dans le `PATH` du serveur web). Un programme n'est lancé que si, liens résolus, il s'appelle `wkhtmltopdf` (ou `wkhtmltopdf-<suffixe>`), se trouve dans l'un de ces répertoires, est exécutable, et si lui et son répertoire appartiennent à root sans être modifiables par l'utilisateur du serveur web ni par tous. Ces règles valent aussi pour l'emplacement par défaut : refusé, il est écrit au journal et la recherche continue dans les répertoires système. Une source configurée (`wkhtmltopdf_path`, liste modifiée de `wkhtmltopdf_app`) qui est refusée ne passe pas à la suivante : le moteur reste « Mal configuré ». Si le paquet wkhtmltox et le paquet `wkhtmltopdf` de Debian ou d'Ubuntu (sans Qt patché, dans `/usr/bin`) sont installés tous les deux, c'est `/usr/local/bin/wkhtmltopdf` qui est retenu, sans rien configurer ; si seul le paquet de Debian ou d'Ubuntu est là, il est détecté puis déclaré « Version non prise en charge ». C'est le chemin résolu qui est exécuté, jamais le lien. `wkhtmltopdf_path` et `sandbox_command` ne sont lus que si `conf/labelstudio.conf` et le répertoire `conf/` ne sont modifiables ni par l'utilisateur du serveur web ni par tous, et n'appartiennent pas à cet utilisateur : qui peut modifier ces clés choisit ce que le serveur exécute (par exemple `chown root:root conf/labelstudio.conf && chmod 644 conf/labelstudio.conf`). Sinon le moteur reste « Mal configuré », avec la raison. La règle vaut aussi pour les fichiers qui remplacent `labelstudio.conf` (configuration locale de Providence, thèmes) et pour `external_applications.conf` de Providence (et ses remplacements) quand c'est lui qui donnerait le chemin : s'il est modifiable par le serveur web, son chemin est ignoré (écrit au journal) et la recherche continue avec l'emplacement par défaut puis les répertoires système.

**Attention à `chown -R www-data`** sur le répertoire de Providence ou du plugin : `conf/labelstudio.conf` appartient alors à l'utilisateur du serveur web, et si ce fichier contient `wkhtmltopdf_path` ou `sandbox_command`, le moteur passe à l'état « Mal configuré » (raison affichée : « owned by the user of the web server » ou « writable by the web server user ») et plus rien ne s'imprime. Correction : `chown root:root conf/labelstudio.conf && chmod 644 conf/labelstudio.conf` (et `chown root:root conf && chmod 755 conf`), puis **Vérifier de nouveau**. Pour `external_applications.conf`, la même correction rétablit la prise en compte de `wkhtmltopdf_app`. Tout chemin refusé est écrit au journal (`[engine.path_refused]`, avec la raison) et l'écran d'installation affiche « Mal configuré » avec la raison. L'écran d'installation affiche le chemin retenu et sa source (« par défaut », « fichier de configuration », « Providence » ou « détecté »), en lecture seule ; après un changement de fichier, cliquer sur **Vérifier de nouveau**.

Le chemin retenu est contrôlé de nouveau à la création de chaque travail PDF et juste avant son rendu (existence, droit d'exécution et règles ci-dessus, sans lancer le programme) : il a pu être désinstallé ou remplacé depuis la dernière vérification. S'il manque ou ne passe plus les règles, rien n'est lancé, l'utilisateur lit « Le programme qui produit les étiquettes en PDF (wkhtmltopdf) est introuvable sur le serveur ou n'est plus utilisable. Prévenez l'administrateur. » (code `ENGINE_MISSING`, HTTP 503, sans chemin), et le journal reçoit `[engine.missing]` avec le chemin, sa source, la raison et l'étape (`create` ou `render`).

Les fichiers de l'interface (JavaScript, CSS, polices) sont servis par une action PHP du plugin (`index.php/labelStudio/LsAssets/…`), donc derrière l'authentification de Providence, SSO compris. Le `.htaccess` du plugin interdit tout accès direct au répertoire, et le plugin écrit le même `.htaccess` (plus un `index.html` vide) dans son répertoire temporaire. Ces fichiers n'agissent que sous Apache avec `AllowOverride` : l'écran d'installation vérifie l'accès direct (voir « Durcissement de l'hébergement »).

Versions : l'écran d'installation (`index.php/labelStudio/LsHost/Index/route/installation`), qui reste accessible après l'installation, affiche la version du plugin et celle des tables. Par exemple : « labelStudio 1.0.0-rc.20, schéma 1/1 ». Le menu Gérer n'affiche aucun numéro de version. Elles figurent aussi dans `LsApi/Status` (`pluginVersion`, `schema`).

## Droits

L'impression est ouverte à tout utilisateur connecté. Les autres fonctions sont refusées par défaut et s'accordent par les rôles (éditeur de rôles, rubrique « Plugin actions ») :


| Action de rôle                                                                         | Effet                                                                                       |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Étiquettes : créer et modifier ses modèles (`can_edit_labelstudio_templates`)        | ouvre l'éditeur ; modèles personnels                                                      |
| Étiquettes : gérer les modèles partagés (`can_manage_shared_labelstudio_templates`) | modèles des groupes et modèles communs                                                    |
| Étiquettes : configurer (`can_configure_labelstudio`)                                  | installation et mise à jour des tables, champs proposés, réglages, vérification du moteur PDF |

L'administrateur de Providence et les rôles « administrateur » ont les trois droits. La barre de menus de Providence peut rester en cache jusqu'à 10 minutes (`do_menu_bar_caching`) : un changement de droits apparaît alors au plus tard à la reconnexion.

**Lecture des fiches liées.** Les champs du catalogue par défaut, dont ceux repris de labelMaker, peuvent afficher des données de fiches liées (lieu, opération, responsable…). Tant que le contrôle d'accès par fiche de Providence est désactivé (`perform_item_level_access_checking = 0` dans `app.conf`), ils les lisent sans filtrage, comme labelMaker. Si ce contrôle est activé, labelStudio refuse ces lectures : le champ disparaît de l'éditeur, une impression le signale et l'imprime vide, et le journal reçoit une entrée `[acl.cross_table_refused]`. Seuls restent permis les champs « fiches liées » du catalogue (libellé et numéro des fiches liées, parent, emplacement), qui filtrent chaque fiche liée selon les droits de l'utilisateur. Essai, depuis une copie du dépôt (`tests/` n'est pas dans l'archive) : `sudo -u www-data php app/plugins/labelStudio/tests/acl-l7.php --utilisateur=<administrateur> --table=ca_objects --id=<fiche>`.

## Mise à jour

Remplacer le répertoire `app/plugins/labelStudio/` par la nouvelle version, puis ouvrir labelstudio en administrateur : si les tables doivent évoluer, l'écran d'installation propose **Mettre à jour**. Aucune mise à jour de tables ne s'exécute toute seule.

**Depuis la 1.0.0-rc.17 ou avant : chemin de wkhtmltopdf.** Un chemin saisi dans l'écran d'installation par une version précédente (réglage `wkhtmltopdfPath` de la table `labelstudio_settings`) n'est plus pris en compte, ni exécuté. L'écran d'installation le signale et donne la ligne à copier : l'inscrire dans `conf/labelstudio.conf` (`wkhtmltopdf_path = <chemin>`), vérifier que le programme respecte les règles ci-dessus (par exemple le déplacer dans `/usr/local/bin`, propriétaire root, mode 755), puis cliquer sur **Vérifier de nouveau**. Tant que ce n'est pas fait, si wkhtmltopdf ne se trouve dans aucun des répertoires explorés, l'impression reste bloquée. L'avertissement disparaît dès que `wkhtmltopdf_path` est défini dans le fichier ; la ligne de la table est alors supprimée au prochain **Vérifier de nouveau**, ou au prochain enregistrement des réglages par un administrateur (suppression écrite au journal). À la main : `DELETE FROM labelstudio_settings WHERE setting_key = 'wkhtmltopdfPath'`.

### Mise à jour depuis rc.17

Ce qui change pour une installation existante avec le durcissement de sécurité (lots A, B et C) :

- **Chemin de wkhtmltopdf** : avec le paquet wkhtmltox 0.12.6.1 installé à son emplacement par défaut (`/usr/local/bin/wkhtmltopdf`), rien à configurer. Sinon, il est lu seulement dans `conf/labelstudio.conf` (`wkhtmltopdf_path`) ou dans `external_applications.conf` quand `wkhtmltopdf_app` n'a plus la valeur livrée avec Providence, puis cherché à l'emplacement par défaut et dans les répertoires système. Le paquet `wkhtmltopdf` de Debian ou d'Ubuntu encore installé dans `/usr/bin` ne gêne plus : l'emplacement par défaut passe avant. Le programme et son répertoire doivent appartenir à root et n'être inscriptibles ni par le serveur web ni par tous ; `conf/labelstudio.conf` et `conf/` aussi (`chown root:root`, `chmod 644`). Voir le paragraphe précédent.
- **Plafonds du moteur** : le rendu tourne sous `prlimit` avec un espace d'adressage de 4 fois `jobMemoryLimit` (4 Go au moins) et un temps processeur de 2 fois `pdfTimeoutSeconds` plus 30 s. Si les gros documents échouent en `ENGINE_CRASHED`, augmenter `jobMemoryLimit` ou poser `engine_limits = 0`.
- **Sous mod_php (sans PHP-FPM)** : une requête ne rend plus que son propre travail ; les travaux restés en file sont repris par le suivi de leur propriétaire. Planifier la tâche périodique de Providence ou `bin/process-jobs.php` (cron) pour qu'aucun travail n'attende.
- **Quotas** : 3 travaux PDF actifs et 20 créations par minute par utilisateur, 120 lectures de fiches par minute et par action ; au-delà, `429`. Réglables dans `conf/labelstudio.conf`.
- **Scripts maison qui appellent l'API** : chaque POST doit porter `Content-Type: application/json` (sinon `415`) et le jeton CSRF renouvelé de la réponse précédente.
- **Réglages hors bornes ramenés au défaut, sans message** : `jobMemoryLimit` hors de 128M à 2G devient `1024M` ; un `dateFormat` qui n'est pas fait de `dd`, `MM`, `yyyy`, `yy` et des séparateurs `/ . -` ou espace devient `dd/MM/yyyy`. Vérifier l'écran de configuration après la mise à jour.
- **`Status` et données de démarrage** : sans le droit de configuration, plus de versions (plugin, Providence, PHP, wkhtmltopdf), de migrations ni d'avertissements ; l'état seul.
- **Mandataire HTTPS** : une origine `https://` du même hôte est acceptée derrière un mandataire non déclaré (le journal reçoit une fois `[proxy.undeclared]`) ; déclarer le mandataire dans `trusted_proxies` pour que `X-Forwarded-Proto` soit pris en compte partout (voir « Mandataire inverse et HTTPS »).
- **Champs de fiches liées sous contrôle d'accès par fiche** : si `perform_item_level_access_checking` est actif, les champs configurés qui lisent une autre table ou d'autres fiches de la même table (`related`, `parent`, `children`, `hierarchy`…) sont refusés : retirés de la palette, imprimés vides, et un modèle qui les utilise ne peut plus être enregistré. Seuls restent les champs « fiches liées » filtrés du catalogue par défaut. L'écran d'installation liste les champs concernés, avec la raison.
- **Gabarits d'affichage avec entités HTML** (`&#94;`, `&lt;`, `&eacute;`…) : refusés, car Providence les décode et réévalue le résultat. Écrire les caractères eux-mêmes.
- **Vignettes de modèles non conformes** (base64 invalide, signature PNG ou JPEG absente) : masquées à l'affichage, refusées à l'enregistrement.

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
- Limites du processus de rendu : wkhtmltopdf « patched qt » plante (SIGSEGV) au lieu de signaler l'erreur quand il épuise ses descripteurs de fichiers, et l'utilisateur du serveur web n'en a souvent que 1024. Le plugin relève cette limite pour le seul processus de rendu, par `prlimit` (paquet util-linux, extension PHP `posix`), jusqu'à 65 536 ou jusqu'à la limite stricte du compte si elle est plus basse. Il plafonne aussi l'espace d'adressage (`--as` : 4 fois `jobMemoryLimit`, au moins 4 Go, car le JIT de QtWebKit réserve à lui seul 1 à 2 Go d'espace d'adressage) et le temps processeur (`--cpu` : 2 fois `pdfTimeoutSeconds` plus 30 s), toujours sous la limite stricte du compte. `engine_limits = 0` dans `conf/labelstudio.conf` retire ces deux plafonds. Après une mise à jour, imprimer une fois le plus gros document autorisé (`maxLabelsServer`, `maxPagesServer`, avec images) : s'il échoue avec `ENGINE_CRASHED` (SIGSEGV ou SIGABRT), augmenter `jobMemoryLimit` ou poser `engine_limits = 0`. La lecture de la version de wkhtmltopdf se fait sous les mêmes limites et dans le même bac à sable que le rendu. Sans `prlimit`, les limites restent celles du service : relever alors `LimitNOFILE=65536` dans l'unité PHP-FPM ou Apache. Un arrêt de wkhtmltopdf par un signal est rapporté par l'erreur `ENGINE_CRASHED`, avec le signal dans le journal (SIGXCPU : temps processeur dépassé).
- Quotas par utilisateur : au plus 3 documents PDF en file ou en préparation et 20 créations par minute ; au plus 120 lectures de fiches par minute pour chacune des actions `Records`, `Selection` et `FieldPreview` ; 60 entrées du journal du navigateur par minute. Au-delà, l'API répond `429 RATE_LIMITED` avec `Retry-After` ; l'interface affiche le délai d'attente. Réglages dans `conf/labelstudio.conf` (`max_active_jobs_per_user`, `max_jobs_per_minute`, `max_reads_per_minute`). Une requête qui produit un petit PDF dans la foulée (mode synchrone) ne traite que son propre travail ; ceux des autres restent à la suite de requête (PHP-FPM) ou à la tâche périodique.
- Essais : le répertoire `tests/` et `bin/render-fixture.php` ne sont pas dans l'archive d'installation ; ils sont dans la copie du dépôt (`providencePlugin/labelStudio`), à installer seulement sur une instance de recette. Tous ces scripts refusent de s'exécuter hors de la ligne de commande.
- Essais d'API par rôle (lot L2, instance de recette seulement) : `sudo -u www-data LS_RECETTE=1 php app/plugins/labelStudio/tests/prepare-l2.php < mot-de-passe`, puis `php app/plugins/labelStudio/tests/api-l2.php <adresse> <fichier du mot de passe>` (variable `LS_ADMIN_PASSWORD_FILE` pour le compte admin).
- Essais : `php app/plugins/labelStudio/tests/run-tests.php` et `php app/plugins/labelStudio/tests/controllers-unit.php` (sans base de données) ; rendu d'un modèle d'essai : `php app/plugins/labelStudio/bin/render-fixture.php <modèle.json> <nombre de fiches> <sortie.pdf>`.

## Durcissement de l'hébergement

Le plugin ne suppose rien de l'hébergement et n'active par défaut aucune isolation qui pourrait empêcher une installation existante de fonctionner. Ce qui suit se règle sur le serveur.

En production, installer depuis l'archive (`outils/paquet.sh`) : elle ne contient ni `tests/` (pages et données d'essai, scripts de recette), ni les outils de développement, ni les fichiers `.map`, sauvegardes et restes d'éditeur. Une copie du dépôt installée telle quelle contient `tests/` : à réserver aux instances de recette.

### Accès direct aux fichiers

Rien du répertoire du plugin ni de son répertoire temporaire (`app/tmp/labelstudio/` : PDF et documents des travaux) ne doit être servi directement : tout passe par `index.php`. Les fichiers `.htaccess` le garantissent sous Apache seulement si `AllowOverride` les laisse s'appliquer (`AllowOverride All` sur le répertoire de Providence, ou au moins `AllowOverride AuthConfig Limit`). Avec `AllowOverride None`, recopier les mêmes règles dans la configuration d'Apache :

```apache
<Directory /var/www/providence/app/plugins/labelStudio>
	Require all denied
</Directory>
<Directory /var/www/providence/app/tmp>
	Require all denied
</Directory>
```

Sous nginx, les `.htaccess` sont ignorés. Ajouter dans le bloc `server` de Providence, avant les autres `location` (préfixer par la racine des adresses si Providence n'est pas à la racine du site, par exemple `/ca/app/`) :

```nginx
location ^~ /app/ {
	deny all;
}
```

Si une autre extension de Providence sert des fichiers de `app/`, se limiter à `location ^~ /app/plugins/labelStudio/ { deny all; }` et `location ^~ /app/tmp/ { deny all; }`.

Vérification automatique : à l'ouverture de l'écran d'installation (au plus une fois par heure) et à chaque **Vérifier de nouveau**, le plugin demande au serveur web lui-même, sans session, `fonts/fonts.json` du plugin et un fichier témoin écrit puis effacé dans le répertoire temporaire. La requête part vers l'adresse sur laquelle le serveur a reçu la requête en cours (`SERVER_ADDR`), sur le port standard du protocole (80 ou 443), jamais vers une adresse ou un port fournis par la requête (sous Apache, `SERVER_PORT` peut venir de l'en-tête `Host`) ; les redirections ne sont pas suivies et le délai est de 3 secondes. Un témoin positif est demandé d'abord : `index.php` de Providence doit répondre (2xx ou 3xx), sans quoi un refus ne prouve rien. Résultat : « Protégé » (401, 403, 404 ou 410, témoin positif joint), « Exposé » (réponse 2xx : la correction à apporter est affichée, et le journal reçoit `[exposure.exposed]`) ou « Non vérifié » (témoin positif sans réponse, pas de réponse, redirection, erreur du serveur, port non standard, `allow_url_fopen` désactivé, adresse du serveur inconnue). Le contrôle interroge le serveur web directement : il ne voit pas un mandataire ou un répartiteur placé devant lui. L'écran donne les commandes `curl` à lancer depuis l'extérieur ; les lancer dans tous les cas où un mandataire existe.

Vérification à la main (remplacer l'adresse ; 403 ou 404 attendu pour chaque ligne) :

```sh
for f in app/plugins/labelStudio/fonts/fonts.json app/plugins/labelStudio/LISEZMOI.md app/plugins/labelStudio/conf/labelstudio.conf.exemple app/plugins/labelStudio/lib/Plugin.php app/tmp/labelstudio/index.html app/tmp/labelstudio/.htaccess; do
	printf '%s %s\n' "$(curl -sk -o /dev/null -w '%{http_code}' --max-redirs 0 "https://ca.example/$f")" "$f"
done
```

### Mandataire inverse et HTTPS

Quand le HTTPS se termine sur un mandataire inverse (nginx, HAProxy, répartiteur) qui parle en HTTP au serveur web de Providence, déclarer ce mandataire dans `conf/labelstudio.conf` : `trusted_proxies = [127.0.0.1]` (liste d'adresses IP ou plages CIDR, telles que le serveur web les voit dans `REMOTE_ADDR`). L'en-tête `X-Forwarded-Proto` n'est lu que s'il vient de l'une de ces adresses. Sans cette déclaration, l'interface continue de fonctionner : pour le seul contrôle d'origine des requêtes POST, l'origine `https://<hôte de la requête>` est acceptée en plus de l'origine calculée (un navigateur n'envoie cette origine que depuis le site lui-même), et le journal reçoit une fois `[proxy.undeclared]` pour signaler le mandataire à déclarer. Toute autre origine reste refusée (`CSRF_INVALID`). Autre solution : faire poser `HTTPS=on` par le serveur web (`fastcgi_param HTTPS on;` sous nginx, `SetEnvIf X-Forwarded-Proto https HTTPS=on` sous Apache derrière un mandataire de confiance).

Les requêtes POST de l'API doivent être envoyées en `Content-Type: application/json` (réponse `415` sinon) : l'interface et l'écran d'installation le font (le lanceur poste un formulaire vers `LsHost/Open`, qui n'est pas concerné) ; un script maison qui appelle l'API doit le faire aussi. Les en-têtes attendus, les écarts assumés et la liste des contrôles de recette sont dans `SECURITY.md`.

### Isolation du moteur PDF

wkhtmltopdf n'est plus maintenu et repose sur un QtWebKit ancien, qui exécute le JavaScript du document. Le plugin le lance déjà sans shell, avec un environnement réduit, l'accès aux fichiers locaux limité aux polices et au répertoire du travail, un mandataire réseau fermé, un délai, et les limites de `prlimit` (voir « Exploitation »). Pour aller plus loin, `sandbox_command` dans `conf/labelstudio.conf` place un programme d'isolation devant wkhtmltopdf. C'est une liste (programme, puis arguments), jamais lue par un shell ; le programme doit être `bwrap` ou `unshare`, avec les mêmes règles que wkhtmltopdf (répertoire système, propriétaire root). Si la valeur est refusée, le moteur passe à l'état « Mal configuré » : wkhtmltopdf n'est jamais lancé sans l'isolation demandée. **Vérifier de nouveau** fait l'essai de rendu dans l'isolation, puis lit `/proc/net/dev` depuis l'isolation et affiche si le réseau est réellement coupé (seule l'interface `lo` visible). Un bac à sable qui laisse le réseau ouvert met le moteur à l'état « Mal configuré » : rien n'est imprimé ; le journal reçoit `[engine.sandbox_network]`. Les arguments de `sandbox_command` sont libres (bwrap peut lancer n'importe quel programme) : d'où la règle sur les droits de `conf/labelstudio.conf` ci-dessus.

Bubblewrap (paquet `bubblewrap`), système de fichiers en lecture seule sauf le répertoire temporaire du plugin, sans réseau :

```
sandbox_command = [/usr/bin/bwrap, --unshare-all, --die-with-parent, --new-session, --ro-bind, /, /, --dev, /dev, --proc, /proc, --tmpfs, /tmp, --bind, /var/www/providence/app/tmp/labelstudio, /var/www/providence/app/tmp/labelstudio]
```

`unshare` (util-linux), réseau seulement :

```
sandbox_command = [/usr/bin/unshare, --net, --map-root-user]
```

Ces deux formes demandent des espaces de noms utilisateur non privilégiés. Ils sont refusés dans certains conteneurs, et Ubuntu 24.04 les restreint par AppArmor (`kernel.apparmor_restrict_unprivileged_userns`) : l'essai de rendu échoue alors, avec la raison, et rien n'est imprimé tant que `sandbox_command` reste en place. Une unité qui pose `NoNewPrivileges=yes` empêche aussi un `bwrap` installé en setuid.

Unité systemd : `PrivateNetwork=yes` coupe le réseau de tout le service. Sur PHP-FPM, cela ne convient que si la base de données est jointe par un socket Unix ; sinon, réserver ce réglage à un service qui ne fait que traiter la file (`php app/plugins/labelStudio/bin/process-jobs.php`, lancé par un minuteur), en abaissant `syncMaxPages` pour que peu de rendus aient lieu dans les requêtes. Durcissement possible du service PHP-FPM lui-même : `NoNewPrivileges=yes`, `PrivateTmp=yes`, `ProtectSystem=strict` avec `ReadWritePaths=` limité à `app/tmp`, `media` et aux journaux, `ProtectHome=yes`.

Profil AppArmor minimal (point de départ, à ajuster en mode `complain` avec `aa-logprof`), dans `/etc/apparmor.d/labelstudio-wkhtmltopdf`, chargé par `apparmor_parser -r` :

```
abi <abi/3.0>,
include <tunables/global>

profile labelstudio-wkhtmltopdf /usr/local/bin/wkhtmltopdf {
  include <abstractions/base>
  include <abstractions/fonts>
  deny network inet,
  deny network inet6,
  /usr/local/bin/wkhtmltopdf mr,
  /var/www/providence/app/plugins/labelStudio/fonts/ttf/** r,
  /var/www/providence/app/tmp/labelstudio/jobs/** rwk,
  deny /var/www/providence/setup.php r,
}
```

Relèvent de l'hébergeur, hors de portée du plugin : compte système distinct pour PHP, mise à jour du système et de PHP, HSTS et drapeaux des cookies de session, bannière du serveur, pare-feu sortant du serveur web, sauvegardes, et le remplacement à terme de wkhtmltopdf par un moteur maintenu.
