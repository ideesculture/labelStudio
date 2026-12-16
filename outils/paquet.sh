#!/bin/bash
# Builds the installation archive: outils/paquet.sh <label> [output directory]
# Example: outils/paquet.sh v1.0 writes paquets/labelStudio-v1.0.zip, to unzip in app/plugins/ of Providence.
set -euo pipefail

label=${1:?usage: outils/paquet.sh <label> [output directory]}
root=$(cd "$(dirname "$0")/.." && pwd)
mkdir -p "${2:-$root/paquets}"
out=$(cd "${2:-$root/paquets}" && pwd)
plugin=providencePlugin/labelStudio
fail() { echo "$1" >&2; exit 1; }

cd "$root"
npm run --silent build >/dev/null
# The archive is made from the last commit: it must match the sources
[ -z "$(git status --porcelain -- src "$plugin")" ] || fail "uncommitted changes in src/ or $plugin"
! grep -rq 'ls-demo-context-v1' "$plugin/ui/dist" || fail "demo data in ui/dist"

# Left out: tests, development tools and the labelMaker converter
zip="$out/labelStudio-$label.zip"
rm -f "$zip"
git archive --format=zip --prefix=labelStudio/ -o "$zip" "HEAD:$plugin" . \
	':(exclude)tests' ':(exclude)bin/render-fixture.php' ':(exclude)ui/dist/index.html' \
	':(exclude)bin/convert-labelmaker.php' ':(exclude)lib/LabelMakerImport.php'
echo "$zip"
