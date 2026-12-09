<script setup>
import { ref } from 'vue'
import { session } from '../lib/library'
import { apiMode } from '../lib/api'
import { ctx, setContext } from '../router'
import Icon from './Icon.vue'
import Check from './Check.vue'
import Segmented from './Segmented.vue'

// Demo-only controls: simulated origin of the selection and administrator role
const open = ref(false)
const ORIGINS = [
  { value: 'set', label: 'Ensemble' },
  { value: 'search', label: 'Recherche' },
]
</script>

<template>
  <div v-if="!apiMode" class="demo" @focusout="(e) => { if (!e.currentTarget.contains(e.relatedTarget)) open = false }">
    <button class="dbtn" :class="{ on: open, admin: session.admin }" title="Réglages de démonstration" @click="open = !open">
      <Icon name="flask" :size="14" />Démo<span v-if="session.admin" class="adm">admin</span>
    </button>
    <div v-if="open" class="pop" tabindex="-1">
      <div class="ph">Simulation (démonstration)</div>
      <div class="row2"><span>Arrivée depuis</span><Segmented :model-value="ctx.from" :options="ORIGINS" @update:model-value="setContext" /></div>
      <Check v-model="session.admin">Je suis administratrice</Check>
      <p class="hint">L'administratrice peut enregistrer, renommer ou supprimer les modèles partagés (région, national).</p>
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
