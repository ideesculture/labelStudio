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
- **Chromium échoue à l'essai dans un conteneur** : autoriser les espaces de noms utilisateur ou, à défaut, poser `chromium_sandbox = 0`.
- **Journal** : `SELECT * FROM ca_eventlog WHERE source = 'labelstudio'`.
- **PDF bloqués en file** : lancer `bin/process-jobs.php` sous l'utilisateur du serveur web, par cron au besoin.

## Mise à jour

Remplacer le répertoire `labelStudio` en gardant `conf/labelstudio.conf`. Ouvrir ensuite **Gérer > Installer labelStudio**.

## Retrait

Supprimer `app/plugins/labelStudio`. Les modèles restent en base.

Pour les supprimer aussi, sauvegarder la base, puis exécuter d'abord `migrations/uninstall.sql`. C'est irréversible.

## Sécurité

Règles du serveur (Apache, nginx, mandataire, bac à sable) et signalement d'une faille : [SECURITE.md](SECURITE.md).

## Licence

GNU GPL version 3, voir `LICENSE`. Copyright (C) 2026 [IdéesCulture](https://www.ideesculture.com).
