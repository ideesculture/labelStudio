// Printing (CONTRAT.md § i.7, decision Q13): the PDF is always produced by wkhtmltopdf on the server
// (POST Jobs, followed by GET Job, then JobFile), single sheets included. No PDF is built in the
// browser any more. The setting singlePageEngine = browser keeps browser printing for a
// single sheet; the server-less demo uses it too. Both paths render with render.js.
import { api, apiMode, boot } from './api'
import { LSP, defaultFontBase } from './engine'
import { t, lang } from './i18n'
import { todayFr } from '../data/catalog.js'
import printCss from '../../providencePlugin/labelStudio/print/print.css?raw'
import qrSource from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import renderSource from '../../providencePlugin/labelStudio/print/render.js?raw'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export function singlePageEngine() {
  return (boot && boot.settings && boot.settings.singlePageEngine) || 'server'
}

/** Printing path for a document of `pages` pages: 'server' or 'browser'. */
export function engineFor(pages) {
  if (!apiMode) return 'browser'
  return pages <= 1 && singlePageEngine() === 'browser' ? 'browser' : 'server'
}

/**
 * Print job on the server. req: JobRequest (openapi.yaml). onProgress(job) on every poll.
 * Returns the finished Job (status done). Throws an ApiError when a request fails, or an Error carrying
 * code and job when the job itself failed (already recorded by the server).
 * @param {object} req
 * @param {(job: any) => void} [onProgress]
 * @param {AbortSignal|null} [signal]
 */
export async function serverJob(req, onProgress = () => {}, signal = null) {
  let { data: job } = await api.post('Jobs', req)
  onProgress(job)
  while (job.status === 'queued' || job.status === 'running') {
    if (signal && signal.aborted) {
      await api.post('JobCancel', { id: job.id }).catch(() => {})
      throw Object.assign(new Error(t('Printing cancelled.')), { code: 'CANCELLED' })
    }
    await sleep(1000)
    job = (await api.get('Job', { id: job.id })).data
    onProgress(job)
  }
  if (job.status !== 'done') {
    const e = job.error || {}
    throw Object.assign(new Error(e.message || t('The PDF could not be produced.')), { code: e.code || 'ENGINE_FAILED', job })
  }
  return job
}

/** URL of the PDF of a finished job (inline: opened for printing; attachment: download). */
export function jobFileUrl(job, disposition) {
  const base = job.downloadUrl || boot.apiBase.replace(/\/$/, '') + '/JobFile?id=' + encodeURIComponent(job.id)
  return base + (base.includes('?') ? '&' : '?') + 'disposition=' + disposition
}

/**
 * Opens or downloads the PDF of a finished job. Returns false when the browser blocked the new tab:
 * the job can take several seconds, so the opening is no longer tied to the user's click.
 */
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
  // Without the noopener feature, window.open returns null when the pop-up is blocked, which can then be
  // detected; the link back to this page is cut at once (the URL is the plugin's own JobFile action).
  const w = window.open(url, '_blank')
  if (!w || w.closed) return false
  try { w.opener = null } catch { /* window already out of reach: nothing to cut */ }
  return true
}

/**
 * Browser printing: document rendered by render.js (screen mode) in a hidden frame,
 * then the browser's print dialog. doc: PrintDocument without fontBase or mode.
 */
export function browserPrint(doc) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement('iframe')
    frame.setAttribute('aria-hidden', 'true')
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'
    document.body.appendChild(frame)
    const w = frame.contentWindow
    const d = frame.contentDocument
    const fontBase = new URL(defaultFontBase(), location.href).href
    const full = { v: 1, inputs: {}, today: todayFr(), pageRange: { from: 1, to: null }, limits: { maxPages: 2000 }, ...doc, mode: 'screen', fontBase }
    const P = LSP.paperSize(full.sheet)
    d.open()
    d.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title></title></head><body></body></html>`)
    d.title = t('Labels')
    d.close()
    const style = d.createElement('style')
    style.textContent = printCss + `\n@page { size: ${P.w}mm ${P.h}mm; margin: 0; }`
    d.head.appendChild(style)
    for (const code of [qrSource, renderSource]) {
      const s = d.createElement('script')
      s.textContent = code
      d.head.appendChild(s)
    }
    const started = Date.now()
    const done = () => { setTimeout(() => frame.remove(), 1000) }
    const poll = () => {
      const r = w.LS_RESULT
      if (!r && Date.now() - started < 30000) { setTimeout(poll, 50); return }
      if (!r || !r.ok) {
        done()
        reject(Object.assign(new Error((r && r.message) || t('The labels could not be rendered.')), { code: (r && r.code) || 'RENDER' }))
        return
      }
      w.addEventListener('afterprint', done)
      w.focus()
      w.print()
      resolve({ pages: r.pages, labels: r.labels })
    }
    w.LabelStudioPrint.run(full)
    poll()
  })
}

/**
 * Prints or downloads the labels of the print screen.
 * o: {template, templateId, revision, sheet, records, table, sel, context, device, download, inputs, onProgress}
 * Returns {pages, labels, engine}; server path also {job, blockedUrl}: blockedUrl is the URL of the PDF
 * when the browser blocked its new tab (to offer as a link), otherwise null.
 */
export async function printLabels(o) {
  const pages = LSP.pageCount({ template: o.template, sheet: o.sheet, records: o.records })
  const engine = o.download ? (apiMode ? 'server' : 'browser') : engineFor(pages)
  if (engine === 'browser') {
    const t0 = Date.now()
    const res = await browserPrint({ template: o.template, sheet: o.sheet, records: o.records.map(toPrintRecord), inputs: o.inputs || {} })
    if (apiMode) {
      api.post('Log', { event: 'print.browser', data: {
        templateId: o.templateId ?? null, templateName: o.template.name || '', table: o.table, sel: o.sel ?? null,
        context: o.context, records: o.records.length, labels: res.labels, pages: res.pages,
        copies: Math.max(1, o.sheet.copies || 1), durationMs: Date.now() - t0, device: o.device || 'desktop',
      } }).catch(() => {})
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
  const job = await serverJob(req, o.onProgress)
  const opened = o.purpose === 'preview' || deliver(job, o.download)
  // blockedUrl: PDF to offer as a link the user clicks, when the browser blocked the new tab
  return { pages: job.pages, labels: job.labelsTotal, engine, job, blockedUrl: opened ? null : jobFileUrl(job, 'inline') }
}

// Flat record of the application to the record of a PrintDocument
export function toPrintRecord(r) {
  const values = {}
  for (const [k, v] of Object.entries(r || {})) if (k[0] !== '_') values[k] = v
  return { id: r?._id ?? null, type: r?._type ?? null, values }
}
