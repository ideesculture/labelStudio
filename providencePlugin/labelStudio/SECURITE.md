# Sécurité de labelStudio

[English](SECURITY.md)

## Signaler une vulnérabilité

Sur GitHub (ideesculture/labelStudio), onglet « Security », bouton « Report a vulnerability ». Ne pas ouvrir de ticket public.

Indiquer les versions du plugin, de Providence et de PHP, et les étapes qui reproduisent le problème.

## Versions suivies

La dernière version 1.x reçoit les correctifs de sécurité.

## Durcissement de l'hébergement

### Accès direct aux fichiers

Le répertoire du plugin et `app/tmp/` ne doivent jamais être servis directement. Les `.htaccess` livrés suffisent sous Apache avec `AllowOverride All`. L'écran d'installation vérifie le résultat.

Apache avec `AllowOverride None` :

```apache
<Directory /var/www/providence/app/plugins/labelStudio>
	Require all denied
</Directory>
<Directory /var/www/providence/app/tmp>
	Require all denied
</Directory>
```

nginx, dans le bloc `server`, avant les autres `location` :

```nginx
location ^~ /app/ {
	deny all;
}
```

Si Providence n'est pas à la racine du site, préfixer le chemin (par exemple `/ca/app/`). Si un autre plugin sert des fichiers de `app/`, se limiter à `/app/plugins/labelStudio/` et `/app/tmp/`.

### Moteur PDF et configuration

- Le programme (wkhtmltopdf ou Chromium) et son répertoire appartiennent à root, sans droit d'écriture pour le serveur web.
- Même règle pour `conf/` et `conf/labelstudio.conf` si ce fichier contient `wkhtmltopdf_path`, `chromium_path`, `chromium_sandbox` ou `sandbox_command`.
- Tenir Chromium à jour : c'est un navigateur, aux correctifs de sécurité fréquents. `chromium_sandbox = 0` retire sa protection interne.
- Derrière un mandataire HTTPS, le déclarer : `trusted_proxies = [127.0.0.1]`.
- Si un gros document échoue (`ENGINE_CRASHED`, ou PDF absent avec Chromium), poser `engine_limits = 0` retire les limites de mémoire et de temps processeur.

### Bac à sable (facultatif)

`sandbox_command` isole le moteur PDF. Si l'isolation échoue ou laisse le réseau ouvert, rien n'est imprimé.

```
# fichiers en lecture seule, réseau coupé
sandbox_command = [/usr/bin/bwrap, --unshare-all, --die-with-parent, --new-session, --ro-bind, /, /, --dev, /dev, --proc, /proc, --tmpfs, /tmp, --bind, /var/www/providence/app/tmp/labelstudio, /var/www/providence/app/tmp/labelstudio]
# réseau coupé seulement ; wkhtmltopdf uniquement, prendre bwrap avec Chromium
sandbox_command = [/usr/bin/unshare, --net, --map-root-user]
```

Les deux demandent des espaces de noms utilisateur non privilégiés, qu'Ubuntu 24.04 restreint par AppArmor. Le php-fpm du dépôt Sury les interdit aussi (`RestrictNamespaces=true`) : la surcharge du [LISEZMOI](LISEZMOI.md#dépannage) suffit à Chromium seul, pas à `bwrap`, qui en crée d'autres.

## Protections du plugin

- **En-têtes** : CSP stricte sans script ni style en ligne, `nosniff`, `SAMEORIGIN`, `no-store` sur l'API, les pages et les PDF.
- **POST** : `application/json` exigé, jeton CSRF renouvelé à chaque réponse, origine contrôlée.
- **Quotas** par utilisateur sur les PDF et les lectures de fiches (`429`).
- **Gabarits d'affichage** : entités HTML refusées, lectures d'autres tables contrôlées.
- **Erreurs** : message générique et identifiant ; le détail, sans valeur de fiche, va au journal `ca_eventlog`.
- **Moteur PDF** : lancé sans shell, réseau fermé, mémoire (par processus avec Chromium) et temps bornés.
- **Fichiers** : wkhtmltopdf n'ouvre que les polices et le répertoire du travail. Chromium n'a pas cette option : une CSP dans le document n'autorise que ses scripts, par empreinte, et les polices.

## Écarts assumés

Un analyseur (Acunetix ou autre) peut signaler ces points :

- **Pas de `Cross-Origin-Opener-Policy`** sur les pages de l'application, et `rel="opener"` sur les liens du lanceur : l'onglet doit pouvoir rendre la main à Providence. La cible est toujours sur le même site.
- **`'unsafe-inline'` et `'unsafe-eval'`** sur l'écran d'installation : exigés par les pages du cœur de Providence.
- **JavaScript actif dans le moteur PDF** : le document vient du plugin, les valeurs des fiches y sont du texte.
- **Origine `https://<même hôte>` acceptée** sans mandataire déclaré, et `Sec-Fetch-Site` absent accepté : le jeton CSRF reste exigé.
- **Cookie de session, HSTS, TLS, bannière du serveur** : du ressort de Providence et du serveur web.

## Contrôles de recette

1. Accès direct : `403` ou `404` attendu sur `/app/plugins/labelStudio/lib/Plugin.php`, `/app/plugins/labelStudio/fonts/fonts.json` et `/app/tmp/labelstudio/index.html`.
2. `LsApi/Status` sans le droit de configuration : aucune version affichée.
3. POST en `text/plain` : `415`. Avec `Origin: https://autre.example` : `403 CSRF_INVALID`.
4. Plus de 120 lectures `Records` par minute : `429` avec `Retry-After`.
5. Écran d'installation : accès direct « Protégé », moteur « En service ».
