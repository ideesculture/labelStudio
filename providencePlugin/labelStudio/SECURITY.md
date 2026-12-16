# labelStudio security

[Français](SECURITE.md)

This document is for administrators who install labelStudio on a CollectiveAccess Providence instance, and for teams running its security acceptance tests (Acunetix or equivalent). Paths are relative to the plugin directory.

## Reporting a vulnerability

Use the project's GitHub repository (ideesculture/labelStudio), "Security" tab, "Report a vulnerability" button: the report stays private between the publisher and the reporter. Do not open a public issue for an unfixed flaw.

Give the plugin version (`lib/Plugin.php`, `VERSION` constant), the Providence and PHP versions, the request or steps that reproduce the problem, and the effect observed. The publisher acknowledges the report, confirms the problem or not, then publishes a fix and a release note; the reporter is credited if they wish. Please allow time for a fix before any publication.

## Supported versions

- The latest published version of the 1.0 branch receives security fixes.
- Providence 2.0 and later (core branches `dev/2.0` and `dev/2.1`), PHP 8.1 and later, MySQL or MariaDB as for Providence.
- wkhtmltopdf 0.12.6 "with patched qt": archived by its authors. The plugin runs it without a shell, with a reduced environment, local file access limited to the fonts and the job directory, a closed network proxy, and memory and processor time limits. It can also run it in a sandbox (`sandbox_command`, see "Hosting hardening").

## Headers set by the plugin

For its own responses, the plugin replaces the headers that Providence's `index.php` sets on every request.

| Header | Value | Reason |
|---|---|---|
| `Content-Security-Policy` (application pages) | `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'; object-src 'none'` | No inline script or style: start-up data is an `application/json` element, scripts and styles are files served by `LsAssets`. |
| `Content-Security-Policy` (JSON, files, redirects) | `default-src 'none'; frame-ancestors 'self'` | A response that is not a page has nothing to load. |
| `Content-Security-Policy` (PDF) | `default-src 'none'; object-src 'self'; frame-ancestors 'self'` | Built-in PDF viewers display the file through a plugin document governed by `object-src`. |
| `X-Content-Type-Options` | `nosniff` | The declared type is authoritative. |
| `X-Frame-Options` | `SAMEORIGIN` | The application opens in a full-screen frame of Providence (`iframe` mode), never in another site. |
| `Referrer-Policy` | `same-origin` | Providence addresses do not leave the site. |
| `Permissions-Policy` | all sensitive features denied (camera, microphone, geolocation, payment…) | The plugin uses none of them. |
| `X-XSS-Protection` | `0` | Obsolete filter of old browsers, disabled as current browsers recommend. |
| `Cross-Origin-Resource-Policy` | `same-origin` | No plugin resource is loaded by another site. |
| `Cross-Origin-Opener-Policy` | `same-origin`, except on pages the launcher opens in a tab | See "Accepted deviations". |
| `Cache-Control` | `no-store` (API, PDF, pages); `private` (versioned interface files) | Nothing behind authentication is kept by a shared cache. |
| `X-CSRF-Token` | new token in each response to an accepted POST | Recent Providence versions accept a token only once. |
| `Retry-After` | seconds, with `429 RATE_LIMITED` | Per-user quotas (PDF jobs, record reads, browser log). |
| `Content-Length` | size of the PDF | The PDF is sent in chunks, without being loaded into memory. |

## Server-side checks

- Every API POST request requires `Content-Type: application/json` (otherwise `415 UNSUPPORTED_MEDIA_TYPE`), then a CSRF token in the `X-CSRF-Token` header and an origin equal to the site's when the `Origin` header is present; `Sec-Fetch-Site: cross-site` is refused. The type is checked before the token: a request refused for its type does not consume the token, which the client can send again correctly. The body is read only after these checks.
- `X-Forwarded-Proto` is used only when it comes from a reverse proxy declared in `trusted_proxies` in `conf/labelstudio.conf`. Single exception, for the origin check of POST requests: the origin `https://<request host>` (validated host) is accepted in addition to the computed origin, so that an undeclared proxy terminating HTTPS does not block the interface; a browser sends this origin only from the site itself. The event log then receives `[proxy.undeclared]` once.
- A free display template containing an HTML entity (`&#94;`, `&lt;`, `&amp;#94;`…) is refused: the core decodes the content of a `<unit>` and evaluates it again as a template, which would hide a read of another table from the analysis.
- `Status` and the start-up data give versions (plugin, Providence, PHP, wkhtmltopdf), applied migrations and their warnings only to the `can_configure_labelstudio` right; other accounts receive only the state.
- Error messages contain neither SQL nor exception messages: a generic message and a request identifier (`requestId`), which can be found in the event log (`ca_eventlog`, source `labelstudio`).
- The error stream of wkhtmltopdf is logged only in part: `LSOK`, `LSCHECK` and `LSERR` lines of the rendering engine (truncated message) and messages of wkhtmltopdf itself; messages of the page console, which may contain record values, are removed and only counted.
- The path of a job's PDF, read from the database, is checked with `realpath` to be under the plugin's temporary directory before any read.

## Accepted deviations

- **No `Cross-Origin-Opener-Policy`** on the application page opened in a tab by the launcher. A page that sets this header is cut off from the page that opened it, even on the same origin: the application could no longer close itself and return to the Providence page. The plugin's other responses set it.
- **`rel="opener"` on the launcher links** (`lib/Launcher.php`). Intended, for the same reason: the target is a plugin page on the same site, never an external address; the application checks that the page that opened it has the same origin before using it. The reverse tabnabbing risk reported by scanners assumes a target on another site.
- **`'unsafe-inline'` and `'unsafe-eval'` on the installation screen.** This screen is a Providence page (menu, header): the plugin keeps the core's policy, which needs these keywords for its own scripts, and adds `object-src 'none'`, `base-uri 'self'` and `frame-ancestors 'self'`. The plugin itself puts no inline script or style there.
- **Session cookie.** It belongs to Providence (`Secure` according to `__CA_SITE_PROTOCOL__`, lifetime, `SameSite`): set it in the instance configuration.
- **HSTS, server banner, `X-Powered-By`, TLS versions**: web server and PHP configuration, outside the plugin.
- **wkhtmltopdf runs the JavaScript** of the document it prints (`--enable-javascript`): the document is produced by the plugin, and record values are inserted in it as text, never as HTML.
- **Origin `https://<same host>` accepted without a declared proxy**: see "Server-side checks". The CSRF token is still required, and `X-Forwarded-Proto` is used for nothing else.
- **`Sec-Fetch-Site` absent**: the request is accepted (old browsers, command-line clients); the CSRF token and the origin check apply.

## Hosting hardening

### Direct access to files

The plugin directory and `app/tmp/` must never be served directly. The `.htaccess` files provided are enough under Apache with `AllowOverride All`. The installation screen checks the result.

Apache with `AllowOverride None`:

```apache
<Directory /var/www/providence/app/plugins/labelStudio>
	Require all denied
</Directory>
<Directory /var/www/providence/app/tmp>
	Require all denied
</Directory>
```

nginx, in the `server` block, before the other `location` blocks:

```nginx
location ^~ /app/ {
	deny all;
}
```

If Providence is not at the site root, prefix the path (for example `/ca/app/`). If another plugin serves files from `app/`, restrict the rule to `/app/plugins/labelStudio/` and `/app/tmp/`.

### Programs run by the server

- wkhtmltopdf and its directory belong to root and are writable neither by the web server nor by everyone.
- The same rule applies to `conf/` and `conf/labelstudio.conf` as soon as that file contains `wkhtmltopdf_path` or `sandbox_command`.
- Beware of `chown -R www-data` on Providence: the engine then becomes "Misconfigured".

### Reverse proxy

If HTTPS ends on a proxy, declare it in `conf/labelstudio.conf`: `trusted_proxies = [127.0.0.1]`.

### PDF engine sandbox

`sandbox_command` puts `bwrap` or `unshare` in front of wkhtmltopdf. If the isolation fails or leaves the network open, nothing is printed.

Bubblewrap, read-only files and no network:

```
sandbox_command = [/usr/bin/bwrap, --unshare-all, --die-with-parent, --new-session, --ro-bind, /, /, --dev, /dev, --proc, /proc, --tmpfs, /tmp, --bind, /var/www/providence/app/tmp/labelstudio, /var/www/providence/app/tmp/labelstudio]
```

`unshare`, no network only:

```
sandbox_command = [/usr/bin/unshare, --net, --map-root-user]
```

Both need unprivileged user namespaces, which Ubuntu 24.04 restricts through AppArmor.

### Engine limits

Rendering is limited in memory and processor time by `prlimit`. If a large document fails with `ENGINE_CRASHED`, raise the `jobMemoryLimit` setting or set `engine_limits = 0`.

## Acceptance checks

Run these on the staging instance, with one account per level of rights, before the Acunetix scan. Replace `https://ca.example` with the instance address, and `COOKIE` with the session cookie of a logged-in account.

1. Direct access to files (403 or 404 expected on each line):

```sh
for f in app/plugins/labelStudio/fonts/fonts.json app/plugins/labelStudio/README.md app/plugins/labelStudio/SECURITY.md app/plugins/labelStudio/conf/labelstudio.conf.exemple app/plugins/labelStudio/lib/Plugin.php app/tmp/labelstudio/index.html app/tmp/labelstudio/.htaccess; do
	printf '%s %s\n' "$(curl -sk -o /dev/null -w '%{http_code}' --max-redirs 0 "https://ca.example/$f")" "$f"
done
```

2. Headers of each type of response (compare with the table above; each header only once):

```sh
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsApi/Status
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsHost/Index/route/imprimer
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" https://ca.example/index.php/labelStudio/LsAssets/Get/host/launcher.js
curl -sk -D - -o /dev/null -H "Cookie: COOKIE" "https://ca.example/index.php/labelStudio/LsApi/JobFile?id=<job>"
```

3. `Status` of an account without the configuration right: no `providence`, plugin version, `applied` or `warnings`; `schema` reduced to `state`.
4. API POST requests (take the `csrfToken` from `Status`):
   - without `Content-Type` or as `text/plain`: `415`, then the same token as `application/json`: accepted;
   - with `Sec-Fetch-Site: cross-site` or `Origin: https://other.example`: `403 CSRF_INVALID`;
   - `FieldPreview` (configuration right) with the template `<unit relativeTo="ca_objects">&#94;ca_entities.idno</unit>`: `422`;
   - two POST requests in a row, the second with the token of the first response: accepted; the first token replayed: `403 CSRF_INVALID` (recent Providence);
   - more than 120 `Records` reads in one minute: `429` with `Retry-After`;
   - array parameter (`?table[]=x`): `400` in JSON, never a core error page.
5. Unknown resource or `.map` file under `LsAssets`: `404` with the plugin's headers.
6. Installation screen (configuration right): "Direct access to the files" is "Protected", engine is "Running", sandbox shows the network cut off if configured.
7. Event log: `SELECT message FROM ca_eventlog WHERE source = 'labelstudio' ORDER BY date_time DESC LIMIT 50`; no record value in `print.server.error` and `engine.unavailable` entries.
8. Authenticated Acunetix scan with one account per level of rights (print only, editing, shared templates, configuration), then review of the remaining findings against "Accepted deviations".
