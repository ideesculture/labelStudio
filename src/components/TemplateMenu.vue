<script setup>
import { ref, computed } from 'vue'
import {
  state, records, dirty, canSaveInPlace, saveCurrent, saveAs, openTemplate, newTemplate, importTemplate,
  exportTemplate, toast,
} from '../store'
import { SCOPES, getEntry, canWrite, renameEntry, removeFromLibrary, uniqueName, readTemplateFile } from '../lib/library'
import Icon from './Icon.vue'
import Modal from './Modal.vue'
import SaveDialog from './SaveDialog.vue'
import TemplatePicker from './TemplatePicker.vue'

const open = ref(false)
const dialog = ref(null) // 'save' | 'saveas' | 'rename' | 'open'
const renameText = ref('')
const fileInput = ref(null)

const T = computed(() => state.template)
const scopeInfo = computed(() => (T.value.scope ? SCOPES[T.value.scope] : null))
const writable = computed(() => canSaveInPlace.value)

function close() { open.value = false }
function confirmDiscard() {
  return !dirty.value || confirm('Le modèle en cours contient des modifications non enregistrées. Continuer quand même ?')
}

async function save() {
  close()
  if (!(await saveCurrent())) dialog.value = 'save'
}
function saveAsDialog() { close(); dialog.value = 'saveas' }
async function doSave({ name, scope, groupId }) {
  dialog.value = null
  await saveAs(name, scope, groupId)
}
function renameDialog() { close(); renameText.value = T.value.name; dialog.value = 'rename' }
async function doRename() {
  const n = renameText.value.trim()
  if (!n) return
  T.value.name = n
  if (T.value.id && getEntry(T.value.id) && canWrite(T.value.scope)) {
    await renameEntry(T.value.id, n)
    await saveCurrent()
  }
  dialog.value = null
}
async function duplicate() {
  close()
  const copy = JSON.parse(JSON.stringify(T.value))
  copy.id = null
  copy.scope = null
  copy.name = uniqueName(`${T.value.name} (copie)`)
  openTemplate(copy, { asNew: true })
  dialog.value = 'saveas'
}
async function remove() {
  close()
  if (!T.value.id || !canWrite(T.value.scope)) return
  if (!confirm(`Supprimer définitivement le modèle « ${T.value.name} » ?`)) return
  await removeFromLibrary(T.value.id)
  T.value.id = null
  T.value.scope = null
  toast('Modèle supprimé de la bibliothèque (il reste ouvert, non enregistré)')
}
function openDialog() { close(); dialog.value = 'open' }
function onPick(tpl) {
  if (!confirmDiscard()) return
  openTemplate(tpl, { asNew: tpl.scope === 'file' })
  dialog.value = null
  toast(`Modèle « ${tpl.name} » ouvert`)
}
function onNew() {
  close()
  dialog.value = null
  if (confirmDiscard()) newTemplate()
}
async function onFile(e) {
  const f = e.target.files?.[0]
  e.target.value = ''
  if (!f) return
  try {
    const tpl = await readTemplateFile(f)
    if (confirmDiscard()) importTemplate(tpl)
  } catch (err) {
    toast(err.message, 'error')
  }
}
function onKey(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault()
    if (e.shiftKey) saveAsDialog(); else save()
  }
}
defineExpose({ onKey })
</script>

<template>
  <div class="tmenu" @focusout="(e) => { if (!e.currentTarget.contains(e.relatedTarget)) open = false }">
    <button class="tbtn" :class="{ on: open }" title="Modèle : ouvrir, enregistrer, renommer…" @click="open = !open">
      <Icon name="folder" :size="15" />
      <span class="tn">{{ T.name }}</span>
      <span v-if="scopeInfo" class="sb" :class="'b-' + T.scope">{{ scopeInfo.badge }}</span>
      <span v-if="dirty" class="dot" title="Modifications non enregistrées"></span>
      <Icon name="chevronDown" :size="13" />
    </button>
    <div v-if="open" class="menu" tabindex="-1">
      <button @click="save"><Icon name="save" :size="15" />Enregistrer<span class="k">Ctrl S</span></button>
      <button @click="saveAsDialog"><Icon name="copy" :size="15" />Enregistrer sous…<span class="k">Maj Ctrl S</span></button>
      <button @click="renameDialog"><Icon name="edit" :size="15" />Renommer…</button>
      <button @click="duplicate"><Icon name="copy" :size="15" />Dupliquer dans mes modèles…</button>
      <button :disabled="!writable" @click="remove"><Icon name="trash" :size="15" />Supprimer de la bibliothèque</button>
      <hr />
      <button @click="openDialog"><Icon name="folder" :size="15" />Ouvrir un modèle…</button>
      <button @click="onNew"><Icon name="fileNew" :size="15" />Nouveau modèle</button>
      <hr />
      <button @click="close(); fileInput.click()"><Icon name="upload" :size="15" />Charger un fichier JSON…</button>
      <button @click="close(); exportTemplate()"><Icon name="download" :size="15" />Exporter en fichier JSON</button>
      <p v-if="T.scope && !writable && T.scope !== 'file'" class="mnote">
        Modèle partagé en lecture seule : « Enregistrer » créera une copie dans vos modèles.
      </p>
    </div>
    <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="onFile" />

    <SaveDialog v-if="dialog === 'save' || dialog === 'saveas'" :name="dialog === 'save' && !T.id ? T.name : (T.scope && !writable ? uniqueName(T.name) : T.name)"
      :title="dialog === 'save' ? 'Enregistrer le modèle' : 'Enregistrer sous…'" @save="doSave" @close="dialog = null" />

    <Modal v-if="dialog === 'rename'" title="Renommer le modèle" @close="dialog = null">
      <input v-model="renameText" class="input" style="height:34px;font-size:13px" autofocus @keydown.enter="doRename" />
      <p v-if="T.scope && !writable" class="hint" style="margin-top:8px">Ce modèle partagé n'est pas modifiable : le nouveau nom s'appliquera à votre copie lors de l'enregistrement.</p>
      <template #footer>
        <button class="btn ghost" @click="dialog = null">Annuler</button>
        <button class="btn primary" @click="doRename">Renommer</button>
      </template>
    </Modal>

    <Modal v-if="dialog === 'open'" title="Ouvrir un modèle" wide @close="dialog = null">
      <TemplatePicker :record="records[0]" :selected-id="T.id" pick-label="Ouvrir" @pick="onPick" @create="onNew" />
    </Modal>
  </div>
</template>

<style scoped>
.tmenu { position: relative; min-width: 0; }
.tbtn {
  display: flex; align-items: center; gap: 6px; height: 28px; max-width: 300px; padding: 0 8px;
  border: 1px solid transparent; border-radius: var(--radius-sm); background: transparent; color: var(--text);
}
.tbtn:hover, .tbtn.on { border-color: var(--border-strong); background: var(--panel); }
.tn { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.sb { flex: none; font-size: 10px; font-weight: 600; padding: 0 6px; border-radius: 8px; background: #eef0f3; color: var(--text-2); }
.b-national { color: #1c47b8; } .b-region { color: #8a4b00; } .b-personal { color: #2f6b3a; } .b-file { color: #6b3fa0; }
.dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: #e08a00; }
.menu {
  position: absolute; left: 0; top: 34px; z-index: 150; width: 290px; padding: 6px; display: flex; flex-direction: column;
  background: var(--panel); border: 1px solid var(--border); border-radius: 10px; box-shadow: var(--shadow-pop); outline: none;
}
.menu button {
  display: flex; align-items: center; gap: 9px; height: 30px; padding: 0 8px; border: 0; border-radius: 6px;
  background: transparent; text-align: left; font-size: 12.5px;
}
.menu button:hover { background: var(--accent-soft); color: var(--accent); }
.menu button:disabled { opacity: .4; pointer-events: none; }
.k { margin-left: auto; font-size: 10.5px; color: var(--text-3); }
hr { border: 0; border-top: 1px solid var(--border); margin: 5px 2px; width: auto; }
.mnote { margin: 6px 6px 2px; font-size: 11px; color: var(--text-3); line-height: 1.35; }
</style>
