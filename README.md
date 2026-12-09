<p align="center"><img src="docs/logo/logo.svg" alt="labelStudio" width="96"></p>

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
- **wkhtmltopdf 0.12.6.1 "with patched qt"** on the web server. Use the wkhtmltox package for your system from <https://github.com/wkhtmltopdf/packaging/releases>. The `wkhtmltopdf` package shipped by Debian and Ubuntu lacks the patched Qt and will not work. Without a usable wkhtmltopdf, the plugin installs but stays locked: no print buttons are shown.

Node.js is needed only to build the interface from source. Release archives already contain the built interface.

### Installation

From a release archive (recommended):

1. Download `labelstudio-<version>.tar.gz` (or `.zip`) and its `SHA256SUMS` file from the Releases page, then check it with `sha256sum -c`.
2. Extract it and copy the `labelStudio` directory into Providence's `app/plugins/` directory. The directory name must stay exactly `labelStudio`.
3. Log in to Providence as an administrator and open **Manage > Labels: installation required**. Then click **Install** to create the tables.

From this repository:

```
npm install
outils/paquet.sh            # builds the interface, then writes the archives to paquets/
```

Then install the resulting archive as described above. `outils/INSTALLATION.md` (shipped in the archive) has the full procedure in French.

To remove the plugin, delete `app/plugins/labelStudio`. Providence keeps working, and the `labelstudio_` tables stay in place, so a reinstall finds the templates again.

### Configuration and rights

No configuration file is required. Settings live in the plugin's screen **Manage > Label configuration**: fields offered in the editor for each table and how labelStudio opens (over the page or in a new tab). If wkhtmltopdf is not in a usual location, set its path on the installation screen.

Any logged-in user can print. Everything else is granted through Providence roles (role editor, "Plugin actions"):

| Role action | Grants |
|---|---|
| `can_edit_labelstudio_templates` | the template editor, for personal templates |
| `can_manage_shared_labelstudio_templates` | group and shared templates |
| `can_configure_labelstudio` | installation and upgrades, offered fields, settings |

Providence administrators have all three. The Manage menu shows the plugin and schema versions to users who can configure labelStudio.

### Development

The interface is a Vue 3 application built with Vite. The Providence plugin itself lives in `greffon/labelStudio/`.

```
npm install
npm run dev                 # development server (stand-alone demo with fictitious data)
npm run build               # production build in dist/, as loaded by the plugin
php greffon/labelStudio/tests/run-tests.php   # plugin tests that need no database
```

All demo data in this repository is fictitious.

### Licence

GNU General Public License, version 3: see `LICENSE`. The bundled fonts keep their own licences (SIL Open Font License and others), listed in `greffon/labelStudio/fonts/licences/`.

IdéesCulture, <https://www.ideesculture.com>

---

## Français

### Présentation

labelStudio est un greffon de conception et d'impression d'étiquettes pour CollectiveAccess Providence. Il succède au greffon labelMaker. Il permet :

- de concevoir des modèles d'étiquettes dans un éditeur visuel, avec des champs des fiches, du texte libre, des images, des codes-barres et des QR codes, en étiquette seule ou en planche ;
- d'imprimer les étiquettes en PDF depuis une fiche, un ensemble ou une page de résultats de recherche (tous les résultats, ou seulement les fiches cochées) ;
- de partager des modèles avec un groupe d'utilisateurs ou avec tous ;
- d'utiliser un mode tablette, limité à l'impression.

Les PDF sont produits sur le serveur par wkhtmltopdf : ce qui s'affiche dans l'éditeur est ce qui s'imprime. Le greffon ne modifie aucun fichier du cœur ni du thème de Providence. Il ajoute seulement ses propres tables `labelstudio_`.

### Prérequis

- CollectiveAccess Providence 2.x ;
- PHP 8.1, 8.2, 8.3 ou 8.4, avec la fonction `proc_open` autorisée (absente de `disable_functions`) ;
- **wkhtmltopdf 0.12.6.1 « with patched qt »** sur le serveur web. Installez le paquet wkhtmltox de votre système, publié sur <https://github.com/wkhtmltopdf/packaging/releases>. Le paquet `wkhtmltopdf` de Debian et d'Ubuntu n'a pas le Qt patché et ne convient pas. Sans wkhtmltopdf utilisable, le greffon s'installe mais reste bloqué : aucun bouton d'impression n'apparaît.

Node.js n'est nécessaire que pour construire l'interface à partir des sources. Les archives publiées contiennent déjà l'interface compilée.

### Installation

Depuis une archive publiée (recommandé) :

1. Télécharger `labelstudio-<version>.tar.gz` (ou `.zip`) et son fichier `SHA256SUMS` depuis la page des versions (Releases), puis vérifier l'archive avec `sha256sum -c`.
2. Décompresser l'archive, puis copier le répertoire `labelStudio` dans `app/plugins/` de Providence. Le répertoire doit garder exactement le nom `labelStudio`.
3. Se connecter à Providence en administrateur, puis ouvrir **Gérer > Étiquettes : installation requise**. Ensuite, cliquer sur **Installer** pour créer les tables.

Depuis ce dépôt :

```
npm install
outils/paquet.sh            # construit l'interface, puis écrit les archives dans paquets/
```

Ensuite, installer l'archive obtenue comme ci-dessus. Le fichier `outils/INSTALLATION.md`, livré dans l'archive, détaille la procédure.

Pour retirer le greffon, supprimer `app/plugins/labelStudio`. Providence continue de fonctionner. Les tables `labelstudio_` sont conservées : une réinstallation retrouve les modèles.

### Configuration et droits

Aucun fichier de configuration n'est nécessaire. Les réglages se font dans l'écran du greffon, **Gérer > Configuration des étiquettes** : champs proposés dans l'éditeur pour chaque table, et mode d'ouverture (par-dessus la page ou dans un nouvel onglet). Si wkhtmltopdf n'est pas à un emplacement habituel, son chemin s'indique dans l'écran d'installation.

Tout utilisateur connecté peut imprimer. Le reste s'accorde par les rôles de Providence (éditeur de rôles, rubrique « Plugin actions ») :

| Action de rôle | Effet |
|---|---|
| `can_edit_labelstudio_templates` | éditeur de modèles, pour des modèles personnels |
| `can_manage_shared_labelstudio_templates` | modèles de groupe et modèles partagés |
| `can_configure_labelstudio` | installation et mises à jour, champs proposés, réglages |

Les administrateurs de Providence ont les trois droits. Le menu Gérer affiche les versions du greffon et du schéma aux utilisateurs qui peuvent configurer labelStudio.

### Développement

L'interface est une application Vue 3 construite avec Vite. Le greffon Providence se trouve dans `greffon/labelStudio/`.

```
npm install
npm run dev                 # serveur de développement (démonstration autonome, données fictives)
npm run build               # construction dans dist/, telle que le greffon la charge
php greffon/labelStudio/tests/run-tests.php   # essais du greffon sans base de données
```

Toutes les données de démonstration de ce dépôt sont fictives.

### Licence

Licence publique générale GNU, version 3 : voir `LICENSE`. Les polices livrées gardent leurs propres licences (SIL Open Font License et autres), dans `greffon/labelStudio/fonts/licences/`.

IdéesCulture, <https://www.ideesculture.com>
