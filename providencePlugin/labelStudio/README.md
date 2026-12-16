![labelStudio](logo-labelstudio.png)

# labelStudio

[Français](LISEZMOI.md)

Label design and PDF printing for CollectiveAccess Providence, from records, sets and search results.

## Requirements

- Providence 2.0 or later
- PHP 8.1 to 8.4, with `proc_open` allowed
- A PDF engine, one of:
  - [wkhtmltopdf 0.12.6.1 "with patched qt"](https://github.com/wkhtmltopdf/packaging/releases) (wkhtmltox package), the default
  - Chromium or Google Chrome, 132 or later, with `pdf_engine = chromium`

The `wkhtmltopdf` package of Debian and Ubuntu lacks the patched Qt and does not work. Neither does the Chromium snap of Ubuntu: use the Google Chrome `.deb`.

## Installation

1. Download `labelStudio-v1.1.zip` from the [releases](https://github.com/ideesculture/labelStudio/releases).
2. Unzip it in `app/plugins/`. The directory must keep the name `labelStudio`.
3. As an administrator, open **Manage > Install labelStudio** and click **Install**.
4. Grant the rights below to your roles.

Print buttons appear once the tables are installed and the PDF engine is working.

## Rights

Any logged-in user can print. The rest is granted in the role editor, under "Plugin actions".

| Action | Grants |
| --- | --- |
| `can_edit_labelstudio_templates` | editing personal templates |
| `can_manage_shared_labelstudio_templates` | managing shared templates |
| `can_configure_labelstudio` | installation, fields offered, settings |

## Configuration

Nothing is required. For the options below, copy `conf/labelstudio.conf.exemple` to `conf/labelstudio.conf`.

| Option | Use |
| --- | --- |
| `enabled = 0` | turns the plugin off |
| `pdf_engine` | `wkhtmltopdf` (default) or `chromium` |
| `wkhtmltopdf_path`, `chromium_path` | path of the program, if it is not found |
| `scope_group_…`, `scope_global_…` | names of the shared template spaces |

The other options are described in the file itself.

The two engines may lay text out slightly differently. Print a test sheet after changing engine.

## Troubleshooting

- **PDF engine "Misconfigured"**: the installation screen gives the reason. The program must belong to root.
- **Reason "writable by the web server user"**: `chown root:root conf conf/labelstudio.conf`, then **Check again**.
- **"The Chromium sandbox is unavailable" (`ENGINE_SANDBOX`)**: see below.
- **Event log**: `SELECT * FROM ca_eventlog WHERE source = 'labelstudio'`.
- **PDFs stuck in the queue**: run `bin/process-jobs.php` as the web server user, by cron if needed.

### Chromium sandbox unavailable

The event log holds "No usable sandbox!" or "Zygote process exited prematurely". The Chromium sandbox needs namespaces, which the server forbids. Known causes: `RestrictNamespaces=true` in the php-fpm service of the Sury repository (packages.sury.org), a container, or AppArmor on Ubuntu 24.04.

For php-fpm, create `/etc/systemd/system/php8.2-fpm.service.d/chromium-labelstudio.conf`, with your PHP version:

```
[Service]
RestrictNamespaces=user pid net
```

Then `systemctl daemon-reload && systemctl restart php8.2-fpm`, and **Check again**.

Failing that, `chromium_sandbox = 0` removes this protection. Installing the `chromium-sandbox` package is not enough: it needs the same namespaces.

A command line test may succeed while php-fpm fails. To reproduce its restrictions, from the plugin directory of a clone of the repository (these files are not in the zip):

```
sudo systemd-run --wait --pipe -q -p User=www-data -p RestrictNamespaces=yes -p ProtectSystem=full \
  -p "RestrictAddressFamilies=AF_INET AF_INET6 AF_NETLINK AF_UNIX" -p WorkingDirectory=$PWD \
  php8.2 bin/render-fixture.php tests/fixtures/modele-essai.json tests/fixtures/records.json /tmp/essai.pdf /usr/bin/chromium
```

## Update

Replace the `labelStudio` directory, keeping `conf/labelstudio.conf`. Then open **Manage > Install labelStudio**.

## Removal

Delete `app/plugins/labelStudio`. Templates stay in the database.

To delete them too, back up the database, then run `migrations/uninstall.sql` first. This cannot be undone.

## Security

Server rules (Apache, nginx, proxy, sandbox) and vulnerability reports: [SECURITY.md](SECURITY.md).

## Licence

GNU GPL version 3, see `LICENSE`. Copyright (C) 2026 [IdéesCulture](https://www.ideesculture.com).
