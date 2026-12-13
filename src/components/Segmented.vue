<script setup>
import Icon from './Icon.vue'
defineProps({
  modelValue: { type: [String, Number, Boolean], default: null },
  options: { type: Array, required: true },
  iconOnly: { type: Boolean, default: false },
  stretch: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="seg" :class="{ stretch }" role="radiogroup">
    <button v-for="o in options" :key="String(o.value)" type="button" role="radio"
      :aria-checked="modelValue === o.value" :class="{ on: modelValue === o.value }"
      :title="o.title || o.label" :aria-label="iconOnly || !o.label ? o.title || o.label : null" @click="emit('update:modelValue', o.value)">
      <Icon v-if="o.icon" :name="o.icon" :size="15" />
      <span v-if="o.label && !iconOnly">{{ o.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.seg {
  display: inline-flex; padding: 2px; gap: 2px;
  background: #eceef1; border-radius: var(--radius);
  height: var(--ctl-h);
}
.seg.stretch { display: flex; width: 100%; }
.seg.stretch button { flex: 1; justify-content: center; }
button {
  display: inline-flex; align-items: center; gap: 5px;
  border: 0; border-radius: var(--radius-sm); background: transparent;
  padding: 0 8px; color: var(--text-2); font-weight: 500; white-space: nowrap;
  transition: background .12s, color .12s, box-shadow .12s;
}
button:hover { color: var(--text); }
button.on {
  background: var(--panel); color: var(--accent);
  box-shadow: 0 1px 2px rgba(16, 24, 40, .12), 0 0 0 1px rgba(16, 24, 40, .04);
}
</style>
