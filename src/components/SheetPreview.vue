<script setup>
import { ref, computed } from 'vue'
import { state, records } from '../store'
import { computeLayout, paginate } from '../lib/engine'
import { PX_PER_MM as PX, fmt } from '../lib/units'
import { useZoomPan } from '../composables/useZoomPan'
import { t, tn } from '../lib/i18n'
import LabelRender from './LabelRender.vue'
import ViewFooter from './ViewFooter.vue'
import Icon from './Icon.vue'

const vp = ref(null)
// Zoom steps of the sheet preview (lower zooms than the label canvas, whose steps are ZOOM_STEPS)
const STEPS = [0.1, 0.15, 0.2, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.25, 1.5, 2, 3, 4, 6, 8]

const sheet = computed(() => state.template.sheet)
const label = computed(() => state.template.label)
const layout = computed(() => computeLayout(sheet.value, label.value))
const pages = computed(() => paginate(layout.value, sheet.value, records))
const z = computed({ get: () => state.ui.sheetZoom, set: (v) => { state.ui.sheetZoom = v } })
const k = computed(() => PX * z.value)
const paper = computed(() => layout.value.paper)
const total = computed(() => pages.value.reduce((a, p) => a + p.count, 0))
// Rendering many pages at once is costly: show the first ones, the print includes all
const MAX_SHOWN = 12
const shown = computed(() => pages.value.slice(0, MAX_SHOWN))

const { zoomTo, stepZoom, fit, onWheel, startPan, panning, zoomCommands } = useZoomPan({
  viewport: vp,
  zoom: z,
  steps: STEPS,
  // the same fraction of the pages stays under the pointer
  anchor: (v, px, py) => {
    const fx = (v.scrollLeft + px) / v.scrollWidth
    const fy = (v.scrollTop + py) / v.scrollHeight
    return () => {
      v.scrollLeft = fx * v.scrollWidth - px
      v.scrollTop = fy * v.scrollHeight - py
    }
  },
  content: () => ({ w: paper.value.w, h: paper.value.h }),
  fitMargin: { x: 96, y: 110 },
  afterFit: (v) => { v.scrollTop = 0; v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2 },
  panWhen: (e) => state.ui.spaceDown || e.button === 1,
})
// Zoom shortcuts of the editor screen
defineExpose(zoomCommands)
// Panning with the space bar or the middle button
const onDown = (e) => startPan(e)

function setStart(pageIndex, cell) {
  if (pageIndex !== 0 || state.ui.spaceDown) return
  sheet.value.start = sheet.value.start === cell.index ? 0 : cell.index
}

const mm = (v) => v + 'mm'
</script>

<template>
  <div class="sheetview" :class="{ space: state.ui.spaceDown, panning }">
    <div ref="vp" class="viewport scroll" data-space-pan @wheel="onWheel" @pointerdown="onDown">
      <div class="pages">
        <div v-if="!layout.perPage" class="empty">
          <Icon name="warning" :size="18" />
          <div>
            <strong>{{ t('No label fits on the sheet.') }}</strong><br />
            {{ t('Reduce the margins or the spacing, choose a larger paper, or force the grid.') }}
          </div>
        </div>
        <div v-for="(page, pi) in shown" :key="pi" class="page-wrap">
          <div class="page-head">
            <span class="pname">{{ t('Sheet {n}', { n: pi + 1 }) }}<span class="muted"> / {{ pages.length }}</span></span>
            <span class="muted">{{ tn('{n} label', '{n} labels', page.count) }}</span>
          </div>
          <div class="page" :style="{ width: paper.w * k + 'px', height: paper.h * k + 'px' }">
            <div class="scaled" :style="{ transform: `scale(${z})`, width: mm(paper.w), height: mm(paper.h) }">
              <div class="margins" :style="{
                left: mm(sheet.margins.left), top: mm(sheet.margins.top),
                right: mm(sheet.margins.right), bottom: mm(sheet.margins.bottom) }"></div>
              <div v-for="cell in page.cells" :key="cell.index" class="cell"
                :class="{ used: cell.used, blank: !cell.used && cell.rec === null, out: cell.out, first: pi === 0 }"
                :style="{ left: mm(cell.x), top: mm(cell.y), width: mm(label.width), height: mm(label.height), borderRadius: mm(label.radius) }"
                :title="pi === 0 ? (cell.used ? t('Cell already used — click to start here') : t('Click to start printing at this cell')) : ''"
                @click="setStart(pi, cell)">
                <LabelRender v-if="cell.rec !== null" :label="label" :elements="state.template.elements" :images="state.template.images"
                  :fields="state.template.fields" :record="records[cell.rec]" :mode="state.ui.mode" :cut="label.showCut" />
                <span v-else-if="cell.used" class="used-tag">{{ t('used') }}</span>
              </div>
            </div>
          </div>
        </div>
        <div v-if="pages.length > MAX_SHOWN" class="more">
          {{ tn('+ {n} sheet not shown — it will be printed.', '+ {n} sheets not shown — they will be printed.', pages.length - MAX_SHOWN) }}
        </div>
      </div>
    </div>
    <ViewFooter :zoom="z" @zoom="zoomTo" @step="stepZoom" @fit="fit" @actual="zoomTo(1)">
      <span class="info"><strong>{{ layout.cols }} × {{ layout.rows }}</strong> {{ t('per sheet') }}</span>
      <span class="sep"></span>
      <span class="info">{{ tn('{n} label', '{n} labels', total) }} · {{ tn('{n} sheet', '{n} sheets', pages.length) }}</span>
      <span class="sep"></span>
      <span class="info">{{ t('Paper {w} × {h} mm', { w: fmt(paper.w, 1), h: fmt(paper.h, 1) }) }}</span>
      <template v-if="layout.overflowX || layout.overflowY || layout.outsidePaper">
        <span class="sep"></span>
        <span class="warn-chip"><Icon name="warning" :size="13" /> {{ t('Overflow') }}</span>
      </template>
    </ViewFooter>
  </div>
</template>

<style scoped>
.sheetview { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--canvas); }
.viewport { flex: 1; min-height: 0; overflow: auto; }
.space .viewport { cursor: grab; }
.panning .viewport { cursor: grabbing; }
.pages { display: flex; flex-direction: column; align-items: center; gap: 28px; padding: 28px 48px 48px; width: max-content; min-width: 100%; }
.page-wrap { display: flex; flex-direction: column; gap: 6px; }
.page-head { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--text-2); padding: 0 2px; }
.pname { font-weight: 600; color: var(--text); }
.page { position: relative; background: #fff; box-shadow: 0 1px 2px rgba(16,24,40,.08), 0 10px 30px rgba(16,24,40,.12); }
.scaled { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.margins { position: absolute; outline: .25mm dashed rgba(36, 86, 214, .35); pointer-events: none; }
.cell { position: absolute; overflow: hidden; }
.cell.first { cursor: pointer; }
.cell.blank { outline: .2mm dashed #c9ced6; }
.cell.used {
  background: repeating-linear-gradient(-45deg, #eef0f3 0 1.2mm, #f8f9fa 1.2mm 2.4mm);
  outline: .2mm solid #d6dae0;
}
.cell.out { outline: .5mm solid var(--danger) !important; }
.cell.first:hover { outline: .6mm solid var(--accent); z-index: 1; }
.used-tag { position: absolute; inset: 0; display: grid; place-items: center; font: 600 2.6mm Inter, sans-serif; color: #9aa1aa; text-transform: uppercase; letter-spacing: .08em; }
.empty {
  display: flex; gap: 10px; align-items: flex-start; max-width: 460px; margin-top: 40px;
  padding: 14px 16px; border-radius: var(--radius); background: var(--warn-bg); border: 1px solid var(--warn-border); color: var(--warn);
}
.more { color: var(--text-2); font-size: 12px; }
.info { white-space: nowrap; color: var(--text-2); }
.info strong { color: var(--text); }
.warn-chip { display: inline-flex; align-items: center; gap: 4px; color: var(--danger); font-weight: 600; }
.sep { margin: 0 4px; height: 16px; }
</style>
