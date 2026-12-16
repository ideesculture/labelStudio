# labelStudio security

[Français](SECURITE.md)

## Reporting a vulnerability

On GitHub (ideesculture/labelStudio), "Security" tab, "Report a vulnerability" button. Do not open a public issue.

Give the plugin, Providence and PHP versions, and the steps that reproduce the problem.

## Supported versions

The latest 1.x version receives security fixes.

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

### PDF engine and configuration

- The program (wkhtmltopdf or Chromium) and its directory belong to root and are not writable by the web server.
- Same rule for `conf/` and `conf/labelstudio.conf` if that file contains `wkhtmltopdf_path`, `chromium_path`, `chromium_sandbox` or `sandbox_command`.
- Keep Chromium up to date: it is a browser, with frequent security fixes. `chromium_sandbox = 0` removes its own protection.
- Behind an HTTPS proxy, declare it: `trusted_proxies = [127.0.0.1]`.
- If a large document fails (`ENGINE_CRASHED`, or PDF missing with Chromium), `engine_limits = 0` removes the memory and processor time limits.

### Sandbox (optional)

`sandbox_command` isolates the PDF engine. If the isolation fails or leaves the network open, nothing is printed.

```
# read-only files, no network
sandbox_command = [/usr/bin/bwrap, --unshare-all, --die-with-parent, --new-session, --ro-bind, /, /, --dev, /dev, --proc, /proc, --tmpfs, /tmp, --bind, /var/www/providence/app/tmp/labelstudio, /var/www/providence/app/tmp/labelstudio]
# no network only; wkhtmltopdf only, use bwrap with Chromium
sandbox_command = [/usr/bin/unshare, --net, --map-root-user]
```

Both need unprivileged user namespaces, which Ubuntu 24.04 restricts through AppArmor. The php-fpm of the Sury repository forbids them too (`RestrictNamespaces=true`): the override in the [README](README.md#troubleshooting) is enough for Chromium alone, not for `bwrap`, which creates others.

## Protections in the plugin

- **Headers**: strict CSP without inline scripts or styles, `nosniff`, `SAMEORIGIN`, `no-store` on the API, pages and PDFs.
- **POST**: `application/json` required, CSRF token renewed in each response, origin checked.
- **Quotas** per user on PDFs and record reads (`429`).
- **Display templates**: HTML entities refused, reads of other tables checked.
- **Errors**: generic message and identifier; details, without record values, go to the `ca_eventlog` log.
- **PDF engine**: run without a shell, no network, bounded memory (per process with Chromium) and time.
- **Files**: wkhtmltopdf only opens the fonts and the job directory. Chromium has no such option: a CSP in the document allows only its scripts, by hash, and fonts.

## Accepted deviations

A scanner (Acunetix or other) may report these points:

- **No `Cross-Origin-Opener-Policy`** on the application pages, and `rel="opener"` on the launcher links: the tab must be able to return to Providence. The target is always on the same site.
- **`'unsafe-inline'` and `'unsafe-eval'`** on the installation screen: required by the pages of the Providence core.
- **JavaScript enabled in the PDF engine**: the document comes from the plugin, and record values are text in it.
- **Origin `https://<same host>` accepted** without a declared proxy, and a missing `Sec-Fetch-Site` accepted: the CSRF token is still required.
- **Session cookie, HSTS, TLS, server banner**: handled by Providence and the web server.

## Acceptance checks

1. Direct access: `403` or `404` expected on `/app/plugins/labelStudio/lib/Plugin.php`, `/app/plugins/labelStudio/fonts/fonts.json` and `/app/tmp/labelstudio/index.html`.
2. `LsApi/Status` without the configuration right: no version shown.
3. POST as `text/plain`: `415`. With `Origin: https://other.example`: `403 CSRF_INVALID`.
4. More than 120 `Records` reads per minute: `429` with `Retry-After`.
5. Installation screen: direct access "Protected", engine "Running".
