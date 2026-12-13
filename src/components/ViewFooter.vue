<script setup>
import { ref, watch } from 'vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'
import { parseNumber } from '../lib/units'

const props = defineProps({ zoom: { type: Number, required: true } })
const emit = defineEmits(['zoom', 'step', 'fit', 'actual'])

const txt = ref('')
const sync = () => { txt.value = t('{n}%', { n: Math.round(props.zoom * 100) }) }
watch(() => props.zoom, sync, { immediate: true })

function commit(e) {
  const v = parseNumber(txt.value)
  if (v !== null) emit('zoom', v / 100)
  else sync()
  e?.target?.blur()
}
const PRESETS = [10, 25, 50, 75, 100, 150, 200, 300, 400, 600, 800]
const open = ref(false)
</script>

<template>
  <footer class="vfoot">
    <div class="left"><slot /></div>
    <div class="zoom">
      <button class="icon-btn sm" :title="t('Zoom out (Ctrl −)')" :aria-label="t('Zoom out (Ctrl −)')" @click="emit('step', -1)"><Icon name="zoomOut" :size="15" /></button>
      <div class="zbox" @focusout="open = false">
        <input v-model="txt" class="zin" spellcheck="false" :title="t('Zoom (Ctrl + wheel)')" :aria-label="t('Zoom (Ctrl + wheel)')"
          @focus="$event.target.select(); open = true" @keydown.enter="commit" @blur="sync" />
        <div v-if="open" class="zmenu">
          <button v-for="p in PRESETS" :key="p" :class="{ on: Math.round(zoom * 100) === p }"
            @mousedown.prevent="emit('zoom', p / 100); open = false; $event.target.closest('.zbox').querySelector('input').blur()">{{ t('{n}%', { n: p }) }}</button>
        </div>
      </div>
      <button class="icon-btn sm" :title="t('Zoom in (Ctrl +)')" :aria-label="t('Zoom in (Ctrl +)')" @click="emit('step', 1)"><Icon name="zoomIn" :size="15" /></button>
      <span class="sep"></span>
      <button class="btn ghost sm" :title="t('Fit to screen (Ctrl 0)')" @click="emit('fit')"><Icon name="fit" :size="14" />{{ t('Fit') }}</button>
      <button class="btn ghost sm" :title="t('100% = actual size (Ctrl 1)')" @click="emit('actual')"><Icon name="actual" :size="14" />{{ t('Actual size') }}</button>
    </div>
  </footer>
</template>

<style scoped>
.vfoot {
  display: flex; align-items: center; gap: 8px;
  height: 32px; padding: 0 8px;
  background: var(--panel); border-top: 1px solid var(--border);
  font-size: 11.5px; color: var(--text-2);
}
.left { flex: 1; display: flex; align-items: center; gap: 4px; min-width: 0; overflow: hidden; }
.zoom { display: flex; align-items: center; gap: 2px; flex: none; }
.zbox { position: relative; }
.zin {
  width: 58px; height: 22px; text-align: center; border: 1px solid transparent; border-radius: var(--radius-sm);
  background: transparent; font-variant-numeric: tabular-nums; font-weight: 500;
}
.zin:hover { border-color: var(--border-strong); }
.zin:focus { outline: none; border-color: var(--accent); background: var(--panel); }
.zmenu {
  position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%); z-index: 30;
  display: flex; flex-direction: column; padding: 4px; min-width: 84px;
  background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow-pop);
}
.zmenu button { border: 0; background: transparent; text-align: right; padding: 4px 10px; border-radius: var(--radius-sm); font-variant-numeric: tabular-nums; }
.zmenu button:hover { background: var(--accent-soft); }
.zmenu button.on { color: var(--accent); font-weight: 600; }
.btn.sm { height: 22px; padding: 0 7px; font-size: 11.5px; gap: 4px; color: var(--text-2); }
.sep { margin: 0 4px; height: 16px; }
</style>
