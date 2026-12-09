<p align="center"><img src="docs/logo/labelStudio_256x256.png" alt="labelStudio" width="96"></p>

<h1 align="center">labelStudio</h1>

<p align="center"><a href="#english">English</a> · <a href="#français">Français</a></p>

---

## English

### What labelStudio is

labelStudio is a label designer and printing plugin for CollectiveAccess Providence. It is the successor of the labelMaker plugin. With it you can:

- design label templates in a visual editor, with record fields, free text, images, barcodes and QR codes, on single labels or on sheets of labels;
- print labels as PDF from a record, a set or a page of search results (all results, or only the ticked ones);
- share templates with a user group or with everyone;
- use a tablet mode that only prints.

The PDFs are produced on the server by wkhtmltopdf, so what you see in the editor is what gets printed. The plugin does not change any core or theme file of Providence. It only adds its own `labelstudio_` tables.

### Requirements

- CollectiveAccess Providence 2.x;
- PHP 8.1, 8.2, 8.3 or 8.4, with `proc_open` allowed (not listed in `disable_functions`);
- **wkhtmltopdf 0.12.6.1 "with patched qt"** on the web server. Use the wkhtmltox package for your system from [https://github.com/wkhtmltopdf/packaging/releases](https://github.com/wkhtmltopdf/packaging/releases). The `wkhtmltopdf` package shipped by Debian and Ubuntu lacks the patched Qt and will not work. Without a usable wkhtmltopdf, the plugin installs but stays locked: no print buttons are shown.

Building the installation archive needs Node.js, PHP, rsync and zip on the build machine. The archive then contains the built interface, so the Providence server itself needs no Node.js.

### Installation

No built archive is published on GitHub. Build it from a clone of this repository (or from a tagged source snapshot, such as `v1.0.0-rc.4`):

```
npm install
outils/paquet.sh            # builds the interface, then writes the archives to paquets/
```

`outils/paquet.sh` writes `labelstudio-<version>.tar.gz`, a `.zip` with the same content, and a `SHA256SUMS` file. Then:

1. Copy the archive to the Providence server and check it with `sha256sum -c labelstudio-<version>.SHA256SUMS`.
2. Extract it and copy the `labelStudio` directory into Providence's `app/plugins/` directory. The directory name must stay exactly `labelStudio`.
3. Log in to Providence as an administrator and open **Manage > Install labelStudio**. Then click **Install** to create the tables.

Until the tables are installed, and whenever the PDF engine is unusable, no print button or results block is shown to anyone. Only users who can configure labelStudio see the **Install labelStudio** entry. `outils/INSTALLATION.md` (shipped in the archive) has the full procedure in French.

To remove the plugin, delete `app/plugins/labelStudio`. Providence keeps working, and the `labelstudio_` tables stay in place, so a reinstall finds the templates again.

### Configuration and rights

No configuration file is required. Settings live in the plugin's screen **Manage > Label configuration**: fields offered in the editor for each table and how labelStudio opens (over the page or in a new tab). If wkhtmltopdf is not in a usual location, set its path on the installation screen.

Any logged-in user can print. Everything else is granted through Providence roles (role editor, "Plugin actions"):

| Role action                                 | Grants                                              |
| ------------------------------------------- | --------------------------------------------------- |
| `can_edit_labelstudio_templates`          | the template editor, for personal templates         |
| `can_manage_shared_labelstudio_templates` | group and shared templates                          |
| `can_configure_labelstudio`               | installation and upgrades, offered fields, settings |

Providence administrators have all three. The Manage menu shows the plugin and schema versions to users who can configure labelStudio.

### Development

The interface is a Vue 3 application built with Vite. The Providence plugin itself lives in `providencePlugin/labelStudio/`.

```
npm install
npm run dev                 # development server (stand-alone demo with fictitious data)
npm run build               # production build in dist/, as loaded by the plugin
php providencePlugin/labelStudio/tests/run-tests.php   # plugin tests that need no database
```

All demo data in this repository is fictitious.

### Licence

GNU General Public License, version 3: see `LICENSE`. The bundled fonts keep their own licences (SIL Open Font License and others), listed in `providencePlugin/labelStudio/fonts/licences/`.

IdéesCulture, [https://www.ideesculture.com](https://www.ideesculture.com)

---

## Français

### Présentation

labelStudio est un plugin de conception et d'impression d'étiquettes pour CollectiveAccess Providence. Il succède au plugin labelMaker. Il permet :

- de concevoir des modèles d'étiquettes dans un éditeur visuel, avec des champs des fiches, du texte libre, des images, des codes-barres et des QR codes, en étiquette seule ou en planche ;
- d'imprimer les étiquettes en PDF depuis une fiche, un ensemble ou une page de résultats de recherche (tous les résultats, ou seulement les fiches cochées) ;
- de partager des modèles avec un groupe d'utilisateurs ou avec tous ;
- d'utiliser un mode tablette, limité à l'impression.

Les PDF sont produits sur le serveur par wkhtmltopdf : ce qui s'affiche dans l'éditeur est ce qui s'imprime. Le plugin ne modifie aucun fichier du cœur ni du thème de Providence. Il ajoute seulement ses propres tables `labelstudio_`.

### Prérequis

- CollectiveAccess Providence 2.x ;
- PHP 8.1, 8.2, 8.3 ou 8.4, avec la fonction `proc_open` autorisée (absente de `disable_functions`) ;
- **wkhtmltopdf 0.12.6.1 « with patched qt »** sur le serveur web. Installez le paquet wkhtmltox de votre système, publié sur [https://github.com/wkhtmltopdf/packaging/releases](https://github.com/wkhtmltopdf/packaging/releases). Le paquet `wkhtmltopdf` de Debian et d'Ubuntu n'a pas le Qt patché et ne convient pas. Sans wkhtmltopdf utilisable, le plugin s'installe mais reste bloqué : aucun bouton d'impression n'apparaît.

La construction de l'archive d'installation demande Node.js, PHP, rsync et zip sur la machine de construction. L'archive contient ensuite l'interface compilée : le serveur de Providence n'a pas besoin de Node.js.

### Installation

Aucune archive compilée n'est publiée sur GitHub. L'archive se construit à partir d'un clone de ce dépôt, ou d'un instantané des sources d'une étiquette (par exemple `v1.0.0-rc.4`) :

```
npm install
outils/paquet.sh            # construit l'interface, puis écrit les archives dans paquets/
```

`outils/paquet.sh` écrit `labelstudio-<version>.tar.gz`, un `.zip` de même contenu et un fichier `SHA256SUMS`. Ensuite :

1. Copier l'archive sur le serveur de Providence, puis la vérifier avec `sha256sum -c labelstudio-<version>.SHA256SUMS`.
2. Décompresser l'archive, puis copier le répertoire `labelStudio` dans `app/plugins/` de Providence. Le répertoire doit garder exactement le nom `labelStudio`.
3. Se connecter à Providence en administrateur, puis ouvrir **Gérer > Installer labelStudio**. Ensuite, cliquer sur **Installer** pour créer les tables.

Tant que les tables ne sont pas installées, et tant que le moteur PDF n'est pas utilisable, aucun bouton d'impression ni bloc de résultats n'apparaît, pour personne. Seuls les utilisateurs qui peuvent configurer labelStudio voient l'entrée **Installer labelStudio**. Le fichier `outils/INSTALLATION.md`, livré dans l'archive, détaille la procédure.

Pour retirer le plugin, supprimer `app/plugins/labelStudio`. Providence continue de fonctionner. Les tables `labelstudio_` sont conservées : une réinstallation retrouve les modèles.

### Configuration et droits

Aucun fichier de configuration n'est nécessaire. Les réglages se font dans l'écran du plugin, **Gérer > Configuration des étiquettes** : champs proposés dans l'éditeur pour chaque table, et mode d'ouverture (par-dessus la page ou dans un nouvel onglet). Si wkhtmltopdf n'est pas à un emplacement habituel, son chemin s'indique dans l'écran d'installation.

Tout utilisateur connecté peut imprimer. Le reste s'accorde par les rôles de Providence (éditeur de rôles, rubrique « Plugin actions ») :

| Action de rôle                             | Effet                                                      |
| ------------------------------------------- | ---------------------------------------------------------- |
| `can_edit_labelstudio_templates`          | éditeur de modèles, pour des modèles personnels         |
| `can_manage_shared_labelstudio_templates` | modèles de groupe et modèles partagés                   |
| `can_configure_labelstudio`               | installation et mises à jour, champs proposés, réglages |

Les administrateurs de Providence ont les trois droits. Le menu Gérer affiche les versions du plugin et du schéma aux utilisateurs qui peuvent configurer labelStudio.

### Développement

L'interface est une application Vue 3 construite avec Vite. Le plugin Providence se trouve dans `providencePlugin/labelStudio/`.

```
npm install
npm run dev                 # serveur de développement (démonstration autonome, données fictives)
npm run build               # construction dans dist/, telle que le plugin la charge
php providencePlugin/labelStudio/tests/run-tests.php   # essais du plugin sans base de données
```

Toutes les données de démonstration de ce dépôt sont fictives.

### Licence

Licence publique générale GNU, version 3 : voir `LICENSE`. Les polices livrées gardent leurs propres licences (SIL Open Font License et autres), dans `providencePlugin/labelStudio/fonts/licences/`.

IdéesCulture, [https://www.ideesculture.com](https://www.ideesculture.com)
