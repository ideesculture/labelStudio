// The rendering engine (print/render.js) is shared by the editor preview, the print screen and the wkhtmltopdf PDF
import { ref } from 'vue'
import { PRINT_SOURCES } from '../data/printSources.js'
import { boot } from './api.js'
import { t } from './i18n.js'
import '../../providencePlugin/labelStudio/print/print.css'

// Demo and development only: engine bundled as text
function inlineScript(code, id) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.id = id
  s.textContent = code
  document.head.appendChild(s)
}

/** base: LABELSTUDIO_BOOT.printBase */
export function printFileUrl(base, name) {
  return new URL(String(base).replace(/\/?$/, '/') + name, location.href).href
}

/**
 * Loaded by URL, as a strict Content Security Policy requires. Resolves once render.js has run.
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

/** Keeps the engine loaded by the host page; otherwise loads it by URL (plugin) or runs the bundled copy (demo). */
export function initEngine() {
  if (window.LabelStudioPrint) return
  if (boot && boot.printBase) {
    engineLoad = loadPrintScripts(document, boot.printBase)
  } else if (PRINT_SOURCES) {
    if (!window.qrcode) inlineScript(PRINT_SOURCES.qrcode, 'ls-qrcode')
    inlineScript(PRINT_SOURCES.render, 'ls-render')
  }
}

export const engineReady = () => engineLoad

/** undefined until the engine is loaded; see engineReady */
export const lsp = () => window.LabelStudioPrint

export const fontsReady = ref(false)
/** Incremented on every font change: cached renderings must be redone. */
export const fontsEpoch = ref(0)

let fontBase = null
// Past it, text is measured with whatever has loaded
const FONTS_TIMEOUT_MS = 8000

/** LABELSTUDIO_BOOT.fontsBase, or the fonts of the demo. */
export function defaultFontBase() {
  if (boot && boot.fontsBase) return boot.fontsBase.replace(/\/?$/, '/')
  return import.meta.env.BASE_URL + 'fonts/ttf/'
}

/**
 * FontFace API: unlike a <style> of @font-face rules, it needs no 'unsafe-inline' in the Content Security Policy.
 * Null when the browser lacks it. The faces still have to be added to win.document.fonts.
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
 * Message when the browser lacks what printing needs under a strict CSP (adoptedStyleSheets, FontFace API), else null.
 * No fallback, which would need 'unsafe-inline'; the PDF of the server does not depend on it.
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

/** Waits for the fonts, FONTS_TIMEOUT_MS at most. Plugin: FontFace API only. Demo: the <style> of the engine. */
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

// sheet.records: indices, or null for all of them
export function selectedRecordIds(sheet, records) {
  const all = records.map((_, i) => i)
  if (!Array.isArray(sheet.records)) return all
  return sheet.records.filter((i) => i >= 0 && i < records.length)
}

export function computeLayout(sheet, label) {
  return { ...lsp().layout({ label }, sheet), label }
}

/** cell.rec: index in records (all the records). */
export function paginate(layout, sheet, records, maxPages = 200) {
  const ids = selectedRecordIds(sheet, records)
  const pages = lsp().paginate({ template: { label: layout.label }, sheet, records: ids }, { maxPages })
  for (const pg of pages) for (const c of pg.cells) if (c.rec !== null) c.rec = ids[c.rec]
  return pages
}

export function pageCount(template, sheet, records) {
  return lsp().pageCount({ template, sheet, records: selectedRecordIds(sheet, records) })
}

/** Without paginate, whose page limit would truncate the total. */
export function labelCount(layout, sheet, records) {
  const per = layout.perPage
  const n = selectedRecordIds(sheet, records).length
  if (!per || !n) return 0
  if (sheet.fill === 'page') return n * per - Math.min(Math.max(0, Math.round(sheet.start) || 0), per)
  return n * Math.max(1, Math.round(sheet.copies) || 1)
}
