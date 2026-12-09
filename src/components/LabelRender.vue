<script setup>
import { provide, computed } from 'vue'
import ElementView from './ElementView.vue'
const props = defineProps({
  label: { type: Object, required: true },
  elements: { type: Array, required: true },
  record: { type: Object, default: null },
  mode: { type: String, default: 'filled' },
  cut: { type: Boolean, default: false },
  // Image library of the rendered template; when omitted, the editor template is used
  images: { type: Array, default: null },
})
provide('labelImages', computed(() => props.images))
</script>

<template>
  <div class="lbl" :style="{
    width: label.width + 'mm', height: label.height + 'mm',
    borderRadius: label.radius + 'mm', background: label.bg || '#ffffff',
  }">
    <template v-for="el in elements" :key="el.id">
      <ElementView v-if="!el.hidden" :el="el" :record="record" :mode="mode" />
    </template>
    <div v-if="cut" class="cut" :style="{ borderRadius: label.radius + 'mm' }"></div>
  </div>
</template>

<style scoped>
.lbl { position: relative; overflow: hidden; color: #000; }
.cut { position: absolute; inset: 0; border: .1mm solid #8d949c; pointer-events: none; }
</style>
