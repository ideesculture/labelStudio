<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect } from 'vue'

const props = defineProps({
  orient: { type: String, default: 'h' }, // h | v
  origin: { type: Number, default: 0 }, // px position of 0 mm, from the ruler start
  scale: { type: Number, default: 1 }, // px per mm
  length: { type: Number, default: 0 }, // label length in mm (highlighted)
  sel: { type: Array, default: null }, // [from, to] mm of the selection
  // pointer position (mm, or null): a function, called by the ruler itself, so that a pointer move only
  // redraws the ruler and not the component that shows it
  cursor: { type: Function, default: null },
})

const cv = ref(null)
const size = ref({ w: 0, h: 0 })
let ro

onMounted(() => {
  ro = new ResizeObserver(([e]) => {
    size.value = { w: e.contentRect.width, h: e.contentRect.height }
  })
  ro.observe(cv.value)
})
onBeforeUnmount(() => ro?.disconnect())

const MAJORS = [1, 2, 5, 10, 20, 50, 100, 200, 500]
// Smallest spacing (px) between two numbered ticks, and between two small ticks
const MAJOR_MIN_PX = 46
const MINOR_MIN_PX = 4

watchEffect(() => {
  const c = cv.value
  const { w, h } = size.value
  if (!c || !w || !h) return
  const dpr = window.devicePixelRatio || 1
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  const ctx = c.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const horiz = props.orient === 'h'
  const len = horiz ? w : h
  const thick = horiz ? h : w
  const k = props.scale
  const o = props.origin

  ctx.fillStyle = '#f7f8fa'
  ctx.fillRect(0, 0, w, h)
  // label extent
  const a = o
  const b = o + props.length * k
  ctx.fillStyle = '#ffffff'
  if (horiz) ctx.fillRect(a, 0, b - a, h)
  else ctx.fillRect(0, a, w, b - a)
  // selection extent
  if (props.sel) {
    ctx.fillStyle = 'rgba(36, 86, 214, 0.14)'
    const s1 = o + props.sel[0] * k
    const s2 = o + props.sel[1] * k
    if (horiz) ctx.fillRect(s1, 0, s2 - s1, h)
    else ctx.fillRect(0, s1, w, s2 - s1)
  }

  const major = MAJORS.find((m) => m * k >= MAJOR_MIN_PX) || 1000
  const sub = [1, 10, 100].includes(major) ? 10 : [2, 20, 200].includes(major) ? 4 : 5
  let minor = major / sub
  if (minor * k < MINOR_MIN_PX) minor = major / 2
  const first = Math.floor(-o / k / minor) * minor
  const last = (len - o) / k

  ctx.strokeStyle = '#a3aab3'
  ctx.lineWidth = 1
  ctx.fillStyle = '#6b737d'
  ctx.font = '500 9.5px Inter, system-ui, sans-serif'
  ctx.textBaseline = 'top'
  ctx.beginPath()
  for (let mm = first; mm <= last + minor; mm += minor) {
    const v = Math.round(mm * 1e6) / 1e6
    const p = Math.round(o + v * k) + 0.5
    const isMajor = Math.abs(v / major - Math.round(v / major)) < 1e-6
    const isHalf = !isMajor && Math.abs((v * 2) / major - Math.round((v * 2) / major)) < 1e-6
    const tick = isMajor ? thick : isHalf ? thick * 0.45 : thick * 0.25
    if (horiz) { ctx.moveTo(p, h); ctx.lineTo(p, h - tick) } else { ctx.moveTo(w, p); ctx.lineTo(w - tick, p) }
    if (isMajor) {
      const label = String(Math.round(v))
      if (horiz) ctx.fillText(label, p + 3, 2)
      else {
        ctx.save()
        ctx.translate(2, p + 3)
        ctx.rotate(Math.PI / 2)
        ctx.fillText(label, 0, -9)
        ctx.restore()
      }
    }
  }
  ctx.stroke()
  // bottom/right border
  ctx.strokeStyle = '#d5d9df'
  ctx.beginPath()
  if (horiz) { ctx.moveTo(0, h - 0.5); ctx.lineTo(w, h - 0.5) } else { ctx.moveTo(w - 0.5, 0); ctx.lineTo(w - 0.5, h) }
  ctx.stroke()
  // cursor
  const cursor = props.cursor?.() ?? null
  if (cursor != null) {
    const p = Math.round(o + cursor * k) + 0.5
    ctx.strokeStyle = '#2456d6'
    ctx.beginPath()
    if (horiz) { ctx.moveTo(p, 0); ctx.lineTo(p, h) } else { ctx.moveTo(0, p); ctx.lineTo(w, p) }
    ctx.stroke()
  }
})
</script>

<template>
  <canvas ref="cv" class="ruler" :class="orient"></canvas>
</template>

<style scoped>
.ruler { display: block; width: 100%; height: 100%; }
</style>
