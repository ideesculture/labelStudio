# Sécurité de labelStudio

[English](SECURITY.md)

Ce document s'adresse aux exploitants d'une instance CollectiveAccess Providence qui installent labelStudio, et aux équipes qui en font la recette de sécurité (analyse Acunetix ou équivalent). Les chemins sont relatifs au répertoire du plugin.

## Signaler une vulnérabilité

Passer par le dépôt GitHub du projet (ideesculture/labelStudio), onglet « Security », bouton « Report a vulnerability » : l'avis reste privé entre l'éditeur et la personne qui signale. Ne pas ouvrir de ticket public pour une faille non corrigée.

Indiquer la version du plugin (`lib/Plugin.php`, constante `VERSION`), la version de Providence et de PHP, la requête ou le parcours qui reproduit le problème, et l'effet observé. L'éditeur accuse réception, confirme ou non le problème, puis publie un correctif et une note de version ; la personne qui signale est créditée si elle le souhaite. Merci de laisser le temps de corriger avant toute publication.

## Versions suivies

- La dernière version publiée de la branche 1.0 reçoit les correctifs de sécurité.
- Providence 2.0 et suivantes (branches `dev/2.0` et `dev/2.1` du cœur), PHP 8.1 et suivants, MySQL ou MariaDB comme Providence.
- wkhtmltopdf 0.12.6 « with patched qt » : programme archivé par ses auteurs. Le plugin le lance sans shell, avec un environnement réduit, l'accès aux fichiers locaux limité aux polices et au répertoire du travail, un mandataire réseau fermé, des limites de mémoire et de temps processeur, et peut le placer dans un bac à sable (`sandbox_command`, voir « Durcissement de l'hébergement »).

## En-têtes posés par le plugin

Le plugin remplace, pour ses propres réponses, les en-têtes que `index.php` de Providence pose pour toute requête.

| En-tête | Valeur | Raison |
|---|---|---|
| `Content-Security-Policy` (pages de l'application) | `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'` | Aucun script ni style en ligne : les données de démarrage sont un élément `application/json`, scripts et styles sont des fichiers servis par `LsAssets`. |
| `Content-Security-Policy` (JSON, fichiers, redirections) | `default-src 'none'; frame-ancestors 'self'` | Une réponse qui n'est pas une page n'a rien à charger. |
| `Content-Security-Policy` (PDF) | `default-src 'none'; object-src 'self'; frame-ancestors 'self'` | Les lecteurs PDF intégrés des navigateurs affichent le fichier par un document de greffon régi par `object-src`. |
| `X-Content-Type-Options` | `nosniff` | Le type déclaré fait foi. |
| `X-Frame-Options` | `SAMEORIGIN` | L'application s'ouvre dans un cadre plein écran de Providence (mode `iframe`), jamais dans un autre site. |
| `Referrer-Policy` | `same-origin` | Les adresses de Providence ne sortent pas du site. |
| `Permissions-Policy` | toutes les fonctions sensibles refusées (caméra, micro, géolocalisation, paiement…) | Le plugin n'en utilise aucune. |
| `X-XSS-Protection` | `0` | Filtre obsolète des anciens navigateurs, désactivé comme le recommandent les navigateurs actuels. |
| `Cross-Origin-Resource-Policy` | `same-origin` | Aucune ressource du plugin n'est chargée par un autre site. |
| `Cross-Origin-Opener-Policy` | `same-origin`, sauf sur les pages que le lanceur ouvre dans un onglet | Voir « Écarts assumés ». |
| `Cache-Control` | `no-store` (API, PDF, pages) ; `private` (fichiers versionnés de l'interface) | Rien de ce qui est derrière l'authentification n'est gardé par un cache partagé. |
| `X-CSRF-Token` | jeton neuf dans chaque réponse à un POST accepté | Les versions récentes de Providence n'acceptent un jeton qu'une fois. |
| `Retry-After` | secondes, avec `429 RATE_LIMITED` | Quotas par utilisateur (travaux PDF, lectures de fiches, journal du navigateur). |
| `Content-Length` | taille du PDF | Le PDF est envoyé par morceaux, sans être chargé en mémoire. |

## Contrôles côté serveur

- Toute requête POST de l'API exige `Content-Type: application/json` (sinon `415 UNSUPPORTED_MEDIA_TYPE`), puis un jeton CSRF en en-tête `X-CSRF-Token`, une origine égale à celle du site quand l'en-tête `Origin` est présent, et refuse `Sec-Fetch-Site: cross-site`. Le type est contrôlé avant le jeton : une requête refusée pour son type ne consomme pas le jeton, que le client peut renvoyer correctement. Le corps n'est lu qu'après ces contrôles.
- `X-Forwarded-Proto` n'est pris en compte que s'il vient d'un mandataire inverse déclaré dans `trusted_proxies` de `conf/labelstudio.conf`. Seule exception, pour le contrôle d'origine des POST : l'origine `https://<hôte de la requête>` (hôte validé) est acceptée en plus de l'origine calculée, pour qu'un mandataire qui termine le HTTPS sans être déclaré ne bloque pas l'interface ; un navigateur n'envoie cette origine que depuis le site lui-même. Le journal reçoit alors une fois `[proxy.undeclared]`.
- Un gabarit d'affichage libre qui contient une entité HTML (`&#94;`, `&lt;`, `&amp;#94;`…) est refusé : le cœur décode le contenu d'un `<unit>` et le réévalue comme gabarit, ce qui masquerait une lecture d'une autre table à l'analyse.
- `Status` et les données de démarrage ne donnent les versions (plugin, Providence, PHP, wkhtmltopdf), les migrations appliquées et leurs avertissements qu'au droit `can_configure_labelstudio` ; les autres comptes ne reçoivent que l'état.
- Les messages d'erreur ne contiennent ni message SQL ni message d'exception : un message générique et un identifiant de requête (`requestId`), que l'on retrouve dans le journal (`ca_eventlog`, source `labelstudio`).
- Le flux d'erreur de wkhtmltopdf n'est journalisé qu'en partie : lignes `LSOK`, `LSCHECK` et `LSERR` du moteur de rendu (message tronqué) et messages de wkhtmltopdf lui-même ; les messages de la console de la page, qui peuvent contenir des valeurs de fiches, sont retirés et seulement comptés.
- Le chemin du PDF d'un travail, lu en base, est vérifié par `realpath` sous le répertoire temporaire du plugin avant toute lecture.

## Écarts assumés

- **`Cross-Origin-Opener-Policy` absent** sur la page de l'application ouverte dans un onglet par le lanceur. Une page qui pose cet en-tête est coupée de la page qui l'a ouverte, même de même origine : l'application ne pourrait plus se fermer et rendre la main à la page de Providence. Les autres réponses du plugin le posent.
- **`rel="opener"` sur les liens du lanceur** (`lib/Launcher.php`). Voulu pour la même raison : la cible est une page du plugin, sur le même site, jamais une adresse extérieure ; l'application vérifie que la page qui l'a ouverte est de même origine avant de s'en servir. Le risque de « tabnabbing » inverse visé par les analyseurs suppose une cible d'un autre site.
- **`'unsafe-inline'` et `'unsafe-eval'` sur l'écran d'installation.** Cet écran est une page de Providence (menu, en-tête) : le plugin garde la politique du cœur, qui exige ces mots-clés pour ses propres scripts, et lui ajoute `object-src 'none'`, `base-uri 'self'` et `frame-ancestors 'self'`. Le plugin n'y place lui-même aucun script ni style en ligne.
- **Cookie de session.** Il appartient à Providence (`Secure` selon `__CA_SITE_PROTOCOL__`, durée, `SameSite`) : à régler dans la configuration de l'instance.
- **HSTS, bannière du serveur, `X-Powered-By`, versions de TLS** : configuration du serveur web et de PHP, hors du plugin.
- **wkhtmltopdf exécute le JavaScript** du document qu'il imprime (`--enable-javascript`) : le document est produit par le plugin, les valeurs des fiches y sont insérées comme texte, jamais comme HTML.
- **Origin `https://<même hôte>` acceptée sans mandataire déclaré** : voir « Contrôles côté serveur ». Le jeton CSRF reste exigé, et `X-Forwarded-Proto` n'est pas utilisé pour autre chose.
- **`Sec-Fetch-Site` absent** : la requête est acceptée (anciens navigateurs, clients en ligne de commande) ; le jeton CSRF et le contrôle d'origine s'appliquent.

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

### Programmes lancés par le serveur

- wkhtmltopdf et son répertoire appartiennent à root et ne sont modifiables ni par le serveur web ni par tous.
- La même règle vaut pour `conf/` et `conf/labelstudio.conf` dès que ce fichier contient `wkhtmltopdf_path` ou `sandbox_command`.
- Attention à `chown -R www-data` sur Providence : le moteur passe alors à l'état « Mal configuré ».

### Mandataire inverse

Si le HTTPS se termine sur un mandataire, le déclarer dans `conf/labelstudio.conf` : `trusted_proxies = [127.0.0.1]`.

### Bac à sable du moteur PDF

`sandbox_command` place `bwrap` ou `unshare` devant wkhtmltopdf. Si l'isolation échoue ou laisse le réseau ouvert, rien n'est imprimé.

Bubblewrap, fichiers en lecture seule et réseau coupé :

```
sandbox_command = [/usr/bin/bwrap, --unshare-all, --die-with-parent, --new-session, --ro-bind, /, /, --dev, /dev, --proc, /proc, --tmpfs, /tmp, --bind, /var/www/providence/app/tmp/labelstudio, /var/www/providence/app/tmp/labelstudio]
```

`unshare`, réseau coupé seulement :

```
sandbox_command = [/usr/bin/unshare, --net, --map-root-user]
```

Les deux demandent des espaces de noms utilisateur non privilégiés, qu'Ubuntu 24.04 restreint par AppArmor.

### Limites du moteur

Le rendu est limité en mémoire et en temps processeur par `prlimit`. Si un gros document échoue en `ENGINE_CRASHED`, augmenter le réglage `jobMemoryLimit` ou poser `engine_limits = 0`.

## Contrôles de recette

À faire sur l'instance de recette, avec un compte par niveau de droit, avant la passe Acunetix. Remplacer `https://ca.example` par l'adresse de l'instance, et `COOKIE` par le cookie de session d'un compte connecté.

1. Accès direct aux fichiers (403 ou 404 attendu pour chaque ligne) :

```sh
for f in app/plugins/labelStudio/fonts/fonts.json app/plugins/labelStudio/README.md app/plugins/labelStudio/SECURITY.md app/plugins/labelStudio/conf/labelstudio.conf.exemple app/plugins/labelStudio/lib/Plugin.php app/tmp/labelstudio/index.html app/tmp/labelstudio/.htaccess; do
	printf '%s %s\n' "$(curl -sk -o /dev/null -w '%{http_code}' --max-redirs 0 "https://ca.example/$f")" "$f"
done
```

2. En-têtes de chaque type de réponse (comparer au tableau ci-dessus ; chaque en-tête une seule fois) :

```sh
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsApi/Status
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsHost/Index/route/imprimer
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsAssets/Get/host/launcher.js
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" "https://ca.example/index.php/labelStudio/LsApi/JobFile?id=<travail>"
```

3. `Status` d'un compte sans le droit de configuration : ni `providence`, ni version du plugin, ni `applied`, ni `warnings` ; `schema` réduit à `state`.
4. POST de l'API (prendre le jeton `csrfToken` de `Status`) :
   - sans `Content-Type` ou en `text/plain` : `415`, puis le même jeton en `application/json` : accepté ;
   - avec `Sec-Fetch-Site: cross-site` ou `Origin: https://autre.example` : `403 CSRF_INVALID` ;
   - `FieldPreview` (droit de configuration) avec un gabarit `<unit relativeTo="ca_objects">&#94;ca_entities.idno</unit>` : `422` ;
   - deux POST de suite, le second avec le jeton de la première réponse : acceptés ; le premier jeton rejoué : `403 CSRF_INVALID` (Providence récent) ;
   - plus de 120 lectures `Records` en une minute : `429` avec `Retry-After` ;
   - paramètre tableau (`?table[]=x`) : `400` en JSON, jamais une page d'erreur du cœur.
5. Ressource inconnue ou fichier `.map` sous `LsAssets` : `404` avec les en-têtes du plugin.
6. Écran d'installation (droit de configuration) : « Accès direct aux fichiers » à « Protégé », moteur « En service », bac à sable « réseau coupé » s'il est configuré.
7. Journal : `SELECT message FROM ca_eventlog WHERE source = 'labelstudio' ORDER BY date_time DESC LIMIT 50` ; aucune valeur de fiche dans les entrées `print.server.error` et `engine.unavailable`.
8. Passe Acunetix authentifiée avec un compte par niveau de droit (impression seule, édition, modèles partagés, configuration), puis examen des écarts restants au regard de la section « Écarts assumés ».
