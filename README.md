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
- **wkhtmltopdf 0.12.6.1 "with patched qt"** on the web server. Use the wkhtmltox package for your system from [https://github.com/wkhtmltopdf/packaging/releases](https://github.com/wkhtmltopdf/packaging/releases). It installs `/usr/local/bin/wkhtmltopdf`, the default path of the plugin: nothing to configure (it is taken before the value shipped in external_applications.conf of Providence, and before a `/usr/bin/wkhtmltopdf` of another package). The `wkhtmltopdf` package shipped by Debian and Ubuntu lacks the patched Qt and will not work. Without a usable wkhtmltopdf, the plugin installs but stays locked: no print buttons are shown.

The built interface is committed in this repository (`providencePlugin/labelStudio/ui/dist`), so the Providence server needs no Node.js and nothing has to be built to install the plugin.

### Installation

The plugin installs from a plain copy of this repository, with no build step:

1. Clone this repository, or download a source snapshot of a tag (such as `v1.0.0-rc.19`).
2. Copy the `providencePlugin/labelStudio` directory into Providence's `app/plugins/` directory. The directory name must stay exactly `labelStudio`.
3. Log in to Providence as an administrator and open **Manage > Install labelStudio**. Then click **Install** to create the tables.

Until the tables are installed, and whenever the PDF engine is unusable, no print button or results block is shown to anyone. Only users who can configure labelStudio see the **Install labelStudio** entry. `outils/INSTALLATION.md` has the full procedure in French.

Optionally, `outils/paquet.sh` rebuilds the interface and writes an installation archive (`labelstudio-<version>.tar.gz`, a `.zip` and a `SHA256SUMS` file) to `paquets/`. It needs Node.js, PHP, rsync and zip on the build machine.

To remove the plugin, delete `app/plugins/labelStudio`. Providence keeps working, and the `labelstudio_` tables stay in place, so a reinstall finds the templates again.

### Configuration and rights

No configuration file is required. The optional `conf/labelstudio.conf` file can rename the two shared-template spaces (by default "Mon groupe" and "Toute la base"). Settings live in the plugin's screen **Manage > Label configuration**: fields offered in the editor for each table and how labelStudio opens (over the page or in a new tab). If wkhtmltopdf is not in a usual location (`/usr/bin`, `/usr/local/bin`…), set its path in `conf/labelstudio.conf` (`wkhtmltopdf_path`): for security, it can no longer be set from the interface.

Any logged-in user can print. Everything else is granted through Providence roles (role editor, "Plugin actions"):

| Role action                                 | Grants                                              |
| ------------------------------------------- | --------------------------------------------------- |
| `can_edit_labelstudio_templates`          | the template editor, for personal templates         |
| `can_manage_shared_labelstudio_templates` | group and shared templates                          |
| `can_configure_labelstudio`               | installation and upgrades, offered fields, settings |

Providence administrators have all three. The plugin and schema versions are shown on the installation screen (`index.php/labelStudio/LsHost/Index/route/installation`), not in the menu.

### Development

The interface is a Vue 3 application built with Vite. The Providence plugin itself lives in `providencePlugin/labelStudio/`.

```
npm install
npm run dev                 # development server (stand-alone demo with fictitious data)
npm run build               # production build in providencePlugin/labelStudio/ui/dist, as loaded by the plugin
php providencePlugin/labelStudio/tests/run-tests.php   # plugin tests that need no database
```

The built interface in `providencePlugin/labelStudio/ui/dist` is tracked by git: after changing anything under `src/`, run `npm run build` and commit the result with the sources.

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
- **wkhtmltopdf 0.12.6.1 « with patched qt »** sur le serveur web. Installez le paquet wkhtmltox de votre système, publié sur [https://github.com/wkhtmltopdf/packaging/releases](https://github.com/wkhtmltopdf/packaging/releases). Il installe `/usr/local/bin/wkhtmltopdf`, l'emplacement par défaut du plugin : rien à configurer (il passe avant la valeur livrée dans external_applications.conf de Providence et avant un `/usr/bin/wkhtmltopdf` d'un autre paquet). Le paquet `wkhtmltopdf` de Debian et d'Ubuntu n'a pas le Qt patché et ne convient pas. Sans wkhtmltopdf utilisable, le plugin s'installe mais reste bloqué : aucun bouton d'impression n'apparaît.

L'interface compilée est versionnée dans ce dépôt (`providencePlugin/labelStudio/ui/dist`) : le serveur de Providence n'a pas besoin de Node.js, et l'installation ne demande aucune construction.

### Installation

Le plugin s'installe à partir d'une simple copie de ce dépôt, sans étape de construction :

1. Cloner ce dépôt, ou télécharger un instantané des sources d'une étiquette (par exemple `v1.0.0-rc.19`).
2. Copier le répertoire `providencePlugin/labelStudio` dans `app/plugins/` de Providence. Le répertoire doit garder exactement le nom `labelStudio`.
3. Se connecter à Providence en administrateur, puis ouvrir **Gérer > Installer labelStudio**. Ensuite, cliquer sur **Installer** pour créer les tables.

Tant que les tables ne sont pas installées, et tant que le moteur PDF n'est pas utilisable, aucun bouton d'impression ni bloc de résultats n'apparaît, pour personne. Seuls les utilisateurs qui peuvent configurer labelStudio voient l'entrée **Installer labelStudio**. Le fichier `outils/INSTALLATION.md` détaille la procédure.

Au besoin, `outils/paquet.sh` reconstruit l'interface et écrit une archive d'installation (`labelstudio-<version>.tar.gz`, un `.zip` et un fichier `SHA256SUMS`) dans `paquets/`. Il demande Node.js, PHP, rsync et zip sur la machine de construction.

Pour retirer le plugin, supprimer `app/plugins/labelStudio`. Providence continue de fonctionner. Les tables `labelstudio_` sont conservées : une réinstallation retrouve les modèles.

### Configuration et droits

Aucun fichier de configuration n'est nécessaire. Le fichier facultatif `conf/labelstudio.conf` permet de renommer les deux espaces de modèles partagés (par défaut « Mon groupe » et « Toute la base »). Les réglages se font dans l'écran du plugin, **Gérer > Configuration des étiquettes** : champs proposés dans l'éditeur pour chaque table, et mode d'ouverture (par-dessus la page ou dans un nouvel onglet). Si wkhtmltopdf n'est pas à un emplacement habituel (`/usr/bin`, `/usr/local/bin`…), son chemin s'indique dans `conf/labelstudio.conf` (`wkhtmltopdf_path`) : par sécurité, il ne se règle plus depuis l'interface.

Tout utilisateur connecté peut imprimer. Le reste s'accorde par les rôles de Providence (éditeur de rôles, rubrique « Plugin actions ») :

| Action de rôle                             | Effet                                                      |
| ------------------------------------------- | ---------------------------------------------------------- |
| `can_edit_labelstudio_templates`          | éditeur de modèles, pour des modèles personnels         |
| `can_manage_shared_labelstudio_templates` | modèles de groupe et modèles partagés                   |
| `can_configure_labelstudio`               | installation et mises à jour, champs proposés, réglages |

Les administrateurs de Providence ont les trois droits. Les versions du plugin et du schéma sont affichées sur l'écran d'installation (`index.php/labelStudio/LsHost/Index/route/installation`), pas dans le menu.

### Développement

L'interface est une application Vue 3 construite avec Vite. Le plugin Providence se trouve dans `providencePlugin/labelStudio/`.

```
npm install
npm run dev                 # serveur de développement (démonstration autonome, données fictives)
npm run build               # construction dans providencePlugin/labelStudio/ui/dist, telle que le plugin la charge
php providencePlugin/labelStudio/tests/run-tests.php   # essais du plugin sans base de données
```

L'interface compilée de `providencePlugin/labelStudio/ui/dist` est suivie par git : après toute modification sous `src/`, lancer `npm run build` et commiter le résultat avec les sources.

Toutes les données de démonstration de ce dépôt sont fictives.

### Licence

Licence publique générale GNU, version 3 : voir `LICENSE`. Les polices livrées gardent leurs propres licences (SIL Open Font License et autres), dans `providencePlugin/labelStudio/fonts/licences/`.

IdéesCulture, [https://www.ideesculture.com](https://www.ideesculture.com)
