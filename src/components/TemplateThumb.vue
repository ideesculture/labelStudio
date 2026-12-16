<script setup>
import { ref, computed, watch } from 'vue'
import { PX_PER_MM as PX } from '../lib/units'
import LabelRender from './LabelRender.vue'
import { apiMode } from '../lib/api'
import { sampleKey, readSample } from '../lib/selection'

const props = defineProps({
  template: { type: Object, required: true },
  record: { type: Object, default: null },
  maxW: { type: Number, default: 220 },
  maxH: { type: Number, default: 130 },
})
const label = computed(() => props.template.label)
// With the plugin, the first record is read with the fields of each template (cached by lib/selection.js)
const sample = ref(null)
watch(() => sampleKey(props.template), (key) => {
  if (!key) {
    sample.value = null
    return
  }
  const s = readSample(props.template)
  sample.value = s.record
  s.promise.then((r) => { if (sampleKey(props.template) === key) sample.value = r })
}, { immediate: true })
const rec = computed(() => (apiMode ? sample.value : props.record))
const scale = computed(() => Math.min(props.maxW / (label.value.width * PX), props.maxH / (label.value.height * PX), 4))
</script>

<template>
  <div class="thumb" :style="{ width: label.width * PX * scale + 'px', height: label.height * PX * scale + 'px', borderRadius: label.radius * PX * scale + 'px' }">
    <div class="inner" :style="{ transform: `scale(${scale})` }">
      <LabelRender :label="label" :elements="template.elements" :images="template.images" :fields="template.fields" :record="rec" />
    </div>
  </div>
</template>

<style scoped>
.thumb { position: relative; overflow: hidden; background: #fff; box-shadow: 0 0 0 1px rgba(16, 24, 40, .1), 0 2px 8px rgba(16, 24, 40, .1); flex: none; }
.inner { position: absolute; left: 0; top: 0; transform-origin: 0 0; pointer-events: none; }
</style>
