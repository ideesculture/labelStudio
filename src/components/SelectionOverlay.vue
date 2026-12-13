<script setup>
// Selection shown on top of the label canvas: frame of a multiple selection, resize handles and size of a
// single element, alignment guides and selection frame during a drag. Positions in mm, scale in px per mm.
import { fmt, pxBox } from '../lib/units'

defineProps({
  scale: { type: Number, required: true },
  // bounding box of a multiple selection (null: no multiple selection)
  box: { type: Object, default: null },
  // single element that can be resized (null: none)
  element: { type: Object, default: null },
  guides: { type: Array, default: () => [] },
  marquee: { type: Object, default: null },
})
const emit = defineEmits(['handle-down'])

const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
const handlePos = (d) => ({
  left: (d.includes('w') ? 0 : d.includes('e') ? 100 : 50) + '%',
  top: (d.includes('n') ? 0 : d.includes('s') ? 100 : 50) + '%',
})
</script>

<template>
  <div v-if="box" class="multi" :style="pxBox(box, scale)"></div>
  <div v-if="element" class="handles" :style="pxBox(element, scale)">
    <span v-for="d in HANDLES" :key="d" class="hdl" :class="'hdl-' + d" :style="handlePos(d)"
      @pointerdown="emit('handle-down', d, $event)"></span>
    <span class="dim">{{ fmt(element.w, 1) }} × {{ fmt(element.h, 1) }}</span>
  </div>
  <div v-for="(g, i) in guides" :key="i" class="guide" :class="g.axis"
    :style="g.axis === 'x' ? { left: g.pos * scale + 'px' } : { top: g.pos * scale + 'px' }"></div>
  <div v-if="marquee" class="marquee" :style="pxBox(marquee, scale)"></div>
</template>

<style scoped>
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
</style>
