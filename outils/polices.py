#!/usr/bin/env python3
# labelstudio : fabrication des polices livrées dans labelStudio/fonts/ttf (lot L4).
# Copyright (C) 2026 IdéesCulture. Licence GPL v3.
#
# Sources : dépôt google/fonts (Arimo, Tinos, Cousine, Roboto, Roboto Condensed, Open Sans,
# IBM Plex Mono), versions d'origine d'Adobe (Source Sans 3, TTF statiques) et d'IBM
# (IBM Plex Sans, TTF statiques), DejaVu Sans du système Debian.
# Les polices variables sans « Reserved Font Name » sont figées en graisses statiques
# (fontTools.varLib.instancer) : QtWebKit (wkhtmltopdf) ne lit pas les axes variables.
# Les polices à nom réservé (Source, Plex) ne sont jamais modifiées : fichiers d'origine. Seules leurs graisses
# 400, 600 et 700 sont livrées : QtWebKit confond les autres avec la 400 (même famille interne ; vérifié par
# incorporation dans le PDF).
# Usage : python3 outils/polices.py <dossier des sources téléchargées> <labelStudio/fonts>
import json, os, shutil, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC, OUT = sys.argv[1], sys.argv[2]
TTF = os.path.join(OUT, 'ttf')
os.makedirs(TTF, exist_ok=True)
NAMES = {300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold'}

def inst(src, dst, wght, extra=None):
    f = TTFont(src)
    loc = {'wght': wght}
    loc.update(extra or {})
    axes = {a.axisTag for a in f['fvar'].axes}
    loc = {k: v for k, v in loc.items() if k in axes}
    try:
        g = instancer.instantiateVariableFont(f, loc, updateFontNames=True)
    except Exception:
        g = instancer.instantiateVariableFont(TTFont(src), loc)
    # QtWebKit (wkhtmltopdf) range les polices par leur famille interne et confond 400 et 500 : chaque
    # graisse intermédiaire garde sa propre famille (nameID 1) et perd la famille typographique (16, 17).
    if wght not in (400, 700):
        for nid in (16, 17):
            g['name'].removeNames(nameID=nid)
    g.save(dst)

def copy(src, dst):
    shutil.copyfile(src, dst)

families = []

def family(fid, css, label, files, licence, licfile, ids):
    families.append({'id': fid, 'family': css, 'label': label, 'files': files, 'licence': licence, 'licenceFile': licfile, 'ids': ids})

def variable(fid, label, up, it, weights, italics, licfile, ids, extra=None, licence='SIL Open Font License 1.1'):
    files = []
    base = label.replace(' ', '')
    for w in weights:
        n = f'{base}-{NAMES[w]}.ttf'
        inst(os.path.join(SRC, up), os.path.join(TTF, n), w, extra)
        files.append({'weight': w, 'style': 'normal', 'file': n})
    for w in italics:
        n = f'{base}-{NAMES[w]}Italic.ttf'
        inst(os.path.join(SRC, it), os.path.join(TTF, n), w, extra)
        files.append({'weight': w, 'style': 'italic', 'file': n})
    family(fid, 'ls-' + fid, label, files, licence, licfile, ids)

def static(fid, label, pairs, licfile, ids, licence='SIL Open Font License 1.1'):
    files = []
    for w, style, src in pairs:
        n = os.path.basename(src)
        copy(os.path.join(SRC, src), os.path.join(TTF, n))
        files.append({'weight': w, 'style': style, 'file': n})
    family(fid, 'ls-' + fid, label, files, licence, licfile, ids)

LIC = os.path.join(OUT, 'licences')
os.makedirs(LIC, exist_ok=True)
for d, name in [('arimo', 'Arimo-OFL.txt'), ('roboto', 'Roboto-OFL.txt'), ('robotocondensed', 'RobotoCondensed-OFL.txt'),
                ('opensans', 'OpenSans-OFL.txt'), ('sourcesans3', 'SourceSans3-OFL.txt'), ('ibmplexsans', 'IBMPlexSans-OFL.txt'),
                ('ibmplexmono', 'IBMPlexMono-OFL.txt'), ('cousine', 'Cousine-OFL.txt')]:
    copy(os.path.join(SRC, d, 'OFL.txt'), os.path.join(LIC, name))
copy(os.path.join(SRC, 'cousine', 'OFL.txt'), os.path.join(LIC, 'Tinos-OFL.txt'))  # même licence, même auteur
copy('/usr/share/doc/fonts-dejavu-core/copyright', os.path.join(LIC, 'DejaVu-LICENCE.txt'))

variable('arimo', 'Arimo', 'arimo/Arimo[wght].ttf', 'arimo/Arimo-Italic[wght].ttf', [400, 500, 600, 700], [400, 700],
         'licences/Arimo-OFL.txt', ['arial', 'helvetica', 'liberation'])
static('tinos', 'Tinos', [(400, 'normal', 'tinos/Tinos-Regular.ttf'), (700, 'normal', 'tinos/Tinos-Bold.ttf'),
       (400, 'italic', 'tinos/Tinos-Italic.ttf'), (700, 'italic', 'tinos/Tinos-BoldItalic.ttf')], 'licences/Tinos-OFL.txt', ['times'])
static('cousine', 'Cousine', [(400, 'normal', 'cousine/Cousine-Regular.ttf'), (700, 'normal', 'cousine/Cousine-Bold.ttf'),
       (400, 'italic', 'cousine/Cousine-Italic.ttf'), (700, 'italic', 'cousine/Cousine-BoldItalic.ttf')], 'licences/Cousine-OFL.txt', ['courier'])
variable('roboto', 'Roboto', 'roboto/Roboto[wdth,wght].ttf', 'roboto/Roboto-Italic[wdth,wght].ttf', [300, 400, 500, 600, 700, 800], [400, 700],
         'licences/Roboto-OFL.txt', ['roboto'], {'wdth': 100})
variable('roboto-condensed', 'Roboto Condensed', 'robotocondensed/RobotoCondensed[wght].ttf', 'robotocondensed/RobotoCondensed-Italic[wght].ttf',
         [300, 400, 500, 600, 700, 800], [400, 700], 'licences/RobotoCondensed-OFL.txt', ['roboto-condensed'])
variable('open-sans', 'Open Sans', 'opensans/OpenSans[wdth,wght].ttf', 'opensans/OpenSans-Italic[wdth,wght].ttf', [300, 400, 500, 600, 700, 800], [400, 700],
         'licences/OpenSans-OFL.txt', ['open-sans'], {'wdth': 100})
static('source-sans', 'Source Sans 3', [(400, 'normal', 'ss3/SourceSans3-Regular.ttf'),
(600, 'normal', 'ss3/SourceSans3-Semibold.ttf'), (700, 'normal', 'ss3/SourceSans3-Bold.ttf'),
       
       (400, 'italic', 'ss3/SourceSans3-It.ttf'), (700, 'italic', 'ss3/SourceSans3-BoldIt.ttf')], 'licences/SourceSans3-OFL.txt', ['source-sans'])
static('plex-sans', 'IBM Plex Sans', [(400, 'normal', 'plex/IBMPlexSans-Regular.ttf'),
(600, 'normal', 'plex/IBMPlexSans-SemiBold.ttf'), (700, 'normal', 'plex/IBMPlexSans-Bold.ttf'),
       (400, 'italic', 'plex/IBMPlexSans-Italic.ttf'), (700, 'italic', 'plex/IBMPlexSans-BoldItalic.ttf')], 'licences/IBMPlexSans-OFL.txt', ['plex-sans'])
static('plex-mono', 'IBM Plex Mono', [(400, 'normal', 'ibmplexmono/IBMPlexMono-Regular.ttf'),
(600, 'normal', 'ibmplexmono/IBMPlexMono-SemiBold.ttf'), (700, 'normal', 'ibmplexmono/IBMPlexMono-Bold.ttf'),
       (400, 'italic', 'ibmplexmono/IBMPlexMono-Italic.ttf'), (700, 'italic', 'ibmplexmono/IBMPlexMono-BoldItalic.ttf')], 'licences/IBMPlexMono-OFL.txt', ['plex-mono'])
static('dejavu', 'DejaVu Sans', [(400, 'normal', 'dejavu/DejaVuSans.ttf'), (700, 'normal', 'dejavu/DejaVuSans-Bold.ttf'),
       (400, 'italic', 'dejavu/DejaVuSans-Oblique.ttf'), (700, 'italic', 'dejavu/DejaVuSans-BoldOblique.ttf')], 'licences/DejaVu-LICENCE.txt', ['dejavu'],
       licence='Bitstream Vera Fonts Copyright, domaine public pour les ajouts DejaVu')

fonts = {}
for fam in families:
    for i in fam['ids']:
        fonts[i] = fam['family']
manifest = {
    'description': 'Manifeste unique des polices de labelstudio (CONTRAT.md § i.3). fonts : une entrée par famille livrée (id, famille CSS, fichiers de fonts/ttf par graisse et style). aliases : identifiant de police du modèle (style.font) vers id de famille. Une graisse absente est ramenée à la plus proche (weightFallback).',
    'fonts': [{k: v for k, v in f.items() if k != 'ids'} for f in families],
    'aliases': {i: f['id'] for f in families for i in f['ids']},
    'weightFallback': 'graisse livrée la plus proche ; à égalité, la plus grasse au-dessus de 500, la plus maigre en dessous',
}
with open(os.path.join(OUT, 'fonts.json'), 'w', encoding='utf-8') as fh:
    json.dump(manifest, fh, ensure_ascii=False, indent=2)
print('ok', sum(len(f['files']) for f in families), 'fichiers')

# Recopie du manifeste dans print/render.js (entre FONTS:BEGIN et FONTS:END) : wkhtmltopdf ne peut pas lire
# fonts.json depuis le document, et la page hôte charge render.js tel quel.
faces = {}
for fam in families:
    e = {'n': sorted({f['weight'] for f in fam['files'] if f['style'] == 'normal'}),
         'i': sorted({f['weight'] for f in fam['files'] if f['style'] == 'italic'}),
         'files': {f"{f['weight']}{f['style'][0]}": f['file'] for f in fam['files']}}
    faces[fam['family']] = e
render = os.path.join(os.path.dirname(os.path.abspath(OUT)), 'print', 'render.js')
if os.path.exists(render):
    src = open(render, encoding='utf-8').read()
    a = src.index('/* FONTS:BEGIN')
    a = src.index('\n', a) + 1
    b = src.index('  /* FONTS:END */')
    block = '  var FONT_IDS = ' + json.dumps(fonts, ensure_ascii=False) + ';\n  var FONT_FACES = ' + json.dumps(faces, ensure_ascii=False) + ';\n'
    open(render, 'w', encoding='utf-8').write(src[:a] + block + src[b:])
    print('render.js mis à jour')
