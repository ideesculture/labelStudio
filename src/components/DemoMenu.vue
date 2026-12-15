<script setup>
import { ref, useId } from 'vue'
import { demoSession as session } from '../data/demo'
import { apiMode } from '../lib/api'
import { spaces } from '../lib/library'
import { ctx, setContext } from '../router'
import { t } from '../lib/i18n'
import Icon from './Icon.vue'
import Check from './Check.vue'
import Segmented from './Segmented.vue'

// Demo-only controls: simulated origin of the selection and administrator role
const open = ref(false)
const button = ref(null)
const popId = useId()
// Escape closes the panel and gives the focus back to its button (and does not clear the editor selection)
function onEscape(e) {
  if (!open.value) return
  e.stopPropagation()
  open.value = false
  button.value?.focus()
}
const ORIGINS = [
  { value: 'set', label: t('Set') },
  { value: 'search', label: t('Search') },
]
</script>

<template>
  <div v-if="!apiMode" class="demo" @keydown.esc="onEscape" @focusout="(e) => { if (!e.currentTarget.contains(e.relatedTarget)) open = false }">
    <button ref="button" class="dbtn" :class="{ on: open, admin: session.admin }" :title="t('Demo settings')" :aria-expanded="open"
      :aria-controls="open ? popId : null" @click="open = !open">
      <Icon name="flask" :size="14" />{{ t('Demo') }}<span v-if="session.admin" class="adm">{{ t('admin') }}</span>
    </button>
    <div v-if="open" :id="popId" class="pop" tabindex="-1">
      <div class="ph">{{ t('Simulation (demo)') }}</div>
      <div class="row2"><span>{{ t('Coming from') }}</span><Segmented :model-value="ctx.from" :options="ORIGINS" @update:model-value="setContext" /></div>
      <Check v-model="session.admin">{{ t('I am an administrator') }}</Check>
      <p class="hint">{{ t('The administrator can save, rename or delete shared templates ({names}).', { names: spaces.sharedNames }) }}</p>
    </div>
  </div>
</template>

<style scoped>
.demo { position: relative; }
.dbtn {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px; border-radius: 13px;
  border: 1px dashed #b7bec7; background: transparent; color: var(--text-2); font-size: 11.5px; font-weight: 500;
}
.dbtn:hover, .dbtn.on { border-color: var(--accent); color: var(--accent); }
.adm { font-size: 10px; font-weight: 700; padding: 0 5px; border-radius: 6px; background: #8a4b00; color: #fff; }
.pop {
  position: absolute; right: 0; top: 32px; z-index: 150; width: 300px; padding: 12px; display: flex; flex-direction: column; gap: 10px;
  background: var(--panel); border: 1px solid var(--border); border-radius: 10px; box-shadow: var(--shadow-pop); outline: none;
}
.ph { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--text-3); }
.row2 { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
</style>
