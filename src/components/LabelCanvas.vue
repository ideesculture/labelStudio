<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import {
  state, records, selectedEls, toggleSelect, addField, addImage, pauseHistory, resumeHistory, viewApi, bbox,
} from '../store'
import { PX_PER_MM as PX, clamp, round, fmt } from '../lib/units'
import { elementName } from '../lib/template'
import LabelRender from './LabelRender.vue'
import Ruler from './Ruler.vue'
import ViewFooter from './ViewFooter.vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'

const RULER = 20
const PAD = 56
const ZMIN = 0.1
const ZMAX = 8
const STEPS = [0.1, 0.125, 0.167, 0.25, 0.333, 0.5, 0.667, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8]

const vp = ref(null)
const layer = ref(null)
const vpSize = ref({ w: 800, h: 600 })
const scroll = ref({ x: 0, y: 0 })
const guides = ref([])
const marquee = ref(null)
const dropping = ref(false)
const panning = ref(false)
const hoverId = ref(null)

const L = computed(() => state.template.label)
const els = computed(() => state.template.elements)
const z = computed(() => state.ui.zoom)
const k = computed(() => PX * z.value) // screen px per mm
const lw = computed(() => L.value.width * k.value)
const lh = computed(() => L.value.height * k.value)
const stageW = computed(() => Math.max(vpSize.value.w, lw.value + PAD * 2))
const stageH = computed(() => Math.max(vpSize.value.h, lh.value + PAD * 2))
const offX = computed(() => Math.round((stageW.value - lw.value) / 2))
const offY = computed(() => Math.round((stageH.value - lh.value) / 2))
const record = computed(() => records[state.ui.record] || records[0])

const selBox = computed(() => bbox(selectedEls.value))
const single = computed(() => (selectedEls.value.length === 1 ? selectedEls.value[0] : null))

const rect = (e) => ({ left: e.x * k.value + 'px', top: e.y * k.value + 'px', width: e.w * k.value + 'px', height: e.h * k.value + 'px' })

// Elements extending beyond the safety margin
const outside = computed(() => {
  const s = L.value.safety
  const W = L.value.width
  const H = L.value.height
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
  if (major >= 8) {
    layers.push('linear-gradient(to right, rgba(36,86,214,.22) 1px, transparent 1px)', 'linear-gradient(to bottom, rgba(36,86,214,.22) 1px, transparent 1px)')
    sizes.push(`${major}px ${major}px`, `${major}px ${major}px`)
  }
  if (step >= 6) {
    layers.push('linear-gradient(to right, rgba(36,86,214,.09) 1px, transparent 1px)', 'linear-gradient(to bottom, rgba(36,86,214,.09) 1px, transparent 1px)')
    sizes.push(`${step}px ${step}px`, `${step}px ${step}px`)
  }
  return { backgroundImage: layers.join(','), backgroundSize: sizes.join(',') }
})

/* ---------- Viewport sizing, scrolling, zoom ---------- */

let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { vpSize.value = { w: e.contentRect.width, h: e.contentRect.height } })
  ro.observe(vp.value)
  const r = vp.value.getBoundingClientRect()
  vpSize.value = { w: r.width, h: r.height }
  Object.assign(viewApi, { fit, actual: () => zoomTo(1), zoomIn: () => stepZoom(1), zoomOut: () => stepZoom(-1) })
  nextTick(fit)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  Object.assign(viewApi, { fit: null, actual: null, zoomIn: null, zoomOut: null })
})

function onScroll() { scroll.value = { x: vp.value.scrollLeft, y: vp.value.scrollTop } }

function zoomTo(nz, cx, cy) {
  nz = clamp(nz, ZMIN, ZMAX)
  const v = vp.value
  const r = v.getBoundingClientRect()
  const px = cx ?? r.left + r.width / 2
  const py = cy ?? r.top + r.height / 2
  const mx = (px - r.left + v.scrollLeft - offX.value) / k.value
  const my = (py - r.top + v.scrollTop - offY.value) / k.value
  state.ui.zoom = nz
  nextTick(() => {
    v.scrollLeft = offX.value + mx * k.value - (px - r.left)
    v.scrollTop = offY.value + my * k.value - (py - r.top)
    onScroll()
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
  const nz = clamp(Math.min((r.width - 80) / (L.value.width * PX), (r.height - 80) / (L.value.height * PX)), ZMIN, ZMAX)
  state.ui.zoom = Math.round(nz * 100) / 100
  nextTick(() => {
    v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2
    v.scrollTop = (v.scrollHeight - v.clientHeight) / 2
    onScroll()
  })
}
let fitTimer
watch(() => [L.value.width, L.value.height], () => { clearTimeout(fitTimer); fitTimer = setTimeout(fit, 250) })

function onWheel(e) {
  if (!(e.ctrlKey || e.metaKey)) return
  e.preventDefault()
  const factor = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0022))
  zoomTo(z.value * factor, e.clientX, e.clientY)
}

/* ---------- Coordinates & snapping ---------- */

function toMm(e) {
  const r = layer.value.getBoundingClientRect()
  return { x: (e.clientX - r.left) / k.value, y: (e.clientY - r.top) / k.value }
}

function snapTargets(exclude) {
  const W = L.value.width
  const H = L.value.height
  const s = L.value.safety
  const xs = [0, W / 2, W]
  const ys = [0, H / 2, H]
  if (s > 0) { xs.push(s, W - s); ys.push(s, H - s) }
  for (const e of els.value) {
    if (exclude.has(e.id) || e.hidden) continue
    xs.push(e.x, e.x + e.w / 2, e.x + e.w)
    ys.push(e.y, e.y + e.h / 2, e.y + e.h)
  }
  return { xs, ys }
}
function bestSnap(refs, targets, thr) {
  let best = null
  for (const r of refs) for (const t of targets) {
    const d = t - r
    if (Math.abs(d) <= thr && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, t }
  }
  return best
}
const gridSnap = (v) => Math.round(v / state.ui.grid.step) * state.ui.grid.step

/* ---------- Pointer interactions ---------- */

let drag = null

function listen() {
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
}
function unlisten() {
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
}

function onElDown(el, e) {
  if (e.button !== 0) return
  e.stopPropagation()
  if (e.shiftKey || e.ctrlKey || e.metaKey) {
    toggleSelect(el.id)
    if (!state.ui.selected.includes(el.id)) return
  } else if (!state.ui.selected.includes(el.id)) {
    state.ui.selected = [el.id]
  }
  state.ui.panelTab = 'element'
  const moving = selectedEls.value.filter((x) => !x.locked)
  if (!moving.length) return
  drag = {
    kind: 'move', el, p0: toMm(e), moved: false, shift: e.shiftKey,
    starts: moving.map((x) => ({ el: x, x: x.x, y: x.y })),
    bb: bbox(moving),
    targets: snapTargets(new Set(moving.map((x) => x.id))),
  }
  pauseHistory()
  listen()
}

function onHandleDown(dir, e) {
  if (e.button !== 0 || !single.value) return
  e.stopPropagation()
  const el = single.value
  drag = { kind: 'resize', el, dir, p0: toMm(e), r0: { x: el.x, y: el.y, w: el.w, h: el.h }, targets: snapTargets(new Set([el.id])) }
  pauseHistory()
  listen()
}

function onBgDown(e) {
  if (e.button !== 0) return
  const p = toMm(e)
  if (!(e.shiftKey || e.ctrlKey || e.metaKey)) state.ui.selected = []
  drag = { kind: 'marquee', p0: p, base: [...state.ui.selected], moved: false }
  listen()
}

function snapAxis(v, axis, alt) {
  if (alt) return { v, g: null }
  const thr = 5 / k.value
  if (state.ui.smartGuides) {
    const s = bestSnap([v], axis === 'x' ? drag.targets.xs : drag.targets.ys, thr)
    if (s) return { v: s.t, g: s.t }
  }
  return { v: state.ui.grid.snap ? gridSnap(v) : v, g: null }
}

function onMove(e) {
  if (!drag) return
  const p = toMm(e)
  state.ui.cursor = p
  if (drag.kind === 'move') {
    let dx = p.x - drag.p0.x
    let dy = p.y - drag.p0.y
    if (!drag.moved && Math.hypot(dx, dy) * k.value < 3) return
    drag.moved = true
    if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0 }
    const bb = drag.bb
    const r = { x: bb.x + dx, y: bb.y + dy }
    const g = []
    if (!e.altKey) {
      const thr = 5 / k.value
      const sx = state.ui.smartGuides ? bestSnap([r.x, r.x + bb.w / 2, r.x + bb.w], drag.targets.xs, thr) : null
      if (sx) { dx += sx.d; g.push({ axis: 'x', pos: sx.t }) } else if (state.ui.grid.snap) dx += gridSnap(r.x) - r.x
      const sy = state.ui.smartGuides ? bestSnap([r.y, r.y + bb.h / 2, r.y + bb.h], drag.targets.ys, thr) : null
      if (sy) { dy += sy.d; g.push({ axis: 'y', pos: sy.t }) } else if (state.ui.grid.snap) dy += gridSnap(r.y) - r.y
    }
    for (const s of drag.starts) { s.el.x = round(s.x + dx); s.el.y = round(s.y + dy) }
    guides.value = g
  } else if (drag.kind === 'resize') {
    const { r0, dir, el } = drag
    const dx = p.x - drag.p0.x
    const dy = p.y - drag.p0.y
    let x1 = r0.x, y1 = r0.y, x2 = r0.x + r0.w, y2 = r0.y + r0.h
    const g = []
    const ap = (res, axis) => { if (res.g != null) g.push({ axis, pos: res.g }); return res.v }
    if (dir.includes('w')) x1 = ap(snapAxis(x1 + dx, 'x', e.altKey), 'x')
    if (dir.includes('e')) x2 = ap(snapAxis(x2 + dx, 'x', e.altKey), 'x')
    if (dir.includes('n')) y1 = ap(snapAxis(y1 + dy, 'y', e.altKey), 'y')
    if (dir.includes('s')) y2 = ap(snapAxis(y2 + dy, 'y', e.altKey), 'y')
    const minW = el.type === 'line' ? 0.2 : 1
    const minH = el.type === 'line' ? 0.2 : 1
    if (x2 - x1 < minW) { if (dir.includes('w')) x1 = x2 - minW; else x2 = x1 + minW }
    if (y2 - y1 < minH) { if (dir.includes('n')) y1 = y2 - minH; else y2 = y1 + minH }
    // Keep proportions: always for QR codes; by default for images (Shift frees them);
    // for other elements only while Shift is held
    const keepRatio = el.type === 'qr' || (el.type === 'image' ? !e.shiftKey : e.shiftKey)
    if (keepRatio && dir.length === 1 && el.type === 'image') {
      const ar = r0.w / r0.h
      if (dir === 'e' || dir === 'w') {
        const nh = (x2 - x1) / ar, cy = r0.y + r0.h / 2
        y1 = cy - nh / 2; y2 = cy + nh / 2
      } else {
        const nw = (y2 - y1) * ar, cx = r0.x + r0.w / 2
        x1 = cx - nw / 2; x2 = cx + nw / 2
      }
    }
    if (keepRatio && dir.length === 2) {
      const ar = r0.w / r0.h
      let nw = x2 - x1
      let nh = y2 - y1
      if (nw / nh > ar) nh = nw / ar; else nw = nh * ar
      if (dir.includes('w')) x1 = x2 - nw; else x2 = x1 + nw
      if (dir.includes('n')) y1 = y2 - nh; else y2 = y1 + nh
    }
    el.x = round(x1); el.y = round(y1); el.w = round(x2 - x1); el.h = round(y2 - y1)
    guides.value = g
  } else if (drag.kind === 'marquee') {
    const x = Math.min(drag.p0.x, p.x)
    const y = Math.min(drag.p0.y, p.y)
    const w = Math.abs(p.x - drag.p0.x)
    const h = Math.abs(p.y - drag.p0.y)
    if (!drag.moved && Math.hypot(w, h) * k.value < 3) return
    drag.moved = true
    marquee.value = { x, y, w, h }
    const hit = els.value.filter((el) => !el.locked && !el.hidden
      && el.x < x + w && el.x + el.w > x && el.y < y + h && el.y + el.h > y).map((el) => el.id)
    state.ui.selected = [...new Set([...drag.base, ...hit])]
  }
}

function onUp() {
  if (!drag) return
  if (drag.kind === 'move' && !drag.moved && !drag.shift && state.ui.selected.length > 1) {
    state.ui.selected = [drag.el.id]
  }
  if (drag.kind !== 'marquee') resumeHistory()
  drag = null
  guides.value = []
  marquee.value = null
  unlisten()
}

/* ---------- Panning (space + drag, or middle button) ---------- */

let pan = null
function onDownCapture(e) {
  if (state.ui.spaceDown || e.button === 1) {
    e.preventDefault()
    e.stopPropagation()
    pan = { x: e.clientX, y: e.clientY, sl: vp.value.scrollLeft, st: vp.value.scrollTop }
    panning.value = true
    window.addEventListener('pointermove', panMove)
    window.addEventListener('pointerup', panEnd, { once: true })
  }
}
function panMove(e) {
  vp.value.scrollLeft = pan.sl - (e.clientX - pan.x)
  vp.value.scrollTop = pan.st - (e.clientY - pan.y)
}
function panEnd() {
  window.removeEventListener('pointermove', panMove)
  panning.value = false
  pan = null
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

const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
const handlePos = (d) => ({
  left: (d.includes('w') ? 0 : d.includes('e') ? 100 : 50) + '%',
  top: (d.includes('n') ? 0 : d.includes('s') ? 100 : 50) + '%',
})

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
      <Ruler orient="h" :origin="offX - scroll.x" :scale="k" :length="L.width"
        :sel="selBox ? [selBox.x, selBox.x + selBox.w] : null" :cursor="state.ui.cursor?.x ?? null" />
    </div>
    <div class="ruler-v">
      <Ruler orient="v" :origin="offY - scroll.y" :scale="k" :length="L.height"
        :sel="selBox ? [selBox.y, selBox.y + selBox.h] : null" :cursor="state.ui.cursor?.y ?? null" />
    </div>

    <div ref="vp" class="viewport scroll" @scroll="onScroll" @wheel="onWheel" @pointerdown.capture="onDownCapture"
      @pointerdown="onBgDown" @pointermove="onHover" @pointerleave="state.ui.cursor = null"
      @dragover="onDragOver" @dragleave="dropping = false" @drop="onDrop">
      <div class="stage" :style="{ width: stageW + 'px', height: stageH + 'px' }">
        <div ref="layer" class="layer" :class="{ dropping }"
          :style="{ left: offX + 'px', top: offY + 'px', width: lw + 'px', height: lh + 'px' }">
          <div class="paper" :class="{ cut: L.showCut }" :style="{ borderRadius: L.radius * k + 'px' }"></div>
          <div class="scaled" :style="{ transform: `scale(${z})` }">
            <LabelRender :label="L" :elements="els" :record="record" :mode="state.ui.mode" />
          </div>
          <div v-if="state.ui.grid.show" class="grid" :style="[gridStyle, { borderRadius: L.radius * k + 'px' }]"></div>
          <div v-if="L.showSafety && L.safety > 0" class="safety"
            :style="{ inset: L.safety * k + 'px', borderRadius: Math.max(0, L.radius - L.safety) * k + 'px' }"></div>

          <!-- hit boxes -->
          <div v-for="el in els" v-show="!el.hidden" :key="el.id" class="hit"
            :class="{ sel: state.ui.selected.includes(el.id), locked: el.locked, warn: outside.has(el.id), hover: hoverId === el.id, thin: el.type === 'line' }"
            :style="rect(el)" :title="elementName(el, state.template.fields)"
            @pointerdown="onElDown(el, $event)" @pointerenter="hoverId = el.id" @pointerleave="hoverId = null"></div>

          <!-- selection -->
          <div v-if="selBox && selectedEls.length > 1" class="multi" :style="rect(selBox)"></div>
          <div v-if="single && !single.locked" class="handles" :style="rect(single)">
            <span v-for="d in HANDLES" :key="d" class="hdl" :class="'hdl-' + d" :style="handlePos(d)"
              @pointerdown="onHandleDown(d, $event)"></span>
            <span class="dim">{{ fmt(single.w, 1) }} × {{ fmt(single.h, 1) }}</span>
          </div>

          <div v-for="(g, i) in guides" :key="i" class="guide" :class="g.axis"
            :style="g.axis === 'x' ? { left: g.pos * k + 'px' } : { top: g.pos * k + 'px' }"></div>
          <div v-if="marquee" class="marquee" :style="rect(marquee)"></div>
        </div>

        <div v-if="!els.length" class="empty-hint" :style="{ top: offY + lh + 16 + 'px' }">
          <Icon name="cursor" :size="14" /> {{ t('Drag a field from the list on the left to place it on the label') }}
        </div>
      </div>
    </div>

    <ViewFooter class="foot" :zoom="z" @zoom="zoomTo" @step="stepZoom" @fit="fit" @actual="zoomTo(1)">
      <button class="icon-btn sm" :class="{ on: state.ui.grid.show }" :title="t('Show the grid')"
        @click="state.ui.grid.show = !state.ui.grid.show"><Icon name="grid" :size="15" /></button>
      <button class="icon-btn sm" :class="{ on: state.ui.grid.snap }" :title="t('Snap to grid (hold Alt while moving to ignore it)')"
        @click="state.ui.grid.snap = !state.ui.grid.snap"><Icon name="magnet" :size="15" /></button>
      <select v-model.number="state.ui.grid.step" class="step" :title="t('Grid step')">
        <option v-for="s in STEP_OPTIONS" :key="s" :value="s">{{ fmt(s, 1) }} mm</option>
      </select>
      <button class="icon-btn sm" :class="{ on: state.ui.smartGuides }" :title="t('Alignment guides')"
        @click="state.ui.smartGuides = !state.ui.smartGuides"><Icon name="guides" :size="15" /></button>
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
  background: #f7f8fa; border-right: 1px solid #d5d9df; border-bottom: 1px solid #d5d9df;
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
.multi { position: absolute; outline: 1px dashed var(--accent); pointer-events: none; }

.handles { position: absolute; pointer-events: none; }
.hdl {
  position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px;
  background: #fff; border: 1.5px solid var(--accent); border-radius: 2px; pointer-events: auto;
  box-shadow: 0 1px 2px rgba(0,0,0,.15);
}
.hdl:hover { background: var(--accent); }
.hdl-nw, .hdl-se { cursor: nwse-resize; }
.hdl-ne, .hdl-sw { cursor: nesw-resize; }
.hdl-n, .hdl-s { cursor: ns-resize; }
.hdl-e, .hdl-w { cursor: ew-resize; }
.dim {
  position: absolute; left: 50%; top: 100%; transform: translate(-50%, 8px);
  background: var(--accent); color: #fff; font-size: 10px; font-weight: 600; white-space: nowrap;
  padding: 1px 6px; border-radius: 3px; font-variant-numeric: tabular-nums;
}
.guide { position: absolute; pointer-events: none; background: var(--guide); }
.guide.x { width: 1px; top: -24px; bottom: -24px; }
.guide.y { height: 1px; left: -24px; right: -24px; }
.marquee { position: absolute; background: rgba(36, 86, 214, .08); outline: 1px solid var(--accent-line); pointer-events: none; }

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
