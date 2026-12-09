#!/bin/bash
# labelstudio, lot L5 : archive d'installation du plugin.
# Copyright (C) 2026 IdéesCulture. Licence publique générale GNU, version 3.
#
#   outils/paquet.sh [répertoire de sortie]
#
# À lancer à la racine du dépôt, sur une machine qui a Node.js et les modules
# (node_modules) : construit l'interface (vite build, base relative), puis
# assemble labelStudio/ (code PHP, moteur de rendu, polices, interface compilée)
# en labelstudio-<version>.tar.gz et .zip, avec INSTALLATION.md et SHA256SUMS.
set -euo pipefail

racine=$(cd "$(dirname "$0")/.." && pwd)
sortie=$(mkdir -p "${1:-$racine/paquets}" && cd "${1:-$racine/paquets}" && pwd)
greffon="$racine/providencePlugin/labelStudio"
version=$(php -r 'require $argv[1]; echo \LabelStudio\Plugin::VERSION;' "$greffon/lib/Plugin.php")
[ -n "$version" ] || { echo "version introuvable" >&2; exit 1; }

cd "$racine"
rm -rf dist
./node_modules/.bin/vite build >/dev/null
[ -f dist/.vite/manifest.json ] || { echo "construction incomplète (manifeste absent)" >&2; exit 1; }
# aucune donnée de démonstration dans l'interface livrée : data/context.js (marqué ls-demo-context-v1)
# doit avoir été remplacé à la construction par data/context.greffon.js
if grep -l 'ls-demo-context-v1' dist/assets/* >/dev/null 2>&1; then
	echo "contexte de démonstration trouvé dans dist/assets : arrêt" >&2; exit 1
fi

travail=$(mktemp -d)
trap 'rm -rf "$travail"' EXIT
nom="labelstudio-$version"
mkdir -p "$travail/$nom"
rsync -a --exclude 'conf/labelstudio.conf' --exclude 'ui/' --exclude '.DS_Store' "$greffon/" "$travail/$nom/labelStudio/"
mkdir -p "$travail/$nom/labelStudio/ui/dist/.vite" "$travail/$nom/labelStudio/ui/dist/assets"
cp dist/.vite/manifest.json "$travail/$nom/labelStudio/ui/dist/.vite/"
cp dist/assets/* "$travail/$nom/labelStudio/ui/dist/assets/"
cp "$racine/outils/INSTALLATION.md" "$travail/$nom/INSTALLATION.md"
sed -i "s/@VERSION@/$version/g" "$travail/$nom/INSTALLATION.md"
# droits : lecture pour tous, aucun fichier exécutable hors bin/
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
