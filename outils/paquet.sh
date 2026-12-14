#!/bin/bash
# labelstudio, lot L5: installation archive of the plugin.
# Copyright (C) 2026 IdéesCulture. GNU General Public License, version 3.
#
#   outils/paquet.sh [output directory]
#
# Run from the root of the repository, on a machine that has Node.js and the modules
# (node_modules): rebuilds the interface in providencePlugin/labelStudio/ui/dist
# (vite build, relative base), then packs labelStudio/ (PHP code, rendering
# engine, fonts, compiled interface) into labelstudio-<version>.tar.gz and .zip,
# with INSTALLATION.md and SHA256SUMS. The archive is optional: the directory
# providencePlugin/labelStudio of the repository can be installed as is.
set -euo pipefail

racine=$(cd "$(dirname "$0")/.." && pwd)
sortie=$(mkdir -p "${1:-$racine/paquets}" && cd "${1:-$racine/paquets}" && pwd)
greffon="$racine/providencePlugin/labelStudio"
version=$(php -r 'require $argv[1]; echo \LabelStudio\Plugin::VERSION;' "$greffon/lib/Plugin.php")
[ -n "$version" ] || { echo "version not found" >&2; exit 1; }

cd "$racine"
./node_modules/.bin/vite build >/dev/null
ui="$greffon/ui/dist"
[ -f "$ui/.vite/manifest.json" ] || { echo "incomplete build (manifest missing)" >&2; exit 1; }
# no demo data in the shipped interface: data/context.js and data/demo.js (both marked ls-demo-context-v1)
# must have been replaced at build time by data/context.greffon.js and data/demo.greffon.js (vite.config.js)
if grep -l 'ls-demo-context-v1' "$ui"/assets/* >/dev/null 2>&1; then
	echo "demo context found in ui/dist/assets: aborting" >&2; exit 1
fi

travail=$(mktemp -d)
trap 'rm -rf "$travail"' EXIT
nom="labelstudio-$version"
mkdir -p "$travail/$nom"
# only what the plugin needs to run (security plan 1.5): no tests (tests/, among them preview.html, the fixtures
# and the staging scripts), no development tools (bin/render-fixture.php), no test page of the rendering engine
# (print/selftest.html: the self-test of EngineCheck builds its document in PHP, Document::selftestDocument), no page
# of the Vite build (ui/dist/index.html: the host page is built from the manifest), no local configuration
exclusions=(conf/labelstudio.conf tests bin/render-fixture.php print/selftest.html ui/dist/index.html)
# leftovers of editors and tools, wherever they are: source maps, backups, merge leftovers, macOS files
rsync -a $(printf -- "--exclude=/%s " "${exclusions[@]}") --exclude '*.map' --exclude 'conf/*.bak' --exclude 'conf/*~' --exclude '*.orig' --exclude '.DS_Store' "$greffon/" "$travail/$nom/labelStudio/"
if find "$travail/$nom/labelStudio" \( -name '*.map' -o -name '*.orig' -o -name '.DS_Store' -o -path '*/conf/*.bak' -o -path '*/conf/*~' \) | grep -q .; then
	echo "leftover files in the archive: aborting" >&2; exit 1
fi
for exclu in "${exclusions[@]}"; do
	[ ! -e "$travail/$nom/labelStudio/$exclu" ] || { echo "$exclu still in the archive: aborting" >&2; exit 1; }
done
# every PHP script of bin/ must refuse to run outside the command line
for script in "$travail/$nom/labelStudio/bin/"*.php; do
	grep -q "PHP_SAPI !== 'cli'" "$script" || { echo "$(basename "$script"): PHP_SAPI guard missing: aborting" >&2; exit 1; }
done
cp "$racine/outils/INSTALLATION.md" "$travail/$nom/INSTALLATION.md"
sed -i "s/@VERSION@/$version/g" "$travail/$nom/INSTALLATION.md"
# permissions: readable by everyone, no executable file outside bin/
find "$travail/$nom" -type d -exec chmod 755 {} +
find "$travail/$nom" -type f -exec chmod 644 {} +

cd "$travail"
rm -f "$sortie/$nom.tar.gz" "$sortie/$nom.zip"
tar --owner=0 --group=0 --sort=name -czf "$sortie/$nom.tar.gz" "$nom"
zip -qrX "$sortie/$nom.zip" "$nom"
cd "$sortie"
sha256sum "$nom.tar.gz" "$nom.zip" > "$nom.SHA256SUMS"
echo "$sortie/$nom.tar.gz"
echo "$sortie/$nom.zip"
