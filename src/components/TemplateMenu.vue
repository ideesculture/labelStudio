<script setup>
import { ref, computed } from 'vue'
import {
  state, records, dirty, canSaveInPlace, saveCurrent, saveAs, renameCurrent, removeInLibrary, openTemplate, newTemplate, importTemplate,
  exportTemplate,
} from '../store'
import { toast } from '../toast'
import { SCOPES, canWrite, uniqueName, readTemplateFile } from '../lib/library'
import { reportError } from '../errors'
import Icon from './Icon.vue'
import Modal from './Modal.vue'
import SaveDialog from './SaveDialog.vue'
import TemplatePicker from './TemplatePicker.vue'
import { t } from '../lib/i18n'

const open = ref(false)
const dialog = ref(null) // 'save' | 'saveas' | 'rename' | 'open'
const renameText = ref('')
const fileInput = ref(null)

const T = computed(() => state.template)
const scopeInfo = computed(() => (T.value.scope ? SCOPES[T.value.scope] : null))
const writable = computed(() => canSaveInPlace.value)

function close() { open.value = false }
function confirmDiscard() {
  return !dirty.value || confirm(t('The current template has unsaved changes. Continue anyway?'))
}

// The library template was changed by someone else since it was opened (server answer CONFLICT)
const isConflict = (err) => err?.code === 'CONFLICT'

async function save() {
  close()
  try {
    if (!(await saveCurrent())) dialog.value = 'save'
  } catch (err) {
    if (isConflict(err)) {
      // your version is kept: offered under another name
      toast(t('This template was changed by someone else since you opened it. Save your version under another name.'), 'error')
      dialog.value = 'saveas'
      return
    }
    reportError(err, t('The template could not be saved.'), 'TemplateMenu.save')
  }
}
function saveAsDialog() { close(); dialog.value = 'saveas' }
async function doSave({ name, scope, groupId }) {
  dialog.value = null
  try {
    await saveAs(name, scope, groupId)
  } catch (err) {
    reportError(err, t('The template could not be saved.'), 'TemplateMenu.saveAs')
  }
}
function renameDialog() { close(); renameText.value = T.value.name; dialog.value = 'rename' }
async function doRename() {
  const n = renameText.value.trim()
  if (!n) return
  try {
    // Renames the stored template without saving the content being edited
    await renameCurrent(n)
    dialog.value = null
  } catch (err) {
    if (isConflict(err)) toast(t('This template was changed by someone else since you opened it: open it again before renaming it.'), 'error')
    else reportError(err, t('The template could not be renamed.'), 'TemplateMenu.rename')
  }
}
async function duplicate() {
  close()
  const copy = JSON.parse(JSON.stringify(T.value))
  copy.id = null
  copy.scope = null
  copy.name = uniqueName(t('{name} (copy)', { name: T.value.name }))
  openTemplate(copy, { asNew: true })
  dialog.value = 'saveas'
}
async function remove() {
  close()
  if (!T.value.id || !canWrite(T.value.scope)) return
  if (!confirm(t('Permanently delete the template “{name}”?', { name: T.value.name }))) return
  try {
    // the open template is detached from the library by the store
    await removeInLibrary(T.value.id)
  } catch (err) {
    reportError(err, t('The template could not be deleted.'), 'TemplateMenu.remove')
    return
  }
  toast(t('Template deleted from the library (it stays open, unsaved)'))
}
function openDialog() { close(); dialog.value = 'open' }
function onPick(tpl) {
  if (!confirmDiscard()) return
  openTemplate(tpl, { asNew: tpl.scope === 'file' })
  dialog.value = null
  toast(t('Template “{name}” opened', { name: tpl.name }))
}
async function onNew() {
  close()
  dialog.value = null
  if (!confirmDiscard()) return
  try {
    await newTemplate()
  } catch (err) {
    reportError(err, t('The new template could not be created.'), 'TemplateMenu.new')
  }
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
    <button class="tbtn" :class="{ on: open }" :title="t('Template: open, save, rename…')" @click="open = !open">
      <Icon name="folder" :size="15" />
      <span class="tn">{{ T.name }}</span>
      <span v-if="scopeInfo" class="sb" :class="'b-' + T.scope">{{ scopeInfo.badge }}</span>
      <span v-if="dirty" class="dot" :title="t('Unsaved changes')"></span>
      <Icon name="chevronDown" :size="13" />
    </button>
    <div v-if="open" class="menu" tabindex="-1">
      <button @click="save"><Icon name="save" :size="15" />{{ t('Save') }}<span class="k">Ctrl S</span></button>
      <button @click="saveAsDialog"><Icon name="copy" :size="15" />{{ t('Save as…') }}<span class="k">{{ t('Shift Ctrl S') }}</span></button>
      <button @click="renameDialog"><Icon name="edit" :size="15" />{{ t('Rename…') }}</button>
      <button @click="duplicate"><Icon name="copy" :size="15" />{{ t('Duplicate into my templates…') }}</button>
      <button :disabled="!writable" @click="remove"><Icon name="trash" :size="15" />{{ t('Delete from the library') }}</button>
      <hr />
      <button @click="openDialog"><Icon name="folder" :size="15" />{{ t('Open a template…') }}</button>
      <button @click="onNew"><Icon name="fileNew" :size="15" />{{ t('New template') }}</button>
      <hr />
      <button @click="close(); fileInput.click()"><Icon name="upload" :size="15" />{{ t('Load a JSON file…') }}</button>
      <button @click="close(); exportTemplate()"><Icon name="download" :size="15" />{{ t('Export as a JSON file') }}</button>
      <p v-if="T.scope && !writable && T.scope !== 'file'" class="mnote">
        {{ t('Read-only shared template: “Save” will create a copy in your templates.') }}
      </p>
    </div>
    <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="onFile" />

    <SaveDialog v-if="dialog === 'save' || dialog === 'saveas'" :name="dialog === 'save' && !T.id ? T.name : (T.scope && !writable ? uniqueName(T.name) : T.name)"
      :title="dialog === 'save' ? t('Save template') : t('Save as…')" @save="doSave" @close="dialog = null" />

    <Modal v-if="dialog === 'rename'" :title="t('Rename template')" @close="dialog = null">
      <input v-model="renameText" class="input" style="height:34px;font-size:13px" autofocus @keydown.enter="doRename" />
      <p v-if="T.scope && !writable" class="hint" style="margin-top:8px">{{ t('This shared template cannot be edited: the new name will apply to your copy when you save.') }}</p>
      <template #footer>
        <button class="btn ghost" @click="dialog = null">{{ t('Cancel') }}</button>
        <button class="btn primary" @click="doRename">{{ t('Rename') }}</button>
      </template>
    </Modal>

    <Modal v-if="dialog === 'open'" :title="t('Open a template')" wide @close="dialog = null">
      <TemplatePicker :record="records[0]" :selected-id="T.id" :pick-label="t('Open')" @pick="onPick" @create="onNew" />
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
