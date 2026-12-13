<script setup>
defineProps({ modelValue: Boolean, label: { type: String, default: undefined }, title: { type: String, default: undefined } })
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="check" :title="title">
    <input type="checkbox" :checked="modelValue" @change="emit('update:modelValue', $event.target.checked)" />
    <span class="track"><span class="thumb"></span></span>
    <span class="txt"><slot>{{ label }}</slot></span>
  </label>
</template>

<style scoped>
.check { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; min-height: 22px; user-select: none; }
input { position: absolute; opacity: 0; width: 0; height: 0; }
.track { position: relative; flex: none; width: 26px; height: 15px; border-radius: 10px; background: var(--border-strong); transition: background .15s; }
.thumb { position: absolute; top: 2px; left: 2px; width: 11px; height: 11px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.25); transition: transform .15s; }
input:checked + .track { background: var(--accent); }
input:checked + .track .thumb { transform: translateX(11px); }
input:focus-visible + .track { outline: 2px solid var(--accent); outline-offset: 2px; }
.txt { color: var(--text); }
</style>
