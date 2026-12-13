// Access to the plugin's shared rendering engine (print/render.js, CONTRAT.md § i.3).
// The same file is used for the editor preview, the print screen and the wkhtmltopdf PDF:
// it is not rewritten here, it is loaded as is (global script LabelStudioPrint).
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

/**
 * Loads the engine (startup.js). The plugin host page already loads print/qrcode.js and print/render.js
 * (LsAssets): they are kept. Otherwise (development, demo), the copy bundled with the application is loaded.
 */
export function initEngine() {
  if (window.LabelStudioPrint) return
  if (!window.qrcode) loadScript(qrSource, 'ls-qrcode')
  loadScript(renderSource, 'ls-render')
}

/** Global object of the engine (LabelStudioPrint), once loaded by the host page or by initEngine. */
export const lsp = () => window.LabelStudioPrint

/** True once the plugin fonts are loaded (text is measured with them). */
export const fontsReady = ref(false)
/** Incremented on every font change: cached renderings must be redone. */
export const fontsEpoch = ref(0)

let fontBase = null
// Longest wait for the fonts: past it, text is measured with whatever has loaded
const FONTS_TIMEOUT_MS = 8000

/** Font base URL: the plugin's (LABELSTUDIO_BOOT.assetsBase) or the mock-up's. */
export function defaultFontBase() {
  const boot = window.LABELSTUDIO_BOOT
  if (boot && boot.fontsBase) return boot.fontsBase.replace(/\/?$/, '/')
  return import.meta.env.BASE_URL + 'fonts/ttf/'
}

/** Declares all the shipped fonts and waits for them to load (FONTS_TIMEOUT_MS at most). */
export function initFonts(base = defaultFontBase()) {
  if (fontBase === base) return
  fontBase = base
  lsp().injectFontFaces(base, [])
  const faces = []
  for (const fam of Object.keys(lsp().fontFaces)) {
    for (const key of Object.keys(lsp().fontFaces[fam].files)) {
      faces.push({ family: fam, weight: parseInt(key, 10), style: key.endsWith('i') ? 'italic' : 'normal' })
    }
  }
  lsp().whenFontsReady(faces, (err) => {
    if (err) console.warn('labelstudio: fonts', err.code, err.message)
    lsp().clearCache()
    fontsReady.value = true
    fontsEpoch.value++
  }, FONTS_TIMEOUT_MS)
}

// Records kept by the sheet (sheet.records: indices, or null for all of them)
export function selectedRecordIds(sheet, records) {
  const all = records.map((_, i) => i)
  if (!Array.isArray(sheet.records)) return all
  return sheet.records.filter((i) => i >= 0 && i < records.length)
}

/** Grid of a sheet: LabelStudioPrint.layout (the label format is kept in layout.label). */
export function computeLayout(sheet, label) {
  return { ...lsp().layout({ label }, sheet), label }
}

/** Pages of a sheet: LabelStudioPrint.paginate; cell.rec = rank in records (all the records). */
export function paginate(layout, sheet, records, maxPages = 200) {
  const ids = selectedRecordIds(sheet, records)
  const pages = lsp().paginate({ template: { label: layout.label }, sheet, records: ids }, { maxPages })
  for (const pg of pages) for (const c of pg.cells) if (c.rec !== null) c.rec = ids[c.rec]
  return pages
}

/** Number of pages, without building the cells. */
export function pageCount(template, sheet, records) {
  return lsp().pageCount({ template, sheet, records: selectedRecordIds(sheet, records) })
}

/**
 * Number of labels printed, without building the pages (same rules as LabelStudioPrint.paginate,
 * whose page limit makes the pages unsuitable for totals).
 */
export function labelCount(layout, sheet, records) {
  const per = layout.perPage
  const n = selectedRecordIds(sheet, records).length
  if (!per || !n) return 0
  if (sheet.fill === 'page') return n * per - Math.min(Math.max(0, Math.round(sheet.start) || 0), per)
  return n * Math.max(1, Math.round(sheet.copies) || 1)
}
