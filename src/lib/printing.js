// Printing (CONTRAT.md § i.7, decision Q13): the PDF is always produced by wkhtmltopdf on the server
// (POST Jobs, followed by GET Job, then JobFile), single sheets included. No PDF is built in the
// browser any more. The setting singlePageEngine = browser keeps browser printing for a
// single sheet; the server-less demo uses it too. Both paths render with render.js.
import { api, apiMode, boot } from './api'
import { lsp, defaultFontBase } from './engine'
import { t, lang } from './i18n'
import { todayText } from './fields'
import printCss from '../../providencePlugin/labelStudio/print/print.css?raw'
import qrSource from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import renderSource from '../../providencePlugin/labelStudio/print/render.js?raw'

/**
 * Following of a server job:
 * - intervalMs: time between two readings;
 * - maxRunMs: longest time a job may stay running (the server stops a PDF after pdfTimeoutSeconds, 1800 s at
 *   most, plus the reading of the records); counted from the first reading that shows it running, and from
 *   zero again if the server puts it back in the queue; past it, the job is cancelled;
 * - maxQueuedMs: safety limit of the wait in the queue, which nothing bounds on the server; past it, the job
 *   is no longer followed but it is NOT cancelled (it keeps its place in the queue);
 * - maxNetworkErrors: network failures tolerated in a row while reading the job;
 * - now: clock of the limits (replaced by the tests).
 */
export const JOB_POLLING = { intervalMs: 1000, maxRunMs: 40 * 60 * 1000, maxQueuedMs: 4 * 60 * 60 * 1000, maxNetworkErrors: 5, now: () => Date.now() }

// Waits ms milliseconds, or less when the signal aborts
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

// Browser printing: longest wait for the hidden frame to render, interval between two checks, and delay before
// the frame is removed once the print dialog is done
const RENDER_TIMEOUT_MS = 30000
const RENDER_POLL_MS = 50
const FRAME_REMOVE_DELAY_MS = 1000

const cancelledError = (job = null) => Object.assign(new Error(t('Printing cancelled.')), { code: 'CANCELLED', job })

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
 * code and job: CANCELLED (signal aborted and cancellation confirmed, or job cancelled on the server),
 * CANCEL_UNCONFIRMED (signal aborted, the server did not answer or the job still runs), TIMEOUT (running for
 * longer than maxRunMs, the job is cancelled), QUEUE_TIMEOUT (queued for longer than maxQueuedMs, no longer
 * followed, not cancelled), or the code of the failed job (already recorded by the server).
 * A job already finished when its cancellation reaches the server ends as any finished job: returned when
 * done (the PDF is delivered), its failure thrown when it failed.
 * A network failure while reading the job is tolerated options.maxNetworkErrors times in a row.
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
  // Start of the current phase: running since, queued since (a job put back in the queue starts again)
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
  // Asks the server to cancel the job; returns the job as the server answers it, or null if it did not answer
  const cancelOnServer = async () => {
    try {
      return (await api.post('JobCancel', { id: job.id })).data || null
    } catch {
      return null
    }
  }
  const failure = (message, code) => Object.assign(new Error(message), { code, job })
  while (job.status === 'queued' || job.status === 'running') {
    if (signal && signal.aborted) {
      const answer = await cancelOnServer()
      // cancelled, or already finished before the cancellation reached the server (done: the PDF is delivered
      // like any finished job; error: its failure is reported): handled after the loop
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
    // after a network failure, the next reading waits longer (2, 4, 8, then 16 intervals)
    await wait(intervalMs * 2 ** Math.min(networkErrors, 4), signal)
    if (signal && signal.aborted) continue
    try {
      job = (await api.get('Job', { id: job.id })).data
      networkErrors = 0
      track()
    } catch (e) {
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
    const full = { v: 1, inputs: {}, today: todayText(), pageRange: { from: 1, to: null }, limits: { maxPages: 2000 }, ...doc, mode: 'screen', fontBase }
    const paper = lsp().paperSize(full.sheet)
    d.open()
    d.write(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title></title></head><body></body></html>`)
    d.title = t('Labels')
    d.close()
    const style = d.createElement('style')
    style.textContent = printCss + `\n@page { size: ${paper.w}mm ${paper.h}mm; margin: 0; }`
    d.head.appendChild(style)
    for (const code of [qrSource, renderSource]) {
      const s = d.createElement('script')
      s.textContent = code
      d.head.appendChild(s)
    }
    const started = Date.now()
    const done = () => { setTimeout(() => frame.remove(), FRAME_REMOVE_DELAY_MS) }
    const poll = () => {
      const r = w.LS_RESULT
      if (!r && Date.now() - started < RENDER_TIMEOUT_MS) { setTimeout(poll, RENDER_POLL_MS); return }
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
 * o: {template, templateId, revision, sheet, records, table, sel, context, device, download, inputs, onProgress, signal}
 * signal (AbortSignal, server path): aborting it cancels the job (error with code CANCELLED).
 * Returns {pages, labels, engine}; server path also {job, blockedUrl}: blockedUrl is the URL of the PDF
 * when the browser blocked its new tab (to offer as a link), otherwise null.
 */
export async function printLabels(o) {
  const pages = lsp().pageCount({ template: o.template, sheet: o.sheet, records: o.records })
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
  const job = await serverJob(req, o.onProgress, o.signal || null)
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
