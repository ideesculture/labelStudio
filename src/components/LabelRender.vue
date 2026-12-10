<script>
// Identical labels (sheets, copies, thumbnails) share one rendering: the node is cloned
const cache = new Map()
</script>

<script setup>
// Label rendered by the shared engine (LabelStudioPrint.renderLabel): the node is built outside Vue's
// reactivity, then mounted in the box. The editor handles are laid on top (LabelCanvas).
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { LSP, fontsEpoch, initFonts } from '../lib/engine'
import { fieldLabel, todayFr } from '../data/catalog.js'
import { state } from '../store'

const props = defineProps({
  label: { type: Object, required: true },
  elements: { type: Array, required: true },
  record: { type: Object, default: null },
  mode: { type: String, default: 'filled' },
  cut: { type: Boolean, default: false },
  // Image library of the rendered template; when omitted, the editor template is used
  images: { type: Array, default: null },
  // Labels of the template fields ("fields" mode)
  fields: { type: Object, default: null },
})

initFonts()
const host = ref(null)

const key = computed(() => JSON.stringify([props.label, props.elements, props.mode, props.cut, props.record,
  (props.images || state.template?.images || []).map((i) => i.id + ':' + (i.src || '').length), fontsEpoch.value]))

function build() {
  const images = props.images || state.template?.images || []
  const template = { label: props.label, elements: props.elements, images }
  const fields = props.fields || state.template?.fields || null
  return LSP.renderLabel(template, props.record, {
    mode: props.mode === 'fields' ? 'fields' : 'filled',
    today: todayFr(),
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
    if (cache.size > 300) cache.delete(cache.keys().next().value)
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
// First render is immediate; afterwards at most one render every 100 ms (moves in the editor)
function schedule() {
  if (timer) return
  const wait = Math.max(0, 100 - (Date.now() - last))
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
