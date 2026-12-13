<script setup>
import { ref, computed, nextTick, useId } from 'vue'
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
const button = ref(null)
const menu = ref(null)
const menuId = useId()
const dialog = ref(null) // 'save' | 'saveas' | 'rename' | 'open'
const renameText = ref('')
const fileInput = ref(null)

const tpl = computed(() => state.template)
const scopeInfo = computed(() => (tpl.value.scope ? SCOPES[tpl.value.scope] : null))
const writable = computed(() => canSaveInPlace.value)

// Menu closed; the focus goes back to its button when it was in the menu (an item chosen, Escape), so that a
// dialog opened by the item gives the focus back to the button when it closes
function close() {
  const inMenu = !!menu.value && menu.value.contains(document.activeElement)
  open.value = false
  if (inMenu) button.value?.focus()
}

/* ---------- Keyboard of the menu (WAI-ARIA menu button pattern) ---------- */
const menuItems = () => (menu.value ? [...menu.value.querySelectorAll('[role="menuitem"]:not(:disabled)')] : [])
async function openMenu(at = 'first') {
  open.value = true
  await nextTick()
  const items = menuItems()
  items[at === 'last' ? items.length - 1 : 0]?.focus()
}
function toggle() {
  if (open.value) close()
  else openMenu()
}
// Arrows on the button open the menu on its first (down) or last (up) item
function onButtonKey(e) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  e.preventDefault()
  e.stopPropagation()
  openMenu(e.key === 'ArrowUp' ? 'last' : 'first')
}
// In the menu: arrows (wrapping), Home and End move between the items; Escape closes. These keys do not reach
// the shortcuts of the editor (arrows move the selected elements, Escape clears the selection)
function onMenuKey(e) {
  const items = menuItems()
  const i = items.indexOf(document.activeElement)
  // focus on no item (menu container): down goes to the first one, up to the last one
  const to = { ArrowDown: i + 1, ArrowUp: i === -1 ? items.length - 1 : i - 1, Home: 0, End: items.length - 1 }[e.key]
  if (to !== undefined && items.length) {
    e.preventDefault()
    e.stopPropagation()
    items[(to + items.length) % items.length].focus()
  }
}
function onEscape(e) {
  if (!open.value) return
  e.stopPropagation()
  close()
}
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
function renameDialog() { close(); renameText.value = tpl.value.name; dialog.value = 'rename' }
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
  const copy = JSON.parse(JSON.stringify(tpl.value))
  copy.id = null
  copy.scope = null
  copy.name = uniqueName(t('{name} (copy)', { name: tpl.value.name }))
  openTemplate(copy, { asNew: true })
  dialog.value = 'saveas'
}
async function remove() {
  close()
  if (!tpl.value.id || !canWrite(tpl.value.scope)) return
  if (!confirm(t('Permanently delete the template “{name}”?', { name: tpl.value.name }))) return
  try {
    // the open template is detached from the library by the store
    await removeInLibrary(tpl.value.id)
  } catch (err) {
    reportError(err, t('The template could not be deleted.'), 'TemplateMenu.remove')
    return
  }
  toast(t('Template deleted from the library (it stays open, unsaved)'))
}
function openDialog() { close(); dialog.value = 'open' }
function onPick(picked) {
  if (!confirmDiscard()) return
  openTemplate(picked, { asNew: picked.scope === 'file' })
  dialog.value = null
  toast(t('Template “{name}” opened', { name: picked.name }))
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
    const imported = await readTemplateFile(f)
    if (confirmDiscard()) importTemplate(imported)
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
  <div class="tmenu" @keydown.esc="onEscape" @focusout="(e) => { if (!e.currentTarget.contains(e.relatedTarget)) open = false }">
    <button ref="button" class="tbtn" :class="{ on: open }" :title="t('Template: open, save, rename…')" aria-haspopup="menu"
      :aria-expanded="open" :aria-controls="open ? menuId : null" @click="toggle" @keydown="onButtonKey">
      <Icon name="folder" :size="15" />
      <span class="tn">{{ tpl.name }}</span>
      <span v-if="scopeInfo" class="sb" :class="'b-' + tpl.scope">{{ scopeInfo.badge }}</span>
      <span v-if="dirty" class="dot" role="img" :title="t('Unsaved changes')" :aria-label="t('Unsaved changes')"></span>
      <Icon name="chevronDown" :size="13" />
    </button>
    <div v-if="open" class="menu" tabindex="-1" @keydown="onMenuKey">
      <div :id="menuId" ref="menu" class="items" role="menu" :aria-label="t('Template')"
          :aria-describedby="tpl.scope && !writable && tpl.scope !== 'file' ? menuId + '-note' : null">
        <button role="menuitem" tabindex="-1" @click="save"><Icon name="save" :size="15" />{{ t('Save') }}<span class="k">Ctrl S</span></button>
        <button role="menuitem" tabindex="-1" @click="saveAsDialog"><Icon name="copy" :size="15" />{{ t('Save as…') }}<span class="k">{{ t('Shift Ctrl S') }}</span></button>
        <button role="menuitem" tabindex="-1" @click="renameDialog"><Icon name="edit" :size="15" />{{ t('Rename…') }}</button>
        <button role="menuitem" tabindex="-1" @click="duplicate"><Icon name="copy" :size="15" />{{ t('Duplicate into my templates…') }}</button>
        <button role="menuitem" tabindex="-1" :disabled="!writable" @click="remove"><Icon name="trash" :size="15" />{{ t('Delete from the library') }}</button>
        <hr role="separator" />
        <button role="menuitem" tabindex="-1" @click="openDialog"><Icon name="folder" :size="15" />{{ t('Open a template…') }}</button>
        <button role="menuitem" tabindex="-1" @click="onNew"><Icon name="fileNew" :size="15" />{{ t('New template') }}</button>
        <hr role="separator" />
        <button role="menuitem" tabindex="-1" @click="close(); fileInput.click()"><Icon name="upload" :size="15" />{{ t('Load a JSON file…') }}</button>
        <button role="menuitem" tabindex="-1" @click="close(); exportTemplate()"><Icon name="download" :size="15" />{{ t('Export as a JSON file') }}</button>
      </div>
      <p v-if="tpl.scope && !writable && tpl.scope !== 'file'" :id="menuId + '-note'" class="mnote">
        {{ t('Read-only shared template: “Save” will create a copy in your templates.') }}
      </p>
    </div>
    <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="onFile" />

    <SaveDialog v-if="dialog === 'save' || dialog === 'saveas'" :name="dialog === 'save' && !tpl.id ? tpl.name : (tpl.scope && !writable ? uniqueName(tpl.name) : tpl.name)"
      :title="dialog === 'save' ? t('Save template') : t('Save as…')" @save="doSave" @close="dialog = null" />

    <Modal v-if="dialog === 'rename'" :title="t('Rename template')" @close="dialog = null">
      <input v-model="renameText" class="input" style="height:34px;font-size:13px" :aria-label="t('Template name')" autofocus @keydown.enter="doRename" />
      <p v-if="tpl.scope && !writable" class="hint" style="margin-top:8px">{{ t('This shared template cannot be edited: the new name will apply to your copy when you save.') }}</p>
      <template #footer>
        <button class="btn ghost" @click="dialog = null">{{ t('Cancel') }}</button>
        <button class="btn primary" @click="doRename">{{ t('Rename') }}</button>
      </template>
    </Modal>

    <Modal v-if="dialog === 'open'" :title="t('Open a template')" wide @close="dialog = null">
      <TemplatePicker :record="records[0]" :selected-id="tpl.id" :pick-label="t('Open')" @pick="onPick" @create="onNew" />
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
.b-national { color: var(--accent-hover); } .b-region { color: #8a4b00; } .b-personal { color: #2f6b3a; } .b-file { color: #6b3fa0; }
.dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: #e08a00; }
.menu {
  position: absolute; left: 0; top: 34px; z-index: 150; width: 290px; padding: 6px; display: flex; flex-direction: column;
  background: var(--panel); border: 1px solid var(--border); border-radius: 10px; box-shadow: var(--shadow-pop); outline: none;
}
.items { display: flex; flex-direction: column; }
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
