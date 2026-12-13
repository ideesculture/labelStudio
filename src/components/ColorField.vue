<script setup>
import Icon from './Icon.vue'
import { t } from '../lib/i18n'
const props = defineProps({
  modelValue: { type: String, default: '' },
  allowNone: { type: Boolean, default: false },
  // id of the hexadecimal field, for a <label for> placed outside; otherwise label names it
  inputId: { type: String, default: null },
  label: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])

function onHex(e) {
  let v = e.target.value.trim()
  if (!v || v.toLowerCase() === t('None').toLowerCase()) {
    if (props.allowNone) emit('update:modelValue', '')
    else e.target.value = props.modelValue
    return
  }
  if (!v.startsWith('#')) v = '#' + v
  if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + [...v.slice(1)].map((c) => c + c).join('')
  if (/^#[0-9a-f]{6}$/i.test(v)) emit('update:modelValue', v.toLowerCase())
  else e.target.value = props.modelValue || t('None')
}
</script>

<template>
  <div class="color">
    <label class="swatch" :class="{ none: !modelValue }" :title="modelValue || t('No colour')">
      <span class="chip" :style="{ background: modelValue || 'transparent' }"></span>
      <input type="color" :value="modelValue || '#ffffff'" :aria-label="t('Choose a colour')" @input="emit('update:modelValue', $event.target.value)" />
    </label>
    <input :id="inputId" class="hex" :aria-label="inputId ? null : label || t('Colour')" :value="modelValue ? modelValue.toUpperCase() : t('None')" spellcheck="false"
      @change="onHex" @keydown.enter="$event.target.blur()" />
    <button v-if="allowNone && modelValue" type="button" class="icon-btn sm" :title="t('No colour')" :aria-label="t('No colour')"
      @click="emit('update:modelValue', '')"><Icon name="x" :size="13" /></button>
  </div>
</template>

<style scoped>
.color {
  display: flex; align-items: center; gap: 4px; min-width: 0;
  height: var(--ctl-h); padding: 0 2px 0 3px;
  border: 1px solid var(--border-strong); border-radius: var(--radius-sm); background: var(--panel);
}
.color:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft-2); }
.swatch { position: relative; flex: none; width: 18px; height: 18px; border-radius: 3px; cursor: pointer; overflow: hidden;
  background: conic-gradient(#ddd 25%, #fff 0 50%, #ddd 0 75%, #fff 0) 0 0 / 8px 8px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.15); }
.chip { position: absolute; inset: 0; border-radius: 3px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); }
.swatch.none .chip { background: linear-gradient(135deg, transparent 45%, var(--danger) 45% 55%, transparent 55%) !important; }
.swatch input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; border: 0; padding: 0; }
.hex { flex: 1; min-width: 0; border: 0; outline: none; background: transparent; font-family: var(--mono); font-size: 11px; padding: 0 2px; }
</style>
