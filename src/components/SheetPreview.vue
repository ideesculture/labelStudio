<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { state, records, viewApi } from '../store'
import { computeLayout, paginate } from '../lib/engine'
import { PX_PER_MM as PX, clamp, fmt } from '../lib/units'
import { t, tn } from '../lib/i18n'
import LabelRender from './LabelRender.vue'
import ViewFooter from './ViewFooter.vue'
import Icon from './Icon.vue'

const vp = ref(null)
const STEPS = [0.1, 0.15, 0.2, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.25, 1.5, 2, 3, 4, 6, 8]

const sheet = computed(() => state.template.sheet)
const L = computed(() => state.template.label)
const layout = computed(() => computeLayout(sheet.value, L.value))
const pages = computed(() => paginate(layout.value, sheet.value, records))
const z = computed(() => state.ui.sheetZoom)
const k = computed(() => PX * z.value)
const P = computed(() => layout.value.paper)
const total = computed(() => pages.value.reduce((a, p) => a + p.count, 0))
// Rendering many pages at once is costly: show the first ones, the print includes all
const MAX_SHOWN = 12
const shown = computed(() => pages.value.slice(0, MAX_SHOWN))

onMounted(() => {
  Object.assign(viewApi, { fit, actual: () => zoomTo(1), zoomIn: () => stepZoom(1), zoomOut: () => stepZoom(-1) })
  nextTick(fit)
})
onBeforeUnmount(() => Object.assign(viewApi, { fit: null, actual: null, zoomIn: null, zoomOut: null }))

function zoomTo(nz, cx, cy) {
  nz = clamp(nz, 0.1, 8)
  const v = vp.value
  const r = v.getBoundingClientRect()
  const px = (cx ?? r.left + r.width / 2) - r.left
  const py = (cy ?? r.top + r.height / 2) - r.top
  const fx = (v.scrollLeft + px) / v.scrollWidth
  const fy = (v.scrollTop + py) / v.scrollHeight
  state.ui.sheetZoom = nz
  nextTick(() => {
    v.scrollLeft = fx * v.scrollWidth - px
    v.scrollTop = fy * v.scrollHeight - py
  })
}
function stepZoom(dir) {
  const cur = z.value
  const next = dir > 0 ? STEPS.find((s) => s > cur + 1e-3) : [...STEPS].reverse().find((s) => s < cur - 1e-3)
  zoomTo(next ?? cur)
}
function fit() {
  const v = vp.value
  if (!v) return
  const r = v.getBoundingClientRect()
  const nz = Math.min((r.width - 96) / (P.value.w * PX), (r.height - 110) / (P.value.h * PX))
  state.ui.sheetZoom = Math.round(clamp(nz, 0.1, 8) * 100) / 100
  nextTick(() => { v.scrollTop = 0; v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2 })
}
function onWheel(e) {
  if (!(e.ctrlKey || e.metaKey)) return
  e.preventDefault()
  zoomTo(z.value * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0022)), e.clientX, e.clientY)
}

let pan = null
const panning = ref(false)
function onDown(e) {
  if (!(state.ui.spaceDown || e.button === 1)) return
  e.preventDefault()
  pan = { x: e.clientX, y: e.clientY, sl: vp.value.scrollLeft, st: vp.value.scrollTop }
  panning.value = true
  window.addEventListener('pointermove', panMove)
  window.addEventListener('pointerup', () => { window.removeEventListener('pointermove', panMove); panning.value = false }, { once: true })
}
function panMove(e) {
  vp.value.scrollLeft = pan.sl - (e.clientX - pan.x)
  vp.value.scrollTop = pan.st - (e.clientY - pan.y)
}

function setStart(pageIndex, cell) {
  if (pageIndex !== 0 || state.ui.spaceDown) return
  sheet.value.start = sheet.value.start === cell.index ? 0 : cell.index
}

const mm = (v) => v + 'mm'
</script>

<template>
  <div class="sheetview" :class="{ space: state.ui.spaceDown, panning }">
    <div ref="vp" class="viewport scroll" @wheel="onWheel" @pointerdown="onDown">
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
          <div class="page" :style="{ width: P.w * k + 'px', height: P.h * k + 'px' }">
            <div class="scaled" :style="{ transform: `scale(${z})`, width: mm(P.w), height: mm(P.h) }">
              <div class="margins" :style="{
                left: mm(sheet.margins.left), top: mm(sheet.margins.top),
                right: mm(sheet.margins.right), bottom: mm(sheet.margins.bottom) }"></div>
              <div v-for="cell in page.cells" :key="cell.index" class="cell"
                :class="{ used: cell.used, blank: !cell.used && cell.rec === null, out: cell.out, first: pi === 0 }"
                :style="{ left: mm(cell.x), top: mm(cell.y), width: mm(L.width), height: mm(L.height), borderRadius: mm(L.radius) }"
                :title="pi === 0 ? (cell.used ? t('Cell already used — click to start here') : t('Click to start printing at this cell')) : ''"
                @click="setStart(pi, cell)">
                <LabelRender v-if="cell.rec !== null" :label="L" :elements="state.template.elements"
                  :record="records[cell.rec]" :mode="state.ui.mode" :cut="L.showCut" />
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
      <span class="info">{{ t('Paper {w} × {h} mm', { w: fmt(P.w, 1), h: fmt(P.h, 1) }) }}</span>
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
