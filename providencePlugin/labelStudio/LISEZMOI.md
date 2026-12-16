![labelStudio](logo-labelstudio.png)

# labelStudio

[English](README.md)

Conception et impression PDF d'étiquettes pour CollectiveAccess Providence, depuis les fiches, les ensembles et les résultats de recherche.

## Prérequis

- Providence 2.0 ou plus récent
- PHP 8.1 à 8.4, avec `proc_open` autorisé
- Un moteur PDF, au choix :
  - [wkhtmltopdf 0.12.6.1 « with patched qt »](https://github.com/wkhtmltopdf/packaging/releases) (paquet wkhtmltox), par défaut
  - Chromium ou Google Chrome, 132 ou plus récent, avec `pdf_engine = chromium`

Le paquet `wkhtmltopdf` de Debian et d'Ubuntu n'a pas le Qt patché et ne convient pas. Le Chromium d'Ubuntu (snap) non plus : prendre le `.deb` de Google Chrome.

## Installation

1. Télécharger `labelStudio-v1.0.zip` depuis les [releases](https://github.com/ideesculture/labelStudio/releases).
2. Le décompresser dans `app/plugins/`. Le répertoire doit garder le nom `labelStudio`.
3. En administrateur, ouvrir **Gérer > Installer labelStudio** et cliquer sur **Installer**.
4. Accorder les droits ci-dessous aux rôles.

Les boutons d'impression apparaissent une fois les tables installées et le moteur PDF opérationnel.

## Droits

Tout utilisateur connecté peut imprimer. Le reste s'accorde dans l'éditeur de rôles, rubrique « Plugin actions ».

| Action | Effet |
| --- | --- |
| `can_edit_labelstudio_templates` | modifier ses modèles personnels |
| `can_manage_shared_labelstudio_templates` | gérer les modèles partagés |
| `can_configure_labelstudio` | installation, champs proposés, réglages |

## Configuration

Rien n'est obligatoire. Pour les options ci-dessous, copier `conf/labelstudio.conf.exemple` en `conf/labelstudio.conf`.

| Option | Usage |
| --- | --- |
| `enabled = 0` | désactive le plugin |
| `pdf_engine` | `wkhtmltopdf` (par défaut) ou `chromium` |
| `wkhtmltopdf_path`, `chromium_path` | chemin du programme, s'il n'est pas trouvé |
| `scope_group_…`, `scope_global_…` | noms des espaces de modèles partagés |

Les autres options sont décrites dans le fichier lui-même.

Les deux moteurs peuvent placer le texte un peu différemment. Imprimer une planche d'essai après un changement.

## Dépannage

- **Moteur PDF « Mal configuré »** : l'écran d'installation donne la raison. Le programme doit appartenir à root.
- **Raison « writable by the web server user »** : `chown root:root conf conf/labelstudio.conf`, puis **Vérifier de nouveau**.
- **« Le bac à sable de Chromium est indisponible » (`ENGINE_SANDBOX`)** : voir ci-dessous.
- **Journal** : `SELECT * FROM ca_eventlog WHERE source = 'labelstudio'`.
- **PDF bloqués en file** : lancer `bin/process-jobs.php` sous l'utilisateur du serveur web, par cron au besoin.

### Bac à sable de Chromium indisponible

Le journal contient « No usable sandbox! » ou « Zygote process exited prematurely ». Le bac à sable de Chromium a besoin d'espaces de noms, que le serveur interdit. Causes connues : `RestrictNamespaces=true` dans le service php-fpm du dépôt Sury (packages.sury.org), un conteneur, ou AppArmor sous Ubuntu 24.04.

Pour php-fpm, créer `/etc/systemd/system/php8.2-fpm.service.d/chromium-labelstudio.conf`, en adaptant la version de PHP :

```
[Service]
RestrictNamespaces=user pid net
```

Puis `systemctl daemon-reload && systemctl restart php8.2-fpm`, et **Vérifier de nouveau**.

À défaut, `chromium_sandbox = 0` retire cette protection. Installer le paquet `chromium-sandbox` ne suffit pas : il a besoin des mêmes espaces de noms.

Un essai en ligne de commande peut réussir alors que php-fpm échoue. Pour reproduire ses restrictions, depuis le répertoire du plugin dans un clone du dépôt (ces fichiers ne sont pas dans le zip) :

```
sudo systemd-run --wait --pipe -q -p User=www-data -p RestrictNamespaces=yes -p ProtectSystem=full \
  -p "RestrictAddressFamilies=AF_INET AF_INET6 AF_NETLINK AF_UNIX" -p WorkingDirectory=$PWD \
  php8.2 bin/render-fixture.php tests/fixtures/modele-essai.json tests/fixtures/records.json /tmp/essai.pdf /usr/bin/chromium
```

## Mise à jour

Remplacer le répertoire `labelStudio` en gardant `conf/labelstudio.conf`. Ouvrir ensuite **Gérer > Installer labelStudio**.

## Retrait

Supprimer `app/plugins/labelStudio`. Les modèles restent en base.

Pour les supprimer aussi, sauvegarder la base, puis exécuter d'abord `migrations/uninstall.sql`. C'est irréversible.

## Sécurité

Règles du serveur (Apache, nginx, mandataire, bac à sable) et signalement d'une faille : [SECURITE.md](SECURITE.md).

## Licence

GNU GPL version 3, voir `LICENSE`. Copyright (C) 2026 [IdéesCulture](https://www.ideesculture.com).
