<script setup>
import { computed } from 'vue'
import { state, records, printSheet } from '../../store'
import { PAPERS } from '../../data/presets'
import { computeLayout, paginate, selectedRecordIds, browserTooOld } from '../../lib/engine'
import { engineFor } from '../../lib/printing'
import { recordTitle } from '../../lib/fields'
import { describeDemoRecord } from '../../data/demo'
import { fmt, round } from '../../lib/units'
import Icon from '../Icon.vue'
import NumField from '../NumField.vue'
import Segmented from '../Segmented.vue'
import Check from '../Check.vue'
import Section from '../Section.vue'
import TextSlots from '../TextSlots.vue'
import { t, tn } from '../../lib/i18n'

const sheet = computed(() => state.template.sheet)
const label = computed(() => state.template.label)
const layout = computed(() => computeLayout(sheet.value, label.value))
const pages = computed(() => paginate(layout.value, sheet.value, records))
const total = computed(() => pages.value.reduce((a, p) => a + p.count, 0))
const ids = computed(() => selectedRecordIds(sheet.value, records))
// Test sheet that the browser would print but is too old for (plugin): printed as a PDF by the server instead
// (printSheet), said here before the click
const browserBlocked = computed(() => (engineFor(pages.value.length) === 'browser' ? browserTooOld() : null))
// Demo records: identifier and summary of their fields
const demoLines = computed(() => records.map(describeDemoRecord))

const PAPER_OPTS = [...PAPERS.map((p) => ({ value: p.id, label: p.id })), { value: 'custom', label: t('Custom') }]
const ORIENT = [
  { value: 'portrait', label: t('Portrait'), icon: 'portrait' },
  { value: 'landscape', label: t('Landscape'), icon: 'landscape' },
]
const FILL = [
  { value: 'successive', label: t('In sequence'), title: t('Records one after another, each repeated by the number of copies') },
  { value: 'page', label: t('One sheet per record'), title: t('Each record fills a whole sheet') },
]

function setForce(v) {
  if (v) { sheet.value.cols = Math.max(1, layout.value.cols); sheet.value.rows = Math.max(1, layout.value.rows) }
  sheet.value.force = v
}
function centerOnPage() {
  const paper = layout.value.paper
  const m = sheet.value.margins
  const cw = layout.value.usedW
  const ch = layout.value.usedH
  m.left = m.right = round(Math.max(0, (paper.w - cw) / 2))
  m.top = m.bottom = round(Math.max(0, (paper.h - ch) / 2))
}
function toggleRec(i) {
  const cur = new Set(ids.value)
  if (cur.has(i)) cur.delete(i); else cur.add(i)
  const arr = records.map((_, k) => k).filter((k) => cur.has(k))
  sheet.value.records = arr.length === records.length ? null : arr
}
function setAll(on) { sheet.value.records = on ? null : [] }

const overflowText = computed(() => {
  if (layout.value.outsidePaper) return t('Some labels fall outside the paper (in red in the preview).')
  if (layout.value.overflowX && layout.value.overflowY) return t('The grid overflows the margins in width and in height.')
  return layout.value.overflowX ? t('The grid overflows the margins in width.') : t('The grid overflows the margins in height.')
})
const footprint = computed(() => {
  const vars = { w: fmt(layout.value.usedW, 1), h: fmt(layout.value.usedH, 1), aw: fmt(layout.value.availW, 1), ah: fmt(layout.value.availH, 1) }
  return sheet.value.force ? t('Footprint {w} × {h} mm of {aw} × {ah} mm usable', vars)
    : t('Footprint {w} × {h} mm of {aw} × {ah} mm usable · computed automatically', vars)
})
// Totals: the numbers in bold, placed by the translated sentences ({count})
const labelsText = computed(() => tn('{count} label', '{count} labels', total.value))
const sheetsText = computed(() => tn('{count} sheet', '{count} sheets', pages.value.length))
</script>

<template>
  <div>
    <Section :title="t('Paper')">
      <Segmented v-model="sheet.paper" :options="PAPER_OPTS" stretch />
      <div v-if="sheet.paper === 'custom'" class="g2">
        <NumField v-model="sheet.custom.w" :label="t('W')" unit="mm" :step="1" :min="20" :max="1000" :title="t('Paper width')" />
        <NumField v-model="sheet.custom.h" :label="t('H')" unit="mm" :step="1" :min="20" :max="1000" :title="t('Paper height')" />
      </div>
      <Segmented v-model="sheet.orientation" :options="ORIENT" stretch />
      <Check v-model="sheet.allowPaperChange" :title="t('The “Print labels” screen will then offer A5, A4 or A3')">{{ t('Allow choosing the paper when printing') }}</Check>
    </Section>

    <Section :title="t('Sheet margins')">
      <div class="g2">
        <NumField v-model="sheet.margins.top" :label="t('Top')" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="sheet.margins.bottom" :label="t('Bottom')" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="sheet.margins.left" :label="t('Left')" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="sheet.margins.right" :label="t('Right')" unit="mm" :step="0.5" :min="0" />
      </div>
      <button class="btn ghost small" :title="t('Even out the margins to centre the grid of labels')" @click="centerOnPage">
        <Icon name="center" :size="14" /> {{ t('Centre the grid on the page') }}
      </button>
    </Section>

    <Section :title="t('Spacing')">
      <div class="g2">
        <NumField v-model="sheet.gap.h" :label="t('Horiz.')" unit="mm" :step="0.5" :min="0" :title="t('Space between columns')" />
        <NumField v-model="sheet.gap.v" :label="t('Vert.')" unit="mm" :step="0.5" :min="0" :title="t('Space between rows')" />
      </div>
    </Section>

    <Section :title="t('Grid')">
      <Check :model-value="sheet.force" @update:model-value="setForce">{{ t('Force the number of columns and rows') }}</Check>
      <div class="g2">
        <NumField :model-value="sheet.force ? sheet.cols : layout.autoCols" :label="t('Cols')" :step="1" :min="1" :max="50" :decimals="0"
          :disabled="!sheet.force" @update:model-value="sheet.cols = $event" />
        <NumField :model-value="sheet.force ? sheet.rows : layout.autoRows" :label="t('Rows')" :step="1" :min="1" :max="100" :decimals="0"
          :disabled="!sheet.force" @update:model-value="sheet.rows = $event" />
      </div>
      <div class="summary">
        <div class="big">{{ layout.cols }} × {{ layout.rows }} <span>{{ t('= {n} labels per sheet', { n: layout.perPage }) }}</span></div>
        <div class="hint">{{ footprint }}</div>
      </div>
      <div v-if="layout.overflowX || layout.overflowY || layout.outsidePaper" class="note warn">
        <Icon name="warning" :size="14" />
        <span>{{ overflowText }} {{ t('Reduce the grid, the margins or the spacing.') }}</span>
      </div>
      <div v-else-if="!layout.perPage" class="note warn">
        <Icon name="warning" :size="14" /><span>{{ t('No label fits in the usable area.') }}</span>
      </div>
    </Section>

    <Section :title="t('Fill order')">
      <Segmented v-model="sheet.fill" :options="FILL" stretch />
      <div class="g2">
        <NumField v-model="sheet.copies" :label="t('Copies')" :step="1" :min="1" :max="999" :decimals="0"
          :disabled="sheet.fill === 'page'" :title="t('Number of labels per record')" />
        <NumField :model-value="sheet.start + 1" :label="t('1st cell')" :step="1" :min="1" :max="Math.max(1, layout.perPage)" :decimals="0"
          :title="t('First free cell on a partly used sheet')" @update:model-value="sheet.start = $event - 1" />
      </div>
      <p class="hint">{{ t('Partly used sheet: enter the first free cell, or click a cell in the preview of sheet 1. The cells before it are left blank.') }}</p>
    </Section>

    <Section :title="t('Records ({n}/{total})', { n: ids.length, total: records.length })">
      <div class="row">
        <button class="btn ghost small" @click="setAll(true)">{{ t('Select all') }}</button>
        <button class="btn ghost small" @click="setAll(false)">{{ t('Select none') }}</button>
      </div>
      <ul class="recs">
        <li v-for="(r, i) in records" :key="i">
          <label class="rec">
            <input type="checkbox" :checked="ids.includes(i)" @change="toggleRec(i)" />
            <span class="rnum">{{ i + 1 }}</span>
            <span class="rtxt" :title="recordTitle(r)">
              <span v-if="demoLines[i]" class="rid">{{ demoLines[i].id }}</span>
              <span class="hint">{{ demoLines[i] ? demoLines[i].summary : recordTitle(r) }}</span>
            </span>
          </label>
        </li>
      </ul>
    </Section>

    <div class="print-box">
      <div class="totals">
        <TextSlots :text="t('{labels} on {sheets}')">
          <template #labels><TextSlots :text="labelsText"><template #count><strong>{{ total }}</strong></template></TextSlots></template>
          <template #sheets><TextSlots :text="sheetsText"><template #count><strong>{{ pages.length }}</strong></template></TextSlots></template>
        </TextSlots>
      </div>
      <p v-if="browserBlocked" class="note browser-old" role="status">{{ browserBlocked }}</p>
      <button class="btn primary" :disabled="!total" @click="printSheet"><Icon name="print" :size="15" /> {{ t('Print the sheet') }}</button>
      <p class="hint">{{ browserBlocked ? t('The PDF opens in a new tab: print it at 100%, without fit-to-page.') : t('In the print dialog: 100% scale, no margins or headers.') }}</p>
    </div>
  </div>
</template>

<style scoped>
.btn.small { height: 24px; padding: 0 8px; font-size: 11.5px; color: var(--text-2); align-self: flex-start; }
.summary { padding: 8px 10px; background: var(--panel-2); border: 1px solid var(--border); border-radius: var(--radius); display: flex; flex-direction: column; gap: 2px; }
.big { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.big span { font-size: 11.5px; font-weight: 500; color: var(--text-2); }
.recs { list-style: none; margin: 0 -4px; padding: 0; display: flex; flex-direction: column; }
.rec { display: flex; align-items: center; gap: 8px; padding: 4px; border-radius: var(--radius-sm); cursor: pointer; }
.rec:hover { background: var(--panel-2); }
.rec input { accent-color: var(--accent); margin: 0; }
.rnum { flex: none; width: 18px; height: 18px; border-radius: 4px; background: #eef0f3; display: grid; place-items: center; font-size: 10.5px; font-weight: 600; color: var(--text-2); }
.rtxt { min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.rid { font-family: var(--mono); font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rtxt .hint { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.print-box { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.print-box .btn { justify-content: center; height: 32px; }
.totals { color: var(--text-2); }
.totals :deep(strong) { color: var(--text); }
</style>
