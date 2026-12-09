<script setup>
import { computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { computeLayout, paginate } from '../lib/sheet'
import LabelRender from './LabelRender.vue'

// Renders the sheets off screen and opens the browser print dialog while `active`
const props = defineProps({
  template: { type: Object, required: true },
  sheet: { type: Object, default: null }, // overrides template.sheet (print screen settings)
  records: { type: Array, required: true },
  active: { type: Boolean, default: false },
  mode: { type: String, default: 'filled' },
})
const emit = defineEmits(['done'])

const L = computed(() => props.template.label)
const S = computed(() => props.sheet || props.template.sheet)
const layout = computed(() => computeLayout(S.value, L.value))
const pages = computed(() => (props.active ? paginate(layout.value, S.value, props.records) : []))
const P = computed(() => layout.value.paper)

let styleEl = null
function setPageCss() {
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = 'print-page-size'
    document.head.appendChild(styleEl)
  }
  styleEl.textContent = `@page { size: ${P.value.w}mm ${P.value.h}mm; margin: 0; }`
}

let fallback = null
function done() {
  window.removeEventListener('afterprint', done)
  clearTimeout(fallback)
  emit('done')
}

watch(() => props.active, async (on) => {
  if (!on) return
  setPageCss()
  await nextTick()
  try { await document.fonts?.ready } catch { /* ignore */ }
  // let the auto-fit pass settle before printing
  await new Promise((r) => setTimeout(r, 150))
  window.addEventListener('afterprint', done)
  window.print()
  fallback = setTimeout(() => { if (props.active) done() }, 300000)
})
onBeforeUnmount(() => { styleEl?.remove(); clearTimeout(fallback) })
</script>

<template>
  <Teleport to="body">
    <div id="print-root">
      <div v-for="(page, i) in pages" :key="i" class="print-page" :style="{ width: P.w + 'mm', height: P.h + 'mm' }">
        <template v-for="cell in page.cells" :key="cell.index">
          <div v-if="cell.rec !== null" class="print-cell" :style="{ left: cell.x + 'mm', top: cell.y + 'mm' }">
            <LabelRender :label="L" :elements="template.elements" :images="template.images" :record="records[cell.rec]"
              :mode="mode" :cut="L.showCut" />
          </div>
        </template>
      </div>
    </div>
  </Teleport>
</template>

<style>
.print-page { position: relative; overflow: hidden; background: #fff; }
.print-cell { position: absolute; }
</style>
