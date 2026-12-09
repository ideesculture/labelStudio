// Accès au moteur de rendu commun du plugin (print/render.js, CONTRAT.md § i.3).
// Le même fichier sert à l'aperçu de l'éditeur, à l'écran d'impression et au PDF de wkhtmltopdf :
// il n'est pas réécrit ici, il est chargé tel quel (script global LabelStudioPrint).
import { ref } from 'vue'
import qrSource from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import renderSource from '../../providencePlugin/labelStudio/print/render.js?raw'
import '../../providencePlugin/labelStudio/print/print.css'

function loadScript(code, id) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.id = id
  s.textContent = code
  document.head.appendChild(s)
}

// La page hôte du plugin charge déjà print/qrcode.js et print/render.js (LsAssets) : on les garde.
// Sinon (développement, démonstration), la copie incluse dans l'application est chargée.
if (!window.LabelStudioPrint) {
  if (!window.qrcode) loadScript(qrSource, 'ls-qrcode')
  loadScript(renderSource, 'ls-render')
}

/** Objet global du moteur. */
export const LSP = window.LabelStudioPrint

/** Vrai quand les polices du plugin sont chargées (le texte est mesuré avec elles). */
export const fontsReady = ref(false)
/** Incrémenté à chaque changement de polices : les rendus mis en cache sont à refaire. */
export const fontsEpoch = ref(0)

let fontBase = null

/** Base des polices : celle du plugin (LABELSTUDIO_BOOT.assetsBase) ou celle de la maquette. */
export function defaultFontBase() {
  const boot = window.LABELSTUDIO_BOOT
  if (boot && boot.fontsBase) return boot.fontsBase.replace(/\/?$/, '/')
  return import.meta.env.BASE_URL + 'fonts/ttf/'
}

/** Déclare toutes les polices livrées et attend leur chargement (5 s au plus). */
export function initFonts(base = defaultFontBase()) {
  if (fontBase === base) return
  fontBase = base
  LSP.injectFontFaces(base, [])
  const faces = []
  for (const fam of Object.keys(LSP.fontFaces)) {
    for (const key of Object.keys(LSP.fontFaces[fam].files)) {
      faces.push({ family: fam, weight: parseInt(key, 10), style: key.endsWith('i') ? 'italic' : 'normal' })
    }
  }
  LSP.whenFontsReady(faces, (err) => {
    if (err) console.warn('labelstudio : polices', err.code, err.message)
    LSP.clearCache()
    fontsReady.value = true
    fontsEpoch.value++
  }, 8000)
}

// Fiches retenues par la planche (sheet.records : indices, ou null pour toutes)
export function selectedRecordIds(sheet, records) {
  const all = records.map((_, i) => i)
  if (!Array.isArray(sheet.records)) return all
  return sheet.records.filter((i) => i >= 0 && i < records.length)
}

/** Grille d'une planche : LabelStudioPrint.layout (le gabarit d'étiquette est gardé dans layout.label). */
export function computeLayout(sheet, label) {
  return { ...LSP.layout({ label }, sheet), label }
}

/** Pages d'une planche : LabelStudioPrint.paginate ; cell.rec = rang dans records (toutes les fiches). */
export function paginate(layout, sheet, records, maxPages = 200) {
  const ids = selectedRecordIds(sheet, records)
  const pages = LSP.paginate({ template: { label: layout.label }, sheet, records: ids }, { maxPages })
  for (const pg of pages) for (const c of pg.cells) if (c.rec !== null) c.rec = ids[c.rec]
  return pages
}

/** Nombre de pages sans construire les cases. */
export function pageCount(template, sheet, records) {
  return LSP.pageCount({ template, sheet, records: selectedRecordIds(sheet, records) })
}
