<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { computeLayout, paginate, pageCount } from '../lib/engine'
import { PX_PER_MM as PX } from '../lib/units'
import { t, tn } from '../lib/i18n'
import LabelRender from './LabelRender.vue'

// Read-only preview of the filled sheets, scaled to the available width
const props = defineProps({
  template: { type: Object, required: true },
  sheet: { type: Object, required: true },
  records: { type: Array, required: true },
  maxPages: { type: Number, default: 8 },
  pickable: { type: Boolean, default: false },
  reserve: { type: Number, default: 150 }, // vertical px taken by the surrounding UI
})
const emit = defineEmits(['start'])

const box = ref(null)
const width = ref(800)
let ro
onMounted(() => {
  ro = new ResizeObserver(([e]) => { width.value = e.contentRect.width })
  ro.observe(box.value)
})
onBeforeUnmount(() => ro?.disconnect())

const label = computed(() => props.template.label)
const layout = computed(() => computeLayout(props.sheet, label.value))
// Only the sheets shown are built; their number comes from pageCount (the pagination stops at maxPages)
const pages = computed(() => paginate(layout.value, props.sheet, props.records, props.maxPages))
const pageTotal = computed(() => pageCount(props.template, props.sheet, props.records))
const paper = computed(() => layout.value.paper)
const vh = ref(window.innerHeight)
const onResize = () => { vh.value = window.innerHeight }
window.addEventListener('resize', onResize)
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
// Whole page visible: fit both the column width and the window height
const z = computed(() => Math.min((width.value - 8) / (paper.value.w * PX), (vh.value - props.reserve) / (paper.value.h * PX), 1.1))
const mm = (v) => v + 'mm'
</script>

<template>
  <div ref="box" class="pages">
    <div v-for="(page, pi) in pages" :key="pi" class="pwrap">
      <div class="pcap">{{ tn('Sheet {i} of {total} · {n} label', 'Sheet {i} of {total} · {n} labels', page.count, { i: pi + 1, total: pageTotal }) }}</div>
      <div class="page" :style="{ width: paper.w * PX * z + 'px', height: paper.h * PX * z + 'px' }">
        <div class="scaled" :style="{ transform: `scale(${z})`, width: mm(paper.w), height: mm(paper.h) }">
          <div v-for="cell in page.cells" :key="cell.index" class="cell"
            :class="{ used: cell.used, blank: !cell.used && cell.rec === null, out: cell.out, pick: pickable && pi === 0 }"
            :style="{ left: mm(cell.x), top: mm(cell.y), width: mm(label.width), height: mm(label.height), borderRadius: mm(label.radius) }"
            :title="pickable && pi === 0 ? t('Start printing at this cell') : ''"
            @click="pickable && pi === 0 && emit('start', cell.index)">
            <LabelRender v-if="cell.rec !== null" :label="label" :elements="template.elements" :images="template.images"
              :fields="template.fields" :record="records[cell.rec]" :cut="label.showCut" />
          </div>
        </div>
      </div>
    </div>
    <p v-if="pageTotal > maxPages" class="more">{{ tn('+ {n} sheet not shown, included in the print job.', '+ {n} sheets not shown, included in the print job.', pageTotal - maxPages) }}</p>
  </div>
</template>

<style scoped>
.pages { display: flex; flex-direction: column; align-items: center; gap: 22px; width: 100%; }
.pwrap { display: flex; flex-direction: column; gap: 6px; }
.pcap { font-size: 12px; color: var(--text-2); }
.page { position: relative; background: #fff; box-shadow: 0 1px 2px rgba(16,24,40,.08), 0 10px 30px rgba(16,24,40,.12); }
.scaled { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.cell { position: absolute; overflow: hidden; }
.cell.blank { outline: .2mm dashed #d3d8de; }
.cell.used { background: repeating-linear-gradient(-45deg, #eef0f3 0 1.2mm, #f8f9fa 1.2mm 2.4mm); outline: .2mm solid #d6dae0; }
.cell.out { outline: .5mm solid var(--danger) !important; }
.cell.pick { cursor: pointer; }
.cell.pick:hover { outline: .6mm solid var(--accent); z-index: 1; }
.more { color: var(--text-2); }
</style>
