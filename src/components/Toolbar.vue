<script setup>
import { ref, computed } from 'vue'
import { state, records, history, undo, redo, printSheet } from '../store'
import { go } from '../router'
import { apiMode } from '../lib/api'
import { selection } from '../lib/selection'
import { closeApp } from '../lib/host'
import TemplateMenu from './TemplateMenu.vue'
import DemoMenu from './DemoMenu.vue'
import { recordTitle } from '../data/catalog'
import Icon from './Icon.vue'
import Segmented from './Segmented.vue'

const menu = ref(null)
// Retour à Providence (plugin) : même libellé que l'écran d'impression quand l'éditeur vient d'une fiche,
// d'un ensemble ou d'une recherche ; « Retour » depuis le menu Gérer
const recHint = computed(() => (!apiMode ? "Enregistrement d'exemple utilisé pour l'aperçu"
  : selection.ids.length ? "Fiche de la sélection utilisée pour l'aperçu (les 20 premières)" : "Fiche de la base utilisée pour l'aperçu (les 10 premières)"))
const backLabel = computed(() => (selection.ready && selection.back && selection.back !== 'Fermer' ? selection.back : 'Retour'))
// Pas de confirmation : le modèle en cours est gardé par le navigateur et rouvert au retour dans l'éditeur
function goBack() { closeApp() }
defineExpose({ onKey: (e) => menu.value?.onKey(e) })
const VIEWS = [
  { value: 'label', label: 'Étiquette', icon: 'label', title: 'Édition de l\'étiquette' },
  { value: 'sheet', label: 'Planche', icon: 'sheet', title: 'Aperçu de la planche complète' },
]
const MODES = [
  { value: 'filled', label: 'Aperçu rempli', icon: 'eye', title: 'Afficher les valeurs d\'exemple' },
  { value: 'fields', label: 'Champs', icon: 'braces', title: 'Afficher les noms des champs' },
]

function setView(v) {
  state.ui.view = v
  if (v === 'sheet') state.ui.panelTab = 'sheet'
  else state.ui.panelTab = state.ui.selected.length ? 'element' : 'label'
}
function rec(d) {
  const n = records.length
  state.ui.record = (state.ui.record + d + n) % n
}
</script>

<template>
  <header class="toolbar">
    <button v-if="apiMode" class="back" type="button" :title="backLabel" @click="goBack"><Icon name="arrowLeft" :size="15" />{{ backLabel }}</button>
    <span v-if="apiMode" class="sep"></span>
    <div class="brand">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="3" fill="var(--accent)" />
        <path d="M6 10h8M6 14h12" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      </svg>
      <span class="bname">labelStudio</span>
    </div>
    <nav class="screens">
      <button class="scr on" title="Éditeur de modèles">Éditeur</button>
      <button class="scr" title="Imprimer des étiquettes à partir d'une sélection" @click="go('print')">Imprimer des étiquettes</button>
    </nav>
    <span class="sep"></span>
    <TemplateMenu ref="menu" />

    <span class="sep"></span>
    <Segmented :model-value="state.ui.view" :options="VIEWS" @update:model-value="setView" />
    <Segmented v-model="state.ui.mode" :options="MODES" />

    <div class="recnav" :title="recHint">
      <button class="icon-btn sm" title="Enregistrement précédent" @click="rec(-1)"><Icon name="chevronLeft" :size="14" /></button>
      <select v-model.number="state.ui.record" class="recsel">
        <option v-for="(r, i) in records" :key="i" :value="i">{{ apiMode ? 'Fiche' : 'Exemple' }} {{ i + 1 }}/{{ records.length }} · {{ recordTitle(r) }}</option>
      </select>
      <button class="icon-btn sm" title="Enregistrement suivant" @click="rec(1)"><Icon name="chevronRight" :size="14" /></button>
    </div>

    <span class="sep"></span>
    <button class="icon-btn" :disabled="!history.canUndo" title="Annuler (Ctrl Z)" @click="undo"><Icon name="undo" /></button>
    <button class="icon-btn" :disabled="!history.canRedo" title="Rétablir (Maj Ctrl Z)" @click="redo"><Icon name="redo" /></button>

    <span class="spacer"></span>
    <DemoMenu />
    <button class="btn" title="Imprimer une planche d'essai avec les fiches d'exemple (Ctrl P)" @click="printSheet"><Icon name="print" :size="15" />Planche d'essai</button>
    <button class="icon-btn" :class="{ on: state.ui.panelOpen }" title="Afficher / masquer les propriétés"
      @click="state.ui.panelOpen = !state.ui.panelOpen"><Icon name="panel" /></button>
  </header>
</template>

<style scoped>
.toolbar {
  display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 10px 0 12px;
  background: var(--panel); border-bottom: 1px solid var(--border); min-width: 0;
}
.brand { display: flex; align-items: center; gap: 8px; flex: none; }
.back { display: inline-flex; align-items: center; gap: 6px; flex: none; border: 0; background: transparent; color: var(--text-2); font-size: 12.5px; padding: 4px 6px; border-radius: 6px; white-space: nowrap; }
.back:hover { background: var(--accent-soft); color: var(--accent); }
.bname { font-weight: 700; font-size: 13px; letter-spacing: -.01em; }
.tname {
  width: 170px; min-width: 80px; height: 26px; padding: 0 7px; border: 1px solid transparent; border-radius: var(--radius-sm);
  background: transparent; color: var(--text-2); font-weight: 500; text-overflow: ellipsis;
}
.tname:hover { border-color: var(--border-strong); }
.tname:focus { outline: none; border-color: var(--accent); background: var(--panel); color: var(--text); box-shadow: 0 0 0 3px var(--accent-soft-2); }
.screens { display: flex; gap: 2px; padding: 2px; background: #eceef1; border-radius: var(--radius); flex: none; }
.scr { height: 24px; padding: 0 9px; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-2); font-weight: 500; white-space: nowrap; }
.scr:hover { color: var(--text); }
.scr.on { background: var(--panel); color: var(--text); font-weight: 600; box-shadow: 0 1px 2px rgba(16,24,40,.12); }
.recnav { display: flex; align-items: center; gap: 1px; min-width: 0; }
.recsel {
  height: 26px; max-width: 230px; min-width: 90px; padding: 0 6px; border: 1px solid var(--border-strong); border-radius: var(--radius-sm);
  background: var(--panel); text-overflow: ellipsis; font-size: 11.5px;
}
.saved { display: inline-flex; align-items: center; gap: 4px; color: var(--text-3); font-size: 11px; white-space: nowrap; margin-right: 4px; }
@media (max-width: 1500px) { .bname { display: none; } }
@media (max-width: 1300px) { .recnav { display: none; } }
@media (max-width: 1180px) { .recsel { max-width: 120px; } .tname { width: 110px; } }
</style>
