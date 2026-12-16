// With the plugin, wkhtmltopdf makes the PDF on the server (Jobs, Job, JobFile). The browser prints in the demo,
// and single sheets when singlePageEngine = browser. Both paths render with render.js
import { api, apiMode, boot } from './api'
import { lsp, defaultFontBase, fontFacesFor, loadPrintScripts, printFileUrl, browserTooOld } from './engine'
import { t, lang } from './i18n'
import { todayText } from './fields'
import { PRINT_SOURCES } from '../data/printSources.js'

/**
 * maxRunMs: above the server limit (pdfTimeoutSeconds, 1800 s at most), restarted if the job is queued again;
 * past it, the job is cancelled. Past maxQueuedMs, it is only no longer followed and keeps its place.
 * maxNetworkErrors: in a row. now: replaced by the tests.
 */
export const JOB_POLLING = { intervalMs: 1000, maxRunMs: 40 * 60 * 1000, maxQueuedMs: 4 * 60 * 60 * 1000, maxNetworkErrors: 5, now: () => Date.now() }

// Less when the signal aborts
function wait(ms, signal) {
  return new Promise((resolve) => {
    if (signal && signal.aborted) {
      resolve()
      return
    }
    const done = () => {
      clearTimeout(timer)
      if (signal) signal.removeEventListener('abort', done)
      resolve()
    }
    const timer = setTimeout(done, ms)
    if (signal) signal.addEventListener('abort', done)
  })
}

// Hidden frame: longest wait for its rendering, interval between two checks, delay before its removal
const RENDER_TIMEOUT_MS = 30000
const RENDER_POLL_MS = 50
const FRAME_REMOVE_DELAY_MS = 1000
/** Longest wait for the frame, print.css and the engine to load. */
export const FRAME_READY = { timeoutMs: 30000 }

const cancelledError = (job = null) => Object.assign(new Error(t('Printing cancelled.')), { code: 'CANCELLED', job })

export function singlePageEngine() {
  return (boot && boot.settings && boot.settings.singlePageEngine) || 'server'
}

export function engineFor(pages) {
  if (!apiMode) return 'browser'
  return pages <= 1 && singlePageEngine() === 'browser' ? 'browser' : 'server'
}

/**
 * Runs a print job and returns it once done, even when its cancellation came too late.
 * Throws an ApiError, or an Error with job and code: that of the failed job, CANCELLED, CANCEL_UNCONFIRMED,
 * TIMEOUT (job cancelled) or QUEUE_TIMEOUT (not cancelled).
 * @param {object} req
 * @param {(job: any) => void} [onProgress]
 * @param {AbortSignal|null} [signal]
 * @param {Partial<typeof JOB_POLLING>} [options]
 */
export async function serverJob(req, onProgress = () => {}, signal = null, options = {}) {
  const { intervalMs, maxRunMs, maxQueuedMs, maxNetworkErrors, now } = { ...JOB_POLLING, ...options }
  if (signal && signal.aborted) throw cancelledError()
  let { data: job } = await api.post('Jobs', req)
  onProgress(job)
  let networkErrors = 0
  // Start of the current phase: a job put back in the queue starts again
  /** @type {number | null} */
  let runningSince = null
  /** @type {number | null} */
  let queuedSince = null
  const track = () => {
    if (job.status === 'running') {
      if (runningSince === null) runningSince = now()
      queuedSince = null
    } else if (job.status === 'queued') {
      if (queuedSince === null) queuedSince = now()
      runningSince = null
    }
  }
  track()
  // Returns the job as answered by the server, or null without an answer
  const cancelOnServer = async () => {
    try {
      // never waits behind readings
      return (await api.post('JobCancel', { id: job.id }, { priority: 'cancel' })).data || null
    } catch {
      return null
    }
  }
  const failure = (message, code) => Object.assign(new Error(message), { code, job })
  while (job.status === 'queued' || job.status === 'running') {
    if (signal && signal.aborted) {
      const answer = await cancelOnServer()
      // the job may have finished before its cancellation reached the server: handled after the loop
      if (answer && answer.status !== 'queued' && answer.status !== 'running') {
        job = answer
        break
      }
      throw failure(t('The cancellation could not be confirmed: the PDF may still be produced on the server.'), 'CANCEL_UNCONFIRMED')
    }
    if (runningSince !== null && now() - runningSince >= maxRunMs) {
      await cancelOnServer()
      throw failure(t('The PDF took too long to produce: the job was stopped.'), 'TIMEOUT')
    }
    if (queuedSince !== null && now() - queuedSince >= maxQueuedMs) {
      throw failure(t('The print job has been waiting in the server queue for too long: it is no longer followed here.'), 'QUEUE_TIMEOUT')
    }
    // longer after each network failure: 2, 4, 8, then 16 intervals
    await wait(intervalMs * 2 ** Math.min(networkErrors, 4), signal)
    if (signal && signal.aborted) continue
    try {
      // abandoned on abort, so that the cancellation is asked at once (loop start)
      job = (await api.get('Job', { id: job.id }, { signal })).data
      networkErrors = 0
      track()
    } catch (e) {
      if (signal && signal.aborted) continue
      // NETWORK: no answer, or none in time
      if (e?.code !== 'NETWORK' || ++networkErrors > maxNetworkErrors) throw e
      continue
    }
    onProgress(job)
  }
  if (job.status === 'cancelled') throw cancelledError(job)
  if (job.status !== 'done') {
    const e = job.error || {}
    throw Object.assign(new Error(e.message || t('The PDF could not be produced.')), { code: e.code || 'ENGINE_FAILED', job })
  }
  return job
}

/** disposition: 'inline' (opened for printing) or 'attachment' (download). */
export function jobFileUrl(job, disposition) {
  const base = job.downloadUrl || boot.apiBase.replace(/\/$/, '') + '/JobFile?id=' + encodeURIComponent(job.id)
  return base + (base.includes('?') ? '&' : '?') + 'disposition=' + disposition
}

/** Returns false when the browser blocked the new tab, which a click made several seconds ago no longer allows. */
export function deliver(job, download) {
  const url = jobFileUrl(job, download ? 'attachment' : 'inline')
  if (download) {
    const a = document.createElement('a')
    a.href = url
    a.download = job.fileName || t('labels.pdf')
    document.body.appendChild(a)
    a.click()
    a.remove()
    return true
  }
  // Without noopener, which makes window.open return null even when it succeeds; the link back is cut at once
  const w = window.open(url, '_blank')
  if (!w || w.closed) return false
  try { w.opener = null } catch { /* window already out of reach: nothing to cut */ }
  return true
}

// A sheet that cannot be loaded stops the printing
function linkStylesheet(d, href) {
  return new Promise((resolve, reject) => {
    const link = d.createElement('link')
    link.rel = 'stylesheet'
    link.href = href
    link.onload = () => resolve(undefined)
    link.onerror = () => reject(new Error(t('The print engine could not be loaded.')))
    d.head.appendChild(link)
  })
}

// Constructed style sheet: allowed by a strict CSP, unlike a <style> element. Support checked by browserTooOld
function adoptRule(w, rule) {
  const sheet = new w.CSSStyleSheet()
  sheet.replaceSync(rule)
  w.document.adoptedStyleSheets = [...w.document.adoptedStyleSheets, sheet]
}

/**
 * Plugin: files by URL, page size through the CSS object model, fonts through the FontFace API, since a strict CSP
 * forbids injected text. Demo: bundled copies, inline. Resolves the PrintDocument to give to the engine.
 */
export async function prepareFrame(w, full, paper) {
  const d = w.document
  d.documentElement.lang = lang
  d.title = t('Labels')
  const pageRule = `@page { size: ${paper.w}mm ${paper.h}mm; margin: 0; }`
  const printBase = boot && boot.printBase
  if (printBase) {
    await Promise.all([linkStylesheet(d, printFileUrl(printBase, 'print.css')), loadPrintScripts(d, printBase)])
    adoptRule(w, pageRule)
    const faces = fontFacesFor(w, full.fontBase)
    if (!faces) throw new Error(browserTooOld(w) || t('The labels could not be rendered.'))
    for (const f of faces) d.fonts.add(f)
    // fonts declared here: the engine must not write its <style> of @font-face rules
    const { fontBase, ...withoutFontBase } = full
    return withoutFontBase
  }
  if (PRINT_SOURCES) {
    const style = d.createElement('style')
    style.textContent = PRINT_SOURCES.css + '\n' + pageRule
    d.head.appendChild(style)
    for (const code of [PRINT_SOURCES.qrcode, PRINT_SOURCES.render]) {
      const s = d.createElement('script')
      s.textContent = code
      d.head.appendChild(s)
    }
    // demo: the engine writes its @font-face rules (fontBase)
    return full
  }
  throw new Error(t('The print engine could not be loaded.'))
}

/** Hidden frame rendered by render.js (screen mode), then print dialog. doc: without fontBase or mode. */
export function browserPrint(doc) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement('iframe')
    frame.setAttribute('aria-hidden', 'true')
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'
    const fontBase = new URL(defaultFontBase(), location.href).href
    const full = { v: 1, inputs: {}, today: todayText(), pageRange: { from: 1, to: null }, limits: { maxPages: 2000 }, ...doc, mode: 'screen', fontBase }
    const paper = lsp().paperSize(full.sheet)
    let started = 0
    let settled = false
    const done = () => { setTimeout(() => frame.remove(), FRAME_REMOVE_DELAY_MS) }
    const fail = (err) => {
      if (settled) return
      settled = true
      clearTimeout(readyTimer)
      done()
      reject(Object.assign(err instanceof Error ? err : new Error(t('The labels could not be rendered.')), { code: err?.code || 'RENDER' }))
    }
    // never an endless wait
    const readyTimer = setTimeout(() => {
      fail(Object.assign(new Error(t('Printing could not be prepared: reload the page and try again.')), { code: 'FRAME_TIMEOUT' }))
    }, FRAME_READY.timeoutMs)
    const start = () => {
      const w = frame.contentWindow
      prepareFrame(w, full, paper).then((printDoc) => {
        if (settled) return
        clearTimeout(readyTimer)
        started = Date.now()
        const poll = () => {
          const r = w.LS_RESULT
          if (!r && Date.now() - started < RENDER_TIMEOUT_MS) { setTimeout(poll, RENDER_POLL_MS); return }
          if (!r || !r.ok) {
            fail(Object.assign(new Error((r && r.message) || t('The labels could not be rendered.')), { code: (r && r.code) || 'RENDER' }))
            return
          }
          settled = true
          w.addEventListener('afterprint', done)
          w.focus()
          w.print()
          resolve({ pages: r.pages, labels: r.labels })
        }
        w.LabelStudioPrint.run(printDoc)
        poll()
      }, fail)
    }
    // the empty document is used once loaded (no document.write)
    frame.addEventListener('load', start, { once: true })
    frame.src = 'about:blank'
    document.body.appendChild(frame)
  })
}

/**
 * o: {template, templateId, revision, sheet, records, table, sel, context, device, download, inputs, onProgress, signal,
 *   engine}; engine 'server' forces the PDF of the server; aborting signal cancels the job (error code CANCELLED).
 * Returns {pages, labels, engine}, and {job, blockedUrl} from the server: PDF whose new tab the browser blocked, or null.
 */
export async function printLabels(o) {
  const pages = lsp().pageCount({ template: o.template, sheet: o.sheet, records: o.records })
  // 'server' is forced when the browser is too old to print
  const engine = o.download || (o.engine === 'server' && apiMode) ? (apiMode ? 'server' : 'browser') : engineFor(pages)
  if (engine === 'browser') {
    // before anything is prepared
    const tooOld = browserTooOld()
    if (tooOld) throw Object.assign(new Error(tooOld), { code: 'BROWSER_TOO_OLD' })
    const t0 = Date.now()
    const res = await browserPrint({ template: o.template, sheet: o.sheet, records: o.records.map(toPrintRecord), inputs: o.inputs || {} })
    if (apiMode) {
      api.post('Log', { event: 'print.browser', data: {
        templateId: o.templateId ?? null, templateName: o.template.name || '', table: o.table, sel: o.sel ?? null,
        context: o.context, records: o.records.length, labels: res.labels, pages: res.pages,
        copies: Math.max(1, o.sheet.copies || 1), durationMs: Date.now() - t0, device: o.device || 'desktop',
      } }, { priority: 'background' }).catch(() => {})
    }
    return { ...res, engine }
  }
  const req = {
    templateId: o.templateId ?? null,
    table: o.table,
    sel: o.sel ?? null,
    ids: o.records.map((r) => r._id),
    sheet: { copies: o.sheet.copies, start: o.sheet.start, fill: o.sheet.fill, paper: o.sheet.paper, orientation: o.sheet.orientation },
    inputs: o.inputs || {},
    mode: 'filled',
    purpose: o.purpose || 'print',
    device: o.device || 'desktop',
    context: o.context,
  }
  if (o.templateId == null) req.template = o.template
  else if (o.revision != null) req.revision = o.revision
  const job = await serverJob(req, o.onProgress, o.signal || null)
  const opened = o.purpose === 'preview' || deliver(job, o.download)
  // to offer as a link
  return { pages: job.pages, labels: job.labelsTotal, engine, job, blockedUrl: opened ? null : jobFileUrl(job, 'inline') }
}

// Flat record of the application to a PrintDocument record
export function toPrintRecord(r) {
  const values = {}
  for (const [k, v] of Object.entries(r || {})) if (k[0] !== '_') values[k] = v
  return { id: r?._id ?? null, type: r?._type ?? null, values }
}
