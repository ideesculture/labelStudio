// Print session shared by the print screen and the tablet screen. Its settings are not saved in the template
import { ref, computed, watch } from 'vue'
import { context } from '../router'
import { navigateTo, closeApp } from '../lib/host'
import { apiMode } from '../lib/api'
import { computeLayout, pageCount, labelCount, browserTooOld } from '../lib/engine'
import { loadRecords, selection } from '../lib/selection'
import { printLabels, engineFor } from '../lib/printing'
import { toast } from '../toast'
import { reportError } from '../errors'
import { t, tn } from '../lib/i18n'

/** Storage key: id of the last template used for printing. */
export const LS_LAST = 'labelstudio.print.last'

/**
 * o.template, o.entry: computed template and library entry, null before the choice or (entry) for a file
 * o.fromFile: computed; o.device: 'desktop' or 'tablet'; o.resetCopies: back to 1 when the template changes
 * o.failMessage, o.where: for reportError
 * o.serverWhenBlocked: a browser too old to print gets the PDF of the server instead of a disabled button
 */
export function usePrintSession(o) {
  const tpl = o.template
  const ctx = computed(() => context())
  const allRecs = computed(() => ctx.value.records)

  // Values for the chosen template (plugin), then its type restriction
  watch(tpl, (tp) => { if (tp) loadRecords(tp) }, { immediate: true })
  const recs = computed(() => {
    const types = tpl.value?.types
    return apiMode && types?.length ? allRecs.value.filter((r) => types.includes(r._type)) : allRecs.value
  })
  const otherType = computed(() => allRecs.value.length - recs.value.length)
  // The values depend on the template: before its choice, the number comes from the selection
  const shownCount = computed(() => (apiMode && !tpl.value ? selection.count : recs.value.length))

  // Deleted or not readable records. The two counts never overlap: the second reading only covers the readable ones
  const unavailable = computed(() => (apiMode ? selection.denied + selection.missing : 0))
  // Not readable by the user: printed empty
  const unreadableFields = computed(() => {
    if (!apiMode || !tpl.value) return []
    const defs = tpl.value.fields
    return Object.keys(selection.fieldErrors).map((key) => defs[key]?.label || key)
  })

  const copies = ref(1)
  const started = ref(false)
  const start = ref(0)
  const paper = ref(null)
  // PDF whose new tab the browser blocked: offered as a link
  const blockedUrl = ref(null)
  watch(tpl, (tp) => {
    if (o.resetCopies) copies.value = 1
    started.value = false
    start.value = 0
    paper.value = tp?.sheet.paper || null
    blockedUrl.value = null
  })

  const sheet = computed(() => {
    const tp = tpl.value
    if (!tp) return null
    return {
      ...tp.sheet,
      paper: tp.sheet.allowPaperChange && paper.value ? paper.value : tp.sheet.paper,
      copies: copies.value,
      start: started.value ? start.value : 0,
      fill: 'successive',
      records: null,
    }
  })
  const layout = computed(() => (tpl.value ? computeLayout(sheet.value, tpl.value.label) : null))
  // Without building the pages: the pagination stops at 200
  const totalPages = computed(() => (tpl.value ? pageCount(tpl.value, sheet.value, recs.value) : 0))
  const total = computed(() => (tpl.value ? labelCount(layout.value, sheet.value, recs.value) : 0))

  // Browser printing (singlePageEngine = browser) in a browser too old for it: printing disabled, or done by the server
  // with o.serverWhenBlocked; the PDF download stays available
  const browserBlocked = computed(() => (tpl.value && engineFor(totalPages.value) === 'browser' ? browserTooOld() : null))
  const viaServer = computed(() => !!(o.serverWhenBlocked && browserBlocked.value))

  // '' when idle, otherwise 'print' or 'pdf' (download)
  const busy = ref('')
  // last state of the server job, null before its creation and on the browser path
  const progress = ref(null)
  // true from the click on “Cancel” until the server has answered
  const cancelling = ref(false)
  let controller = null

  // PDF of the server; browser in the demo, or for a single sheet with singlePageEngine = browser
  async function run(download = false) {
    // same conditions as the buttons, for Ctrl+P
    if (!total.value || busy.value || selection.loading || selection.recordsError || (!download && browserBlocked.value && !viaServer.value)) return
    busy.value = download ? 'pdf' : 'print'
    progress.value = null
    blockedUrl.value = null
    cancelling.value = false
    controller = new AbortController()
    const entry = o.entry.value
    try {
      const res = await printLabels({
        template: tpl.value, templateId: entry?.serverId ?? null, revision: entry?.revision ?? null,
        sheet: sheet.value, records: recs.value, table: ctx.value.table, sel: ctx.value.sel ?? null,
        context: o.fromFile.value ? 'file' : ctx.value.kind, device: o.device, download,
        engine: viaServer.value ? 'server' : undefined,
        onProgress: (job) => { progress.value = job }, signal: controller.signal,
      })
      if (res.blockedUrl) blockedUrl.value = res.blockedUrl
      else if (res.engine === 'server') toast(t('PDF ready: {labels}, {pages}', { labels: nLabels(res.labels), pages: nPages(res.pages) }))
    } catch (err) {
      if (err?.code === 'CANCELLED') toast(t('Printing cancelled.'))
      // not confirmed by the server: not shown as a cancelled print
      else if (err?.code === 'CANCEL_UNCONFIRMED') toast(err.message, 'error')
      // nothing was started, nothing to log
      else if (err?.code === 'BROWSER_TOO_OLD') toast(err.message, 'error')
      else reportError(err, o.failMessage, o.where)
    } finally {
      busy.value = ''
      progress.value = null
      cancelling.value = false
      controller = null
    }
  }
  const canCancel = computed(() => !!busy.value && !!progress.value && ['queued', 'running'].includes(progress.value.status))
  function cancel() {
    if (!controller || cancelling.value) return
    cancelling.value = true
    controller.abort()
  }
  const busyLabel = computed(() => {
    const j = progress.value
    if (!j) return t('Preparing…')
    if (j.status === 'queued') return j.queuePosition ? t('Queued ({n})…', { n: j.queuePosition }) : t('Queued…')
    return t('Producing the PDF… {n}%', { n: j.progress || 0 })
  })

  // Back to the record, the set or the results; nothing to go back to in the demo
  function goBack() {
    if (!apiMode) return
    if (ctx.value.returnUrl) navigateTo(ctx.value.returnUrl)
    else closeApp()
  }

  const nLabels = (n) => tn('{n} label', '{n} labels', n)
  const nPages = (n) => tn('{n} page', '{n} pages', n)
  const nSheets = (n) => tn('{n} sheet', '{n} sheets', n)
  const nRecords = (n) => (ctx.value.kind === 'set' ? tn('{n} record', '{n} records', n) : tn('{n} result', '{n} results', n))

  return {
    ctx, recs, otherType, shownCount, unavailable, unreadableFields,
    copies, started, start, paper, blockedUrl, sheet, layout, totalPages, total,
    busy, busyLabel, run, canCancel, cancel, cancelling, goBack, browserBlocked,
    nLabels, nSheets, nRecords,
  }
}
