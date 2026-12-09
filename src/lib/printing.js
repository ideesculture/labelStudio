// Impression (CONTRAT.md § i.7, décision Q13) : le PDF est toujours produit par wkhtmltopdf sur le serveur
// (POST Jobs, suivi par GET Job, puis JobFile), planche seule comprise. Il n'y a plus de PDF fabriqué
// dans le navigateur. Le réglage singlePageEngine = browser garde l'impression par le navigateur pour une
// planche seule ; la démonstration sans serveur l'utilise aussi. Les deux voies rendent avec render.js.
import { api, apiMode, boot } from './api'
import { LSP, defaultFontBase } from './engine'
import { todayFr } from '../data/catalog.js'
import printCss from '../../providencePlugin/labelStudio/print/print.css?raw'
import qrSource from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import renderSource from '../../providencePlugin/labelStudio/print/render.js?raw'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export function singlePageEngine() {
  return (boot && boot.settings && boot.settings.singlePageEngine) || 'server'
}

/** Voie d'impression pour un document de pages pages : 'server' ou 'browser'. */
export function engineFor(pages) {
  if (!apiMode) return 'browser'
  return pages <= 1 && singlePageEngine() === 'browser' ? 'browser' : 'server'
}

/**
 * Travail d'impression sur le serveur. req : JobRequest (openapi.yaml). onProgress(job) à chaque relevé.
 * Renvoie le Job terminé (status done) ou lève une ApiError.
 */
export async function serverJob(req, onProgress = () => {}, signal = null) {
  let { data: job } = await api.post('Jobs', req)
  onProgress(job)
  while (job.status === 'queued' || job.status === 'running') {
    if (signal && signal.aborted) {
      await api.post('JobCancel', { id: job.id }).catch(() => {})
      throw Object.assign(new Error('Impression annulée.'), { code: 'CANCELLED' })
    }
    await sleep(1000)
    job = (await api.get('Job', { id: job.id })).data
    onProgress(job)
  }
  if (job.status !== 'done') {
    const e = job.error || {}
    throw Object.assign(new Error(e.message || 'La production du PDF a échoué.'), { code: e.code || 'ENGINE_FAILED', job })
  }
  return job
}

/** Adresse du PDF d'un travail terminé (inline : ouverture pour impression ; attachment : téléchargement). */
export function jobFileUrl(job, disposition) {
  const base = job.downloadUrl || boot.apiBase.replace(/\/$/, '') + '/JobFile?id=' + encodeURIComponent(job.id)
  return base + (base.includes('?') ? '&' : '?') + 'disposition=' + disposition
}

/** Ouvre ou télécharge le PDF d'un travail terminé. */
export function deliver(job, download) {
  const url = jobFileUrl(job, download ? 'attachment' : 'inline')
  if (download) {
    const a = document.createElement('a')
    a.href = url
    a.download = job.fileName || 'etiquettes.pdf'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } else {
    window.open(url, '_blank', 'noopener')
  }
}

/**
 * Impression par le navigateur : document rendu par render.js (mode screen) dans un cadre caché,
 * puis boîte d'impression du navigateur. doc : PrintDocument sans fontBase ni mode.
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
    d.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title></head><body></body></html>')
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
        reject(Object.assign(new Error((r && r.message) || 'Le rendu des étiquettes a échoué.'), { code: (r && r.code) || 'RENDER' }))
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
 * Imprime ou télécharge les étiquettes de l'écran d'impression.
 * o : {template, templateId, revision, sheet, records, table, sel, context, device, download, inputs, onProgress}
 * Renvoie {pages, labels, engine}.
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
  if (o.purpose !== 'preview') deliver(job, o.download)
  return { pages: job.pages, labels: job.labelsTotal, engine, job }
}

// Fiche plate de l'application vers l'enregistrement d'un PrintDocument
export function toPrintRecord(r) {
  const values = {}
  for (const [k, v] of Object.entries(r || {})) if (k[0] !== '_') values[k] = v
  return { id: r?._id ?? null, type: r?._type ?? null, values }
}
