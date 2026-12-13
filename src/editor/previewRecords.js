// Preview records of the editor: simulated contexts (demo); with the plugin, the first records of the selection
// or, without a selection, the first readable records of the template's table, read with the fields of the
// current template. Test sheet printed with these records.
import { reactive, watch } from 'vue'
import { state } from './state.js'
import { checkpoint } from './history.js'
import { isFieldKey } from '../lib/template.js'
import { CONTEXTS } from '../data/context.js'
import { printLabels } from '../lib/printing.js'
import { browserTooOld } from '../lib/engine.js'
import { api, apiMode } from '../lib/api.js'
import { selection } from '../lib/selection.js'
import { toast } from '../toast.js'
import { t } from '../lib/i18n.js'

// First records of the selection; without a selection, records of the table
const EDITOR_RECORDS = 20
const EDITOR_SAMPLE = 10

export const records = reactive(apiMode ? [{}] : [...CONTEXTS.set.records, ...CONTEXTS.search.records])

/** Plugin: reads the preview records again whenever the selection, the table or the template fields change. */
export function initPreviewRecords() {
  if (!apiMode) return
  let seq = 0
  watch(() => JSON.stringify([selection.ready, state.template.fields, state.template.table, selection.table, selection.ids.slice(0, EDITOR_RECORDS)]), async () => {
    // the host page's selection must be known first: otherwise the table sample would be read for nothing
    if (!selection.ready) return
    const n = ++seq
    const ids = selection.ids.slice(0, EDITOR_RECORDS)
    const fields = Object.entries(state.template.fields || {}).filter(([k, d]) => isFieldKey(k) && !String(d.template || '').startsWith('demo:'))
      .map(([key, definition]) => ({ key, definition }))
    const table = ids.length ? selection.table : (state.template.table || selection.table || 'ca_objects')
    try {
      // preview: after the actions of the user waiting with it (lib/api.js PRIORITIES)
      const { data } = await api.post('Records', { table, ...(ids.length ? { ids } : { sample: EDITOR_SAMPLE }), fields }, { priority: 'background' })
      if (n !== seq) return
      const list = data.records.map((r) => ({ ...r.values, _id: r.id, _type: r.type, _title: r.title }))
      records.splice(0, records.length, ...(list.length ? list : [{}]))
    } catch {
      // preview without values
      if (n === seq) records.splice(0, records.length, ...(ids.length ? ids.map((id) => ({ _id: id })) : [{}]))
    }
    if (state.ui.record >= records.length) state.ui.record = 0
  }, { immediate: true })
}

// Test sheet of the editor: current template (not saved), preview records.
// PDF made by the server (Q13); printed by the browser in the demo, or with singlePageEngine = browser for a single
// sheet, unless the browser is too old for it (browserTooOld): the PDF of the server then (SheetProps tells it).
export async function printSheet() {
  if (state.ui.printing) return
  checkpoint()
  state.ui.printing = true
  try {
    const tpl = JSON.parse(JSON.stringify(state.template))
    const res = await printLabels({
      template: tpl, templateId: null, sheet: tpl.sheet, records, table: tpl.table || 'ca_objects', sel: null,
      context: 'editor', device: 'desktop', download: false, engine: browserTooOld() ? 'server' : undefined,
    })
    if (res.blockedUrl) toast(t('The browser blocked the new tab.'), 'error', { href: res.blockedUrl, label: t('Open the PDF') })
    else if (res.engine === 'server') toast(t('Test sheet ready: {labels} label(s), {pages} page(s)', { labels: res.labels, pages: res.pages }))
  } catch (err) {
    console.error(err)
    toast(err.message || t('Printing the test sheet failed'), 'error')
  } finally {
    state.ui.printing = false
  }
}
