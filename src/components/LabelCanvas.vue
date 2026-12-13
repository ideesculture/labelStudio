<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import {
  state, records, selectedEls, toggleSelect, addField, addImage, bbox,
} from '../store'
import { PX_PER_MM as PX, round, fmt, pxBox } from '../lib/units'
import { useZoomPan } from '../composables/useZoomPan'
import { usePointerDrag } from '../composables/usePointerDrag'
import { elementName } from '../lib/template'
import { snapTargets, snapMove, snapEdge } from '../lib/snap'
import { resizeBox } from '../lib/resize'
import LabelRender from './LabelRender.vue'
import Ruler from './Ruler.vue'
import SelectionOverlay from './SelectionOverlay.vue'
import ViewFooter from './ViewFooter.vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'

const PAD = 56
// Pointer travel (screen px) before a press on an element or on the background becomes a move or a selection frame
const DRAG_THRESHOLD_PX = 3
// Distance (screen px) within which an alignment guide attracts
const SNAP_DISTANCE_PX = 5
// Smallest spacing (screen px) at which the 10 mm lines and the step lines of the grid are drawn
const GRID_MAJOR_MIN_PX = 8
const GRID_STEP_MIN_PX = 6
// Delay before the view is fitted again after a change of the label size
const REFIT_DELAY_MS = 250

const vp = ref(null)
const layer = ref(null)
const vpSize = ref({ w: 800, h: 600 })
const scroll = ref({ x: 0, y: 0 })
const guides = ref([])
const marquee = ref(null)
const dropping = ref(false)
const hoverId = ref(null)

const label = computed(() => state.template.label)
const els = computed(() => state.template.elements)
const z = computed({ get: () => state.ui.zoom, set: (v) => { state.ui.zoom = v } })
const k = computed(() => PX * z.value) // screen px per mm
const lw = computed(() => label.value.width * k.value)
const lh = computed(() => label.value.height * k.value)
const stageW = computed(() => Math.max(vpSize.value.w, lw.value + PAD * 2))
const stageH = computed(() => Math.max(vpSize.value.h, lh.value + PAD * 2))
const offX = computed(() => Math.round((stageW.value - lw.value) / 2))
const offY = computed(() => Math.round((stageH.value - lh.value) / 2))
const record = computed(() => records[state.ui.record] || records[0])

const selBox = computed(() => bbox(selectedEls.value))
const single = computed(() => (selectedEls.value.length === 1 ? selectedEls.value[0] : null))

// Elements extending beyond the safety margin
const outside = computed(() => {
  const s = label.value.safety
  const W = label.value.width
  const H = label.value.height
  return new Set(els.value.filter((e) => !e.hidden && s > 0 && (
    e.x < s - 0.01 || e.y < s - 0.01 || e.x + e.w > W - s + 0.01 || e.y + e.h > H - s + 0.01
  )).map((e) => e.id))
})

const gridStyle = computed(() => {
  const g = state.ui.grid
  const step = g.step * k.value
  const major = 10 * k.value
  const layers = []
  const sizes = []
  if (major >= GRID_MAJOR_MIN_PX) {
    layers.push('linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)', 'linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)')
    sizes.push(`${major}px ${major}px`, `${major}px ${major}px`)
  }
  if (step >= GRID_STEP_MIN_PX) {
    layers.push('linear-gradient(to right, var(--accent-soft) 1px, transparent 1px)', 'linear-gradient(to bottom, var(--accent-soft) 1px, transparent 1px)')
    sizes.push(`${step}px ${step}px`, `${step}px ${step}px`)
  }
  return { backgroundImage: layers.join(','), backgroundSize: sizes.join(',') }
})

/* ---------- Viewport sizing, scrolling, zoom ---------- */

// The view may be gone when a zoom ends after it (shortcut just before switching to the sheet view)
function onScroll() {
  if (!vp.value) return
  scroll.value = { x: vp.value.scrollLeft, y: vp.value.scrollTop }
}

const { zoomTo, stepZoom, fit, onWheel, startPan, panning, zoomCommands } = useZoomPan({
  viewport: vp,
  zoom: z,
  // the point of the label under the pointer (in mm) stays under the pointer
  anchor: (v, px, py) => {
    const mx = (px + v.scrollLeft - offX.value) / k.value
    const my = (py + v.scrollTop - offY.value) / k.value
    return () => {
      v.scrollLeft = offX.value + mx * k.value - px
      v.scrollTop = offY.value + my * k.value - py
    }
  },
  content: () => ({ w: label.value.width, h: label.value.height }),
  fitMargin: { x: 80, y: 80 },
  afterFit: (v) => {
    v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2
    v.scrollTop = (v.scrollHeight - v.clientHeight) / 2
  },
  onScroll,
  panWhen: (e) => state.ui.spaceDown || e.button === 1,
})
// Zoom shortcuts of the editor screen
defineExpose(zoomCommands)

let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { vpSize.value = { w: e.contentRect.width, h: e.contentRect.height } })
  ro.observe(vp.value)
  const r = vp.value.getBoundingClientRect()
  vpSize.value = { w: r.width, h: r.height }
})
let fitTimer
watch(() => [label.value.width, label.value.height], () => { clearTimeout(fitTimer); fitTimer = setTimeout(fit, REFIT_DELAY_MS) })
// a drag in progress at unmount (view switched by a shortcut…) is ended by usePointerDrag: history resumed
onBeforeUnmount(() => {
  ro?.disconnect()
  clearTimeout(fitTimer)
})

/* ---------- Coordinates & snapping ---------- */

function toMm(e) {
  const r = layer.value.getBoundingClientRect()
  return { x: (e.clientX - r.left) / k.value, y: (e.clientY - r.top) / k.value }
}

// Snapping at the current zoom (a guide attracts within SNAP_DISTANCE_PX screen px) and with the current settings
const snapOptions = () => ({ threshold: SNAP_DISTANCE_PX / k.value, guides: state.ui.smartGuides, grid: state.ui.grid.snap ? state.ui.grid.step : 0 })

/* ---------- Pointer interactions: move, resize, selection frame (usePointerDrag) ---------- */

const pointer = usePointerDrag({
  onMove,
  onRelease(drag) {
    // click without moving on an element of a multiple selection: that element alone is selected
    if (drag.kind === 'move' && !drag.moved && !drag.shift && state.ui.selected.length > 1) {
      state.ui.selected = [drag.el.id]
    }
  },
  onEnd() {
    guides.value = []
    marquee.value = null
  },
})

/* ---------- Keyboard: each element on the label is reachable with Tab; reaching it selects it (unless it is
   already selected), Enter selects it alone (Shift or Ctrl: added to or taken out of the selection). The arrows,
   Delete and the other shortcuts of the editor screen then apply to the selection. ---------- */

// true while the focus is given to an element by the pointer, which has already changed the selection
let pointerFocus = false
function onElFocus(el) {
  if (pointerFocus || state.ui.selected.includes(el.id)) return
  state.ui.selected = [el.id]
  state.ui.panelTab = 'element'
}
function onElEnter(el, e) {
  if (e.shiftKey || e.ctrlKey || e.metaKey) toggleSelect(el.id)
  else state.ui.selected = [el.id]
  state.ui.panelTab = 'element'
}

function onElDown(el, e) {
  if (e.button !== 0) return
  e.stopPropagation()
  // the element takes the focus (the default one is prevented on mousedown: no scrolling of the view to show
  // the whole element), so that the keyboard shortcuts apply after a click as before
  pointerFocus = true
  // focusVisible false: no focus ring after a click, even when the last input came from the keyboard (where
  // the browser supports the option)
  e.currentTarget.focus({ preventScroll: true, focusVisible: false })
  pointerFocus = false
  pointer.end() // a drag whose release was never received is closed first
  if (e.shiftKey || e.ctrlKey || e.metaKey) {
    toggleSelect(el.id)
    if (!state.ui.selected.includes(el.id)) return
  } else if (!state.ui.selected.includes(el.id)) {
    state.ui.selected = [el.id]
  }
  state.ui.panelTab = 'element'
  const moving = selectedEls.value.filter((x) => !x.locked)
  if (!moving.length) return
  pointer.begin({
    kind: 'move', el, p0: toMm(e), moved: false, shift: e.shiftKey,
    starts: moving.map((x) => ({ el: x, x: x.x, y: x.y })),
    bb: bbox(moving),
    targets: snapTargets(label.value, els.value, new Set(moving.map((x) => x.id))),
  }, { pausesHistory: true })
}

function onHandleDown(dir, e) {
  if (e.button !== 0 || !single.value) return
  e.stopPropagation()
  pointer.end()
  const el = single.value
  pointer.begin({
    kind: 'resize', el, dir, p0: toMm(e), r0: { x: el.x, y: el.y, w: el.w, h: el.h },
    targets: snapTargets(label.value, els.value, new Set([el.id])),
  }, { pausesHistory: true })
}

function onBgDown(e) {
  if (e.button !== 0) return
  pointer.end()
  const p = toMm(e)
  if (!(e.shiftKey || e.ctrlKey || e.metaKey)) state.ui.selected = []
  pointer.begin({ kind: 'marquee', p0: p, base: [...state.ui.selected], moved: false })
}

function onMove(drag, e) {
  const p = toMm(e)
  state.ui.cursor = p
  if (drag.kind === 'move') {
    let dx = p.x - drag.p0.x
    let dy = p.y - drag.p0.y
    if (!drag.moved && Math.hypot(dx, dy) * k.value < DRAG_THRESHOLD_PX) return
    drag.moved = true
    if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0 }
    let g = []
    // Alt held: no snapping
    if (!e.altKey) ({ dx, dy, guides: g } = snapMove(drag.bb, dx, dy, drag.targets, snapOptions()))
    for (const s of drag.starts) { s.el.x = round(s.x + dx); s.el.y = round(s.y + dy) }
    guides.value = g
  } else if (drag.kind === 'resize') {
    const o = snapOptions()
    const snap = e.altKey ? null : (v, axis) => snapEdge(v, axis === 'x' ? drag.targets.xs : drag.targets.ys, o)
    const r = resizeBox(drag.r0, drag.dir, p.x - drag.p0.x, p.y - drag.p0.y, { type: drag.el.type, shift: e.shiftKey, snap })
    Object.assign(drag.el, { x: r.x, y: r.y, w: r.w, h: r.h })
    guides.value = r.guides
  } else if (drag.kind === 'marquee') {
    const x = Math.min(drag.p0.x, p.x)
    const y = Math.min(drag.p0.y, p.y)
    const w = Math.abs(p.x - drag.p0.x)
    const h = Math.abs(p.y - drag.p0.y)
    if (!drag.moved && Math.hypot(w, h) * k.value < DRAG_THRESHOLD_PX) return
    drag.moved = true
    marquee.value = { x, y, w, h }
    const hit = els.value.filter((el) => !el.locked && !el.hidden
      && el.x < x + w && el.x + el.w > x && el.y < y + h && el.y + el.h > y).map((el) => el.id)
    state.ui.selected = [...new Set([...drag.base, ...hit])]
  }
}

/* ---------- Panning (space + drag, or middle button): useZoomPan ---------- */

function onDownCapture(e) {
  if (startPan(e)) e.stopPropagation()
}

function onHover(e) {
  if (!layer.value) return
  state.ui.cursor = toMm(e)
}

/* ---------- Drop from the field palette ---------- */

function onDragOver(e) {
  if (!e.dataTransfer.types.includes('text/x-field') && !e.dataTransfer.types.includes('text/x-image')) return
  e.preventDefault()
  e.dataTransfer.dropEffect = 'copy'
  dropping.value = true
  state.ui.cursor = toMm(e)
}
function onDrop(e) {
  dropping.value = false
  const p = toMm(e)
  const img = e.dataTransfer.getData('text/x-image')
  if (img) { e.preventDefault(); addImage(img, p.x, p.y); return }
  const key = e.dataTransfer.getData('text/x-field')
  if (!key) return
  e.preventDefault()
  addField(key, p.x, p.y)
}

// Pointer position for the rulers: read by each ruler itself (a function, not a value), so that a pointer
// move redraws the rulers without rendering the whole canvas again
const cursorX = () => state.ui.cursor?.x ?? null
const cursorY = () => state.ui.cursor?.y ?? null
// Footer coordinates: shown in the slot of ViewFooter, which is the one rendered again
const cursorText = computed(() => {
  const c = state.ui.cursor
  return c ? `X ${fmt(c.x, 1)}  Y ${fmt(c.y, 1)} mm` : '—'
})
const STEP_OPTIONS = [0.5, 1, 2, 5]
</script>

<template>
  <div class="canvas" :class="{ space: state.ui.spaceDown, panning }">
    <div class="corner" :title="t('Units: millimetres')">mm</div>
    <div class="ruler-h">
      <Ruler orient="h" :origin="offX - scroll.x" :scale="k" :length="label.width"
        :sel="selBox ? [selBox.x, selBox.x + selBox.w] : null" :cursor="cursorX" />
    </div>
    <div class="ruler-v">
      <Ruler orient="v" :origin="offY - scroll.y" :scale="k" :length="label.height"
        :sel="selBox ? [selBox.y, selBox.y + selBox.h] : null" :cursor="cursorY" />
    </div>

    <div ref="vp" class="viewport scroll" data-space-pan @scroll="onScroll" @wheel="onWheel" @pointerdown.capture="onDownCapture"
      @pointerdown="onBgDown" @pointermove="onHover" @pointerleave="state.ui.cursor = null"
      @dragover="onDragOver" @dragleave="dropping = false" @drop="onDrop">
      <div class="stage" :style="{ width: stageW + 'px', height: stageH + 'px' }">
        <div ref="layer" class="layer" :class="{ dropping }"
          :style="{ left: offX + 'px', top: offY + 'px', width: lw + 'px', height: lh + 'px' }">
          <div class="paper" :class="{ cut: label.showCut }" :style="{ borderRadius: label.radius * k + 'px' }"></div>
          <div class="scaled" :style="{ transform: `scale(${z})` }">
            <LabelRender :label="label" :elements="els" :images="state.template.images" :fields="state.template.fields" :record="record" :mode="state.ui.mode" />
          </div>
          <div v-if="state.ui.grid.show" class="grid" :style="[gridStyle, { borderRadius: label.radius * k + 'px' }]"></div>
          <div v-if="label.showSafety && label.safety > 0" class="safety"
            :style="{ inset: label.safety * k + 'px', borderRadius: Math.max(0, label.radius - label.safety) * k + 'px' }"></div>

          <!-- hit boxes -->
          <div v-for="el in els" v-show="!el.hidden" :key="el.id" class="hit"
            :class="{ sel: state.ui.selected.includes(el.id), locked: el.locked, warn: outside.has(el.id), hover: hoverId === el.id, thin: el.type === 'line' }"
            :style="pxBox(el, k)" :title="elementName(el, state.template.fields)" tabindex="0" role="button"
            :aria-label="elementName(el, state.template.fields)" :aria-pressed="state.ui.selected.includes(el.id)"
            @pointerdown="onElDown(el, $event)" @mousedown.prevent @focus="onElFocus(el)" @keydown.enter="onElEnter(el, $event)"
            @pointerenter="hoverId = el.id" @pointerleave="hoverId = null"></div>

          <SelectionOverlay :scale="k" :box="selectedEls.length > 1 ? selBox : null"
            :element="single && !single.locked ? single : null" :guides="guides" :marquee="marquee"
            @handle-down="onHandleDown" />
        </div>

        <div v-if="!els.length" class="empty-hint" :style="{ top: offY + lh + 16 + 'px' }">
          <Icon name="cursor" :size="14" /> {{ t('Drag a field from the list on the left to place it on the label') }}
        </div>
      </div>
    </div>

    <ViewFooter class="foot" :zoom="z" @zoom="zoomTo" @step="stepZoom" @fit="fit" @actual="zoomTo(1)">
      <button class="icon-btn sm" :class="{ on: state.ui.grid.show }" :title="t('Show the grid')" :aria-label="t('Show the grid')"
        :aria-pressed="state.ui.grid.show" @click="state.ui.grid.show = !state.ui.grid.show"><Icon name="grid" :size="15" /></button>
      <button class="icon-btn sm" :class="{ on: state.ui.grid.snap }" :title="t('Snap to grid (hold Alt while moving to ignore it)')"
        :aria-label="t('Snap to grid (hold Alt while moving to ignore it)')" :aria-pressed="state.ui.grid.snap"
        @click="state.ui.grid.snap = !state.ui.grid.snap"><Icon name="magnet" :size="15" /></button>
      <select v-model.number="state.ui.grid.step" class="step" :title="t('Grid step')" :aria-label="t('Grid step')">
        <option v-for="s in STEP_OPTIONS" :key="s" :value="s">{{ fmt(s, 1) }} mm</option>
      </select>
      <button class="icon-btn sm" :class="{ on: state.ui.smartGuides }" :title="t('Alignment guides')" :aria-label="t('Alignment guides')"
        :aria-pressed="state.ui.smartGuides" @click="state.ui.smartGuides = !state.ui.smartGuides"><Icon name="guides" :size="15" /></button>
      <span class="sep"></span>
      <span class="coord">{{ cursorText }}</span>
      <template v-if="selBox">
        <span class="sep"></span>
        <span class="coord sel">
          {{ selectedEls.length > 1 ? t('{n} elements · {w} × {h} mm', { n: selectedEls.length, w: fmt(selBox.w, 1), h: fmt(selBox.h, 1) }) : `${fmt(selBox.w, 1)} × ${fmt(selBox.h, 1)} mm` }}
        </span>
      </template>
      <template v-if="outside.size">
        <span class="sep"></span>
        <span class="warn-chip" :title="t('Elements extending beyond the safety margin')">
          <Icon name="warning" :size="13" /> {{ t('{n} outside the margin', { n: outside.size }) }}
        </span>
      </template>
    </ViewFooter>
  </div>
</template>

<style scoped>
.canvas {
  position: relative; flex: 1; min-height: 0;
  display: grid; grid-template-columns: 20px 1fr; grid-template-rows: 20px 1fr auto;
  background: var(--canvas);
}
.corner {
  background: var(--panel-2); border-right: 1px solid #d5d9df; border-bottom: 1px solid #d5d9df;
  font-size: 8.5px; color: var(--text-3); display: grid; place-items: center; font-weight: 600;
}
.ruler-h, .ruler-v { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
.viewport { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.foot { grid-column: 1 / -1; }
.stage { position: relative; }
.space .viewport, .space .hit { cursor: grab !important; }
.panning .viewport, .panning .hit { cursor: grabbing !important; }

.layer { position: absolute; }
.paper {
  position: absolute; inset: 0; background: #fff;
  box-shadow: 0 1px 2px rgba(16,24,40,.08), 0 8px 28px rgba(16,24,40,.10);
}
.paper.cut { outline: 1px solid #9aa1aa; }
.layer.dropping .paper { outline: 2px solid var(--accent); outline-offset: 2px; }
.scaled { position: absolute; left: 0; top: 0; transform-origin: 0 0; pointer-events: none; }
.grid { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.safety { position: absolute; border: 1px dashed rgba(229, 54, 138, .55); pointer-events: none; }

.hit { position: absolute; cursor: move; }
.hit.thin::before { content: ''; position: absolute; left: 0; right: 0; top: -4px; bottom: -4px; }
.hit.hover:not(.sel) { outline: 1px solid var(--accent-line); }
.hit.sel { outline: 1px solid var(--accent); background: rgba(36, 86, 214, .05); }
.hit.warn:not(.sel) { outline: 1px dashed #e08a00; }
.hit.locked { cursor: default; }
/* focus reached with the keyboard: drawn over the selection outline */
.hit:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }

.empty-hint {
  position: absolute; left: 0; right: 0; display: flex; justify-content: center; align-items: center; gap: 6px;
  color: var(--text-2); font-size: 12px; pointer-events: none;
}
.step {
  height: 22px; border: 1px solid transparent; border-radius: var(--radius-sm); background: transparent;
  font-size: 11.5px; color: var(--text-2); padding: 0 2px;
}
.step:hover { border-color: var(--border-strong); }
.coord { font-variant-numeric: tabular-nums; white-space: pre; color: var(--text-2); }
.coord.sel { color: var(--accent); font-weight: 500; }
.warn-chip { display: inline-flex; align-items: center; gap: 4px; color: var(--warn); font-weight: 500; }
</style>
