![labelStudio](logo-labelstudio.png)

# labelStudio

[English](README.md)

Conception et impression PDF d'étiquettes pour CollectiveAccess Providence, depuis les fiches, les ensembles et les résultats de recherche.

## Prérequis

- Providence 2.0 ou plus récent
- PHP 8.1 à 8.4, avec `proc_open` autorisé
- [wkhtmltopdf 0.12.6.1 « with patched qt »](https://github.com/wkhtmltopdf/packaging/releases) (paquet wkhtmltox)

Le paquet `wkhtmltopdf` de Debian et d'Ubuntu n'a pas le Qt patché et ne convient pas.

## Installation

1. Télécharger `labelStudio-v1.0.zip` depuis les [releases](https://github.com/ideesculture/labelStudio/releases).
2. Le décompresser dans `app/plugins/`. Le répertoire doit garder le nom `labelStudio`.
3. En administrateur, ouvrir **Gérer > Installer labelStudio** et cliquer sur **Installer**.
4. Accorder les droits ci-dessous aux rôles.

Les boutons d'impression apparaissent une fois les tables installées et wkhtmltopdf opérationnel.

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
| `wkhtmltopdf_path` | chemin de wkhtmltopdf, s'il n'est pas dans `/usr/local/bin/wkhtmltopdf` |
| `scope_group_…`, `scope_global_…` | noms des espaces de modèles partagés |

Les autres options sont décrites dans le fichier lui-même.

## Dépannage

- **Moteur PDF « Mal configuré »** : l'écran d'installation donne la raison. wkhtmltopdf doit appartenir à root.
- **Raison « writable by the web server user »** : `chown root:root conf conf/labelstudio.conf`, puis **Vérifier de nouveau**.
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
