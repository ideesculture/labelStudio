// Access to the plugin's shared rendering engine (print/render.js, CONTRAT.md § i.3).
// The same file is used for the editor preview, the print screen and the wkhtmltopdf PDF:
// it is not rewritten here, it is loaded as is (global script LabelStudioPrint).
import { ref } from 'vue'
import { PRINT_SOURCES } from '../data/printSources.js'
import { boot } from './api.js'
import { t } from './i18n.js'
import '../../providencePlugin/labelStudio/print/print.css'

// Demo and development only (data/printSources.js): engine bundled as text, run by an inline script
function inlineScript(code, id) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.id = id
  s.textContent = code
  document.head.appendChild(s)
}

/** Absolute URL of a file of the plugin's print directory (LABELSTUDIO_BOOT.printBase, LsAssets/Get/print). */
export function printFileUrl(base, name) {
  return new URL(String(base).replace(/\/?$/, '/') + name, location.href).href
}

/**
 * Loads print/vendor/qrcode.js (unless already there) then print/render.js into a document, by URL from the plugin
 * (no script given as text: allowed by a strict Content Security Policy). Resolves once render.js has run.
 * @param {Document} doc
 * @param {string} base printBase of the start-up data
 */
export function loadPrintScripts(doc, base) {
  const names = doc.defaultView?.qrcode ? ['render.js'] : ['qrcode.js', 'render.js']
  return Promise.all(names.map((name) => new Promise((resolve, reject) => {
    const s = doc.createElement('script')
    s.src = printFileUrl(base, name)
    s.async = false // run in order: render.js uses qrcode
    s.onload = () => resolve(undefined)
    s.onerror = () => reject(new Error(t('The print engine could not be loaded.')))
    doc.head.appendChild(s)
  }))).then(() => undefined)
}

let engineLoad = Promise.resolve()

/**
 * Loads the engine (startup.js). The plugin host page already loads print/qrcode.js and print/render.js
 * (LsAssets): they are kept. Otherwise the plugin loads them by URL (printBase), and the demo and the development
 * server run the copy bundled with the application. engineReady() tells when it is there.
 */
export function initEngine() {
  if (window.LabelStudioPrint) return
  if (boot && boot.printBase) {
    engineLoad = loadPrintScripts(document, boot.printBase)
  } else if (PRINT_SOURCES) {
    if (!window.qrcode) inlineScript(PRINT_SOURCES.qrcode, 'ls-qrcode')
    inlineScript(PRINT_SOURCES.render, 'ls-render')
  }
}

/** Resolves once the engine is loaded (at once when the host page or the bundled copy provided it). */
export const engineReady = () => engineLoad

/** Global object of the engine (LabelStudioPrint), once loaded by the host page or by initEngine. */
export const lsp = () => window.LabelStudioPrint

/** True once the plugin fonts are loaded (text is measured with them). */
export const fontsReady = ref(false)
/** Incremented on every font change: cached renderings must be redone. */
export const fontsEpoch = ref(0)

let fontBase = null
// Longest wait for the fonts: past it, text is measured with whatever has loaded
const FONTS_TIMEOUT_MS = 8000

/** Font base URL: the plugin's (LABELSTUDIO_BOOT.fontsBase) or the mock-up's. */
export function defaultFontBase() {
  if (boot && boot.fontsBase) return boot.fontsBase.replace(/\/?$/, '/')
  return import.meta.env.BASE_URL + 'fonts/ttf/'
}

/**
 * Faces of all the shipped fonts for the window win, built with the FontFace API: unlike the <style> element
 * written by LabelStudioPrint.injectFontFaces, it needs no 'unsafe-inline' in the Content Security Policy (only
 * font-src). Null when the browser has no FontFace API; the faces still have to be added to win.document.fonts.
 * @param {Window} win
 * @param {string} base
 */
export function fontFacesFor(win, base) {
  const FontFaceOf = /** @type {any} */ (win).FontFace
  if (typeof FontFaceOf !== 'function' || !win.document.fonts || typeof win.document.fonts.add !== 'function') return null
  const faces = []
  for (const [family, def] of Object.entries(lsp().fontFaces)) {
    for (const [key, name] of Object.entries(def.files)) {
      const src = 'url("' + String(base + name).replace(/["\\\n]/g, encodeURIComponent) + '") format("truetype")'
      faces.push(new FontFaceOf(family, src, { weight: String(parseInt(key, 10)), style: key.endsWith('i') ? 'italic' : 'normal' }))
    }
  }
  return faces
}

/**
 * Plugin: message when this browser lacks what showing and printing the labels needs under a strict Content
 * Security Policy (constructed style sheets with adoptedStyleSheets, FontFace API); null when it has it, and in the
 * demo (which runs inline copies). Old browsers are not supported: no fallback that would need 'unsafe-inline'.
 * The PDF made by the server does not depend on it.
 * @param {Window} [win]
 */
export function browserTooOld(win = window) {
  if (!(boot && boot.apiBase)) return null
  const w = /** @type {any} */ (win)
  const ok = typeof w.CSSStyleSheet === 'function' && typeof w.CSSStyleSheet.prototype.replaceSync === 'function'
    && typeof w.Document === 'function' && 'adoptedStyleSheets' in w.Document.prototype
    && typeof w.FontFace === 'function' && !!w.document.fonts && typeof w.document.fonts.add === 'function'
  return ok ? null : t('This browser is too old to show and print the labels directly: update it. The PDF made by the server is still available.')
}

let declaredFaces = []

/**
 * Declares all the shipped fonts and waits for them to load (FONTS_TIMEOUT_MS at most). Plugin: FontFace API only;
 * a browser without it gets no fonts here, and is told it is too old only where printing by the browser is offered
 * (see browserTooOld). Demo: the <style> of the engine otherwise.
 */
export function initFonts(base = defaultFontBase()) {
  if (fontBase === base) return
  fontBase = base
  const tooOld = browserTooOld()
  const fontFaces = tooOld ? null : fontFacesFor(window, base)
  if (fontFaces) {
    for (const f of declaredFaces) document.fonts.delete(f)
    for (const f of fontFaces) document.fonts.add(f)
    declaredFaces = fontFaces
  } else if (!tooOld) {
    lsp().injectFontFaces(base, [])
  }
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
