# labelstudio @VERSION@ : installation

Plugin d'étiquettes pour CollectiveAccess Providence 2.0 ou plus récent. IdéesCulture, licence GPL v3.
La documentation complète (droits, mise à jour, retrait, exploitation) est dans `labelStudio/LISEZMOI.md`.

## Avant de commencer

- Providence 2.0 ou plus récent, PHP 8.1 à 8.4, fonction `proc_open` autorisée.
- wkhtmltopdf 0.12.6.1 « with patched qt » (paquet wkhtmltox, par exemple `apt install ./wkhtmltox_0.12.6.1-3.bookworm_amd64.deb`) sur le serveur web. Le plugin le prend par défaut là où ce paquet l'installe, `/usr/local/bin/wkhtmltopdf` : rien à configurer, même si le paquet `wkhtmltopdf` de Debian ou d'Ubuntu (sans Qt patché) est resté dans `/usr/bin`. Faute de mieux, il le cherche aussi dans `/usr/bin` ; ailleurs, `wkhtmltopdf_path` dans `conf/labelstudio.conf` (voir `LISEZMOI.md`). Sans lui, le plugin s'installe mais reste bloqué : aucun bouton n'apparaît.
- Tant que les tables ne sont pas installées (étape 4), aucun bouton n'apparaît non plus.
- Une sauvegarde récente de la base de Providence.

## Installation

Cette procédure part de l'archive. Sans archive, copier directement le répertoire `providencePlugin/labelStudio` du dépôt dans `app/plugins/` de Providence (interface déjà compilée), puis reprendre à l'étape 3.

1. Vérifier l'archive : `sha256sum -c labelstudio-@VERSION@.SHA256SUMS`.
2. Décompresser l'archive, puis copier le répertoire `labelStudio` dans `app/plugins/` de Providence. Le répertoire doit garder exactement ce nom.

   ```
   tar xzf labelstudio-@VERSION@.tar.gz
   cp -a labelstudio-@VERSION@/labelStudio /chemin/de/providence/app/plugins/
   ```

3. Le serveur web (par exemple `www-data`) doit pouvoir lire tous les fichiers. Aucun fichier du plugin n'a besoin d'être modifiable.
4. Se connecter à Providence en administrateur, puis ouvrir **Gérer > Installer labelStudio**. Ensuite, cliquer sur **Installer** pour créer les tables `labelstudio_`.
5. Accorder les actions de rôle « Étiquettes : … » aux rôles concernés. L'impression est ouverte à tout utilisateur connecté.

Aucun fichier de configuration n'est nécessaire. Aucun fichier du cœur ni du thème de Providence n'est modifié. Aucun serveur Node.js n'est nécessaire : l'interface est déjà compilée dans `labelStudio/ui/dist`.

La version du plugin et celle de ses tables sont affichées sur l'écran d'installation (`index.php/labelStudio/LsHost/Index/route/installation`), qui reste accessible après l'installation. Par exemple : « labelStudio @VERSION@, schéma 1/1 ». Le menu Gérer n'affiche aucun numéro de version.

## Fichiers servis et authentification

Tous les fichiers de l'interface (JavaScript, CSS, polices) passent par une action PHP du plugin (`index.php/labelStudio/LsAssets/…`). Ils sont donc soumis à l'authentification de Providence, SSO compris. Le fichier `labelStudio/.htaccess` interdit tout accès direct au répertoire ; il n'agit que sous Apache avec `AllowOverride`. Sous nginx, ou avec `AllowOverride None`, ajouter les règles de refus données dans `LISEZMOI.md` (« Durcissement de l'hébergement ») : l'écran d'installation indique si les fichiers du plugin ou de son répertoire temporaire sont exposés. L'archive ne contient ni les essais (`tests/`) ni les outils de développement.

L'interface compilée ne contient aucune donnée réelle, aucune adresse de serveur et aucun secret.

## Mise à jour

Remplacer le répertoire `app/plugins/labelStudio` par celui de la nouvelle archive (en gardant `conf/labelstudio.conf` s'il existe), puis ouvrir labelstudio en administrateur. Si les tables doivent évoluer, l'écran d'installation propose **Mettre à jour**. Un chemin de wkhtmltopdf saisi dans l'écran d'installation d'une version précédente n'est plus pris en compte : l'écran le signale, voir `LISEZMOI.md` (« Mise à jour »).

## Retrait

Supprimer `app/plugins/labelStudio`. Providence fonctionne alors comme avant. Les tables `labelstudio_` sont conservées. Pour les détails et pour la suppression définitive des tables, voir `LISEZMOI.md`.
