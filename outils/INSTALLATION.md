# labelstudio @VERSION@ : installation

Greffon d'étiquettes pour CollectiveAccess Providence 2.0 ou plus récent. IdéesCulture, licence GPL v3.
La documentation complète (droits, mise à jour, retrait, exploitation) est dans `labelStudio/LISEZMOI.md`.

## Avant de commencer

- Providence 2.0 ou plus récent, PHP 8.1 à 8.4, fonction `proc_open` autorisée.
- wkhtmltopdf 0.12.6.1 « with patched qt » (paquet wkhtmltox) sur le serveur web. Sans lui, le greffon s'installe mais reste bloqué : aucun bouton n'apparaît.
- Tant que les tables ne sont pas installées (étape 4), aucun bouton n'apparaît non plus.
- Une sauvegarde récente de la base de Providence.

## Installation

1. Vérifier l'archive : `sha256sum -c labelstudio-@VERSION@.SHA256SUMS`.
2. Décompresser l'archive, puis copier le répertoire `labelStudio` dans `app/plugins/` de Providence. Le répertoire doit garder exactement ce nom.

   ```
   tar xzf labelstudio-@VERSION@.tar.gz
   cp -a labelstudio-@VERSION@/labelStudio /chemin/de/providence/app/plugins/
   ```

3. Le serveur web (par exemple `www-data`) doit pouvoir lire tous les fichiers. Aucun fichier du greffon n'a besoin d'être modifiable.
4. Se connecter à Providence en administrateur, puis ouvrir **Gérer > Installer labelStudio**. Ensuite, cliquer sur **Installer** pour créer les tables `labelstudio_`.
5. Accorder les actions de rôle « Étiquettes : … » aux rôles concernés. L'impression est ouverte à tout utilisateur connecté.

Aucun fichier de configuration n'est nécessaire. Aucun fichier du cœur ni du thème de Providence n'est modifié. Aucun serveur Node.js n'est nécessaire : l'interface est déjà compilée dans `labelStudio/ui/dist`.

La version du greffon et celle de ses tables sont affichées dans le menu Gérer aux titulaires du droit « Étiquettes : configurer ». Par exemple : « Configuration des étiquettes (labelStudio @VERSION@, schéma 1/1) ».

## Fichiers servis et authentification

Tous les fichiers de l'interface (JavaScript, CSS, polices) passent par une action PHP du greffon (`index.php/labelStudio/LsAssets/…`). Ils sont donc soumis à l'authentification de Providence, SSO compris. Le fichier `labelStudio/.htaccess` interdit tout accès direct au répertoire.

L'interface compilée ne contient aucune donnée réelle, aucune adresse de serveur et aucun secret.

## Mise à jour

Remplacer le répertoire `app/plugins/labelStudio` par celui de la nouvelle archive, puis ouvrir labelstudio en administrateur. Si les tables doivent évoluer, l'écran d'installation propose **Mettre à jour**.

## Retrait

Supprimer `app/plugins/labelStudio`. Providence fonctionne alors comme avant. Les tables `labelstudio_` sont conservées. Pour les détails et pour la suppression définitive des tables, voir `LISEZMOI.md`.
