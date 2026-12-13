<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { pauseHistory, resumeHistory } from '../store'
import { fmt as fmtNumber, parseNumber } from '../lib/units'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  step: { type: Number, default: 0.5 },
  min: { type: Number, default: -Infinity },
  max: { type: Number, default: Infinity },
  decimals: { type: Number, default: 2 },
  unit: { type: String, default: '' },
  label: { type: String, default: '' },
  title: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  // id of the input, for a <label for> placed outside the field
  inputId: { type: String, default: null },
})
const emit = defineEmits(['update:modelValue'])

const fmt = (v) => fmtNumber(v, props.decimals)
const roundD = (v) => Math.round(v * 10 ** props.decimals) / 10 ** props.decimals
const clampR = (v) => roundD(Math.min(props.max, Math.max(props.min, v)))
// Comma or point accepted whatever the language; the value emitted is always a number
const parse = parseNumber

const text = ref(fmt(props.modelValue))
const focused = ref(false)
watch(() => props.modelValue, (v) => { if (!focused.value) text.value = fmt(v) })

function onInput(e) {
  text.value = e.target.value
  const v = parse(text.value)
  if (v !== null && v >= props.min && v <= props.max) emit('update:modelValue', roundD(v))
}
function commit() {
  focused.value = false
  const v = parse(text.value)
  const final = v === null ? props.modelValue : clampR(v)
  if (final !== props.modelValue) emit('update:modelValue', final)
  text.value = fmt(final)
}
function onKey(e) {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault()
    const cur = parse(text.value) ?? props.modelValue
    const v = clampR(cur + (e.key === 'ArrowUp' ? 1 : -1) * props.step * (e.shiftKey ? 10 : 1))
    text.value = fmt(v)
    emit('update:modelValue', v)
  } else if (e.key === 'Enter') {
    commit()
    e.target.blur()
  } else if (e.key === 'Escape') {
    text.value = fmt(props.modelValue)
    e.target.blur()
  }
}

// Drag horizontally on the label to scrub the value
let scrub = null
function scrubStart(e) {
  if (props.disabled || e.button !== 0) return
  e.preventDefault()
  scrubEnd() // a scrub whose release was never received is closed first
  scrub = { x: e.clientX, v: props.modelValue }
  pauseHistory()
  document.body.style.cursor = 'ew-resize'
  window.addEventListener('pointermove', scrubMove)
  window.addEventListener('pointerup', scrubEnd)
  window.addEventListener('pointercancel', scrubEnd)
}
function scrubMove(e) {
  const steps = Math.round((e.clientX - scrub.x) / 3)
  const v = clampR(scrub.v + steps * props.step * (e.shiftKey ? 10 : 1))
  text.value = fmt(v)
  emit('update:modelValue', v)
}
// Pointer released or taken away by the system, or field unmounted while scrubbing: history resumed once
function scrubEnd() {
  if (!scrub) return
  window.removeEventListener('pointermove', scrubMove)
  window.removeEventListener('pointerup', scrubEnd)
  window.removeEventListener('pointercancel', scrubEnd)
  document.body.style.cursor = ''
  scrub = null
  resumeHistory()
}
onBeforeUnmount(scrubEnd)
</script>

<template>
  <label class="num" :class="{ disabled, focused }" :title="title">
    <span v-if="label" class="num-label" @pointerdown="scrubStart">{{ label }}</span>
    <input :id="inputId" :value="text" inputmode="decimal" spellcheck="false" :disabled="disabled" :aria-label="!inputId && title ? title : null"
      @input="onInput" @focus="focused = true; $event.target.select()" @blur="commit" @keydown="onKey" />
    <span v-if="unit" class="num-unit">{{ unit }}</span>
  </label>
</template>

<style scoped>
.num {
  display: flex; align-items: center; min-width: 0;
  height: var(--ctl-h);
  border: 1px solid var(--border-strong); border-radius: var(--radius-sm);
  background: var(--panel);
  transition: border-color .12s, box-shadow .12s;
}
.num:hover { border-color: #b9c0c9; }
.num:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft-2); }
.num-label {
  flex: none; padding: 0 0 0 7px; min-width: 18px;
  color: var(--text-3); font-size: 11px; font-weight: 500;
  cursor: ew-resize; user-select: none;
}
input {
  flex: 1; min-width: 0; width: 100%; height: 100%;
  border: 0; background: transparent; padding: 0 4px 0 6px; outline: none;
  font-variant-numeric: tabular-nums;
}
.num-unit { flex: none; padding-right: 7px; color: var(--text-3); font-size: 11px; }
.disabled { opacity: .5; }
.disabled .num-label { cursor: default; }
</style>
