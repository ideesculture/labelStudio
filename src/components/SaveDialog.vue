<script setup>
import { ref, computed } from 'vue'
import { canWrite, REGION, REGION_CODE } from '../lib/library'
import Icon from './Icon.vue'
import Modal from './Modal.vue'

const props = defineProps({ name: { type: String, default: '' }, title: { type: String, default: 'Enregistrer le modèle' } })
const emit = defineEmits(['save', 'close'])

const nm = ref(props.name)
const scope = ref('personal')
const DESTS = computed(() => [
  { id: 'personal', icon: 'user', label: 'Mes modèles', hint: 'Visible par vous seul·e' },
  ...(canWrite('national') ? [
    { id: 'region', icon: 'pin', label: `Partagé · Ma région`, hint: `${REGION} (${REGION_CODE}) — tous les agents de la région` },
    { id: 'national', icon: 'globe', label: 'Partagé · National', hint: 'Toutes les régions' },
  ] : []),
])
function submit() {
  if (!nm.value.trim()) return
  emit('save', { name: nm.value.trim(), scope: scope.value })
}
</script>

<template>
  <Modal :title="title" @close="emit('close')">
    <div class="form">
      <label class="fl">Nom du modèle</label>
      <input v-model="nm" class="input big" autofocus spellcheck="false" @keydown.enter="submit" />
      <label class="fl">Enregistrer dans</label>
      <div class="dests">
        <label v-for="d in DESTS" :key="d.id" class="dest" :class="{ on: scope === d.id }">
          <input v-model="scope" type="radio" name="dest" :value="d.id" />
          <span class="dico"><Icon :name="d.icon" :size="16" /></span>
          <span class="dtxt"><strong>{{ d.label }}</strong><span>{{ d.hint }}</span></span>
        </label>
      </div>
      <p v-if="!canWrite('national')" class="hint">
        <Icon name="info" :size="12" style="display:inline;vertical-align:-2px" />
        Les modèles partagés (région, national) sont gérés par les administratrices.
      </p>
    </div>
    <template #footer>
      <button class="btn ghost" @click="emit('close')">Annuler</button>
      <button class="btn primary" :disabled="!nm.trim()" @click="submit"><Icon name="save" :size="15" />Enregistrer</button>
    </template>
  </Modal>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 8px; }
.fl { font-weight: 600; font-size: 12.5px; margin-top: 6px; }
.input.big { height: 34px; font-size: 13px; }
.dests { display: flex; flex-direction: column; gap: 6px; }
.dest { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 1px solid var(--border-strong); border-radius: 8px; cursor: pointer; }
.dest:hover { border-color: #aeb6c0; }
.dest.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
.dest input { position: absolute; opacity: 0; }
.dico { width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; background: #eef0f3; color: var(--text-2); flex: none; }
.dest.on .dico { background: var(--accent); color: #fff; }
.dtxt { display: flex; flex-direction: column; }
.dtxt span { font-size: 12px; color: var(--text-2); }
</style>
