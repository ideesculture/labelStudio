<script>
// Identical labels (sheets, copies, thumbnails) share one rendering: the node is cloned
const cache = new Map()
// Renderings kept in the cache (the oldest one goes first)
const CACHE_SIZE = 300
</script>

<script setup>
// Label rendered by the shared engine (LabelStudioPrint.renderLabel): the node is built outside Vue's
// reactivity, then mounted in the box. The editor handles are laid on top (LabelCanvas).
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { lsp, fontsEpoch, initFonts } from '../lib/engine'
import { fieldLabel, todayText } from '../lib/fields'

const props = defineProps({
  label: { type: Object, required: true },
  elements: { type: Array, required: true },
  record: { type: Object, default: null },
  mode: { type: String, default: 'filled' },
  cut: { type: Boolean, default: false },
  // Image library of the rendered template
  images: { type: Array, default: () => [] },
  // Field definitions of the rendered template: their labels are shown in "fields" mode
  fields: { type: Object, default: null },
})

initFonts()
const host = ref(null)

// Labels of the fields of the template, by source
const fieldLabels = computed(() => Object.fromEntries(Object.entries(props.fields || {}).map(([k, d]) => [k, d && d.label])))
// "fields" mode shows the field labels of the template: two templates that differ only by them must not share a rendering
const key = computed(() => JSON.stringify([props.label, props.elements, props.mode, props.cut, props.record,
  (props.images || []).map((i) => i.id + ':' + (i.src || '').length), props.mode === 'fields' ? fieldLabels.value : null, fontsEpoch.value]))

function build() {
  const template = { label: props.label, elements: props.elements, images: props.images || [] }
  const fields = props.fields
  return lsp().renderLabel(template, props.record, {
    mode: props.mode === 'fields' ? 'fields' : 'filled',
    today: todayText(),
    cut: props.cut,
    editor: true,
    fieldLabel: (src) => (fields && fields[src] && fields[src].label) || fieldLabel(src),
  })
}

function nodeFor(k) {
  let n = cache.get(k)
  if (!n) {
    n = build()
    cache.set(k, n)
    if (cache.size > CACHE_SIZE) cache.delete(cache.keys().next().value)
  }
  return n.cloneNode(true)
}

let last = 0
let timer = null
function paint() {
  timer = null
  last = Date.now()
  if (!host.value) return
  const n = nodeFor(key.value)
  host.value.replaceChildren(n)
}
// First render is immediate; afterwards at most one render every REPAINT_INTERVAL ms (moves in the editor)
const REPAINT_INTERVAL = 100
function schedule() {
  if (timer) return
  const wait = Math.max(0, REPAINT_INTERVAL - (Date.now() - last))
  if (wait === 0) paint()
  else timer = setTimeout(paint, wait)
}
watch(key, schedule)
onMounted(paint)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div ref="host" class="lbl" :style="{ width: label.width + 'mm', height: label.height + 'mm' }"></div>
</template>

<style scoped>
.lbl { position: relative; color: #000; }
</style>
