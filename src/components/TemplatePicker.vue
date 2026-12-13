<script setup>
import { ref, computed, useId } from 'vue'
import {
  byScope, SCOPES, spaces, canWrite, duplicateEntry, readTemplateFile, saveFileToMine,
} from '../lib/library'
import { norm } from '../lib/text'
import { computeLayout } from '../lib/engine'
import { fmt } from '../lib/units'
// rename and delete go through the store, which keeps the template open in the editor in step
import { renameInLibrary, removeInLibrary } from '../store'
import { toast } from '../toast'
import { reportError } from '../errors'
import Icon from './Icon.vue'
import TextSlots from './TextSlots.vue'
import Modal from './Modal.vue'
import TemplateThumb from './TemplateThumb.vue'
import { t, tn } from '../lib/i18n'
import { onTabKeydown } from '../lib/tabs'

const props = defineProps({
  record: { type: Object, default: null },
  selectedId: { type: String, default: null },
  initialTab: { type: String, default: 'shared' },
  pickLabel: { type: String, default: t('Choose') },
  // "Create a template": only with the right to edit templates (D1)
  canCreate: { type: Boolean, default: true },
})
const emit = defineEmits(['pick', 'create'])

const TABS = [
  { id: 'shared', icon: 'users', label: t('Shared templates'), hint: t('Defined by administrators, for your group or for the whole institution') },
  { id: 'personal', icon: 'user', label: t('My templates'), hint: t('Your personal templates, which you can edit') },
  { id: 'file', icon: 'fileUp', label: t('Load a file'), hint: t('A template you received or exported, in .json format') },
]
const tab = ref(props.initialTab)
const q = ref('')
const tabIds = TABS.map((tb) => tb.id)
const uid = useId()
const tabId = (id) => `${uid}-tab-${id}`
const panelId = `${uid}-panel`
function selectTab(id) {
  tab.value = id
  q.value = ''
}

const filter = (list) => {
  const n = norm(q.value.trim())
  return n ? list.filter((e) => norm(e.name).includes(n)) : list
}
const counts = computed(() => ({
  shared: byScope('national').length + byScope('region').length,
  personal: byScope('personal').length,
}))
const showSearch = computed(() => (tab.value === 'shared' ? counts.value.shared : counts.value.personal) > 6)
const sections = computed(() => {
  if (tab.value === 'shared') {
    return [
      // group section hidden for users with no group, unless they can see such templates anyway
      ...(spaces.hasGroup || byScope('region').length ? [{ id: 'region', title: spaces.groupTitle, sub: spaces.groupCode ? t('Group {code}', { code: spaces.groupCode }) : '', items: filter(byScope('region')) }] : []),
      { id: 'national', title: spaces.wording.all, sub: spaces.wording.allHint, items: filter(byScope('national')) },
    ]
  }
  if (tab.value === 'personal') return [{ id: 'personal', title: '', items: filter(byScope('personal')) }]
  return []
})

function info(tpl) {
  const lay = computeLayout(tpl.sheet, tpl.label)
  const paper = tpl.sheet.paper === 'custom' ? t('Custom paper') : tpl.sheet.paper
  return {
    size: `${fmt(tpl.label.width, 1)} × ${fmt(tpl.label.height, 1)} mm`,
    paper: tpl.sheet.orientation === 'landscape' ? t('{paper} landscape', { paper }) : paper,
    per: lay.perPage,
  }
}

// Badge of a card: the group name when the user belongs to several groups, otherwise the badge of the scope
const badgeOf = (e) => (e.scope === 'region' && spaces.myGroups.length > 1 && e.group ? e.group.name : SCOPES[e.scope].badge)
// Line under the preview of a template read from a file
function fileInfo(tpl) {
  const { size, paper, per } = info(tpl)
  return tn('{size} · {paper} · {per} per sheet · {n} element', '{size} · {paper} · {per} per sheet · {n} elements', tpl.elements.length, { size, paper, per })
}

/* ---------- Card actions ---------- */
const renaming = ref(null)
function startRename(e) { renaming.value = { id: e.id, name: e.name } }
async function confirmRename() {
  const r = renaming.value
  try {
    if (r && r.name.trim()) await renameInLibrary(r.id, r.name.trim())
    renaming.value = null
  } catch (err) {
    reportError(err, t('The template could not be renamed.'), 'TemplatePicker.rename')
  }
}
async function dup(e) {
  try {
    const d = await duplicateEntry(e.id)
    if (!d) return
    toast(t('“{name}” added to My templates', { name: d.name }))
    tab.value = 'personal'
  } catch (err) {
    reportError(err, t('The template could not be duplicated.'), 'TemplatePicker.duplicate')
  }
}
async function del(e) {
  if (!confirm(t('Delete the template “{name}”? This cannot be undone.', { name: e.name }))) return
  try {
    await removeInLibrary(e.id)
    toast(t('Template deleted'))
  } catch (err) {
    reportError(err, t('The template could not be deleted.'), 'TemplatePicker.delete')
  }
}

/* ---------- File import ---------- */
const fileInput = ref(null)
const fileTpl = ref(null)
const fileError = ref('')
const over = ref(false)
async function loadFile(f) {
  fileError.value = ''
  fileTpl.value = null
  try {
    fileTpl.value = await readTemplateFile(f)
  } catch (err) {
    fileError.value = err.message
  }
}
function onDrop(e) {
  over.value = false
  const f = e.dataTransfer.files?.[0]
  if (f) loadFile(f)
}
async function saveFile() {
  let e
  try {
    e = await saveFileToMine(fileTpl.value)
  } catch (err) {
    reportError(err, t('The template could not be saved.'), 'TemplatePicker.saveFile')
    return
  }
  toast(t('“{name}” saved to My templates', { name: e.name }))
  fileTpl.value = null
  tab.value = 'personal'
}
</script>

<template>
  <div class="picker">
    <div class="tabs" role="tablist" @keydown="onTabKeydown($event, tabIds, tab, selectTab)">
      <button v-for="tb in TABS" :id="tabId(tb.id)" :key="tb.id" type="button" role="tab" class="tab" :class="{ on: tab === tb.id }"
        :aria-selected="tab === tb.id" :aria-controls="panelId" :tabindex="tab === tb.id ? 0 : -1" @click="selectTab(tb.id)">
        <span class="tico"><Icon :name="tb.icon" :size="18" /></span>
        <span class="ttxt">
          <span class="tlabel">{{ tb.label }}<span v-if="tb.id !== 'file'" class="tcount">{{ counts[tb.id] }}</span></span>
          <span class="thint">{{ tb.hint }}</span>
        </span>
      </button>
    </div>

    <div :id="panelId" class="panel" role="tabpanel" :aria-labelledby="tabId(tab)">
      <label v-if="showSearch" class="search">
        <Icon name="search" :size="15" />
        <input v-model="q" :placeholder="t('Filter templates by name')" :aria-label="t('Filter templates by name')" spellcheck="false" />
      </label>

      <!-- Shared / personal -->
      <template v-if="tab !== 'file'">
        <section v-for="s in sections" :key="s.id" class="section">
          <h3 v-if="s.title"><Icon :name="SCOPES[s.id].icon" :size="15" />{{ s.title }}<span v-if="s.sub" class="muted"> · {{ s.sub }}</span></h3>
          <div class="grid">
            <article v-for="e in s.items" :key="e.id" class="card" :class="{ sel: e.id === selectedId }" tabindex="0"
              @click="emit('pick', e.template)" @keydown.enter="emit('pick', e.template)">
              <div class="preview"><TemplateThumb :template="e.template" :record="record" :max-w="236" :max-h="128" /></div>
              <div class="meta">
                <div class="nrow"><span class="name" :title="e.name">{{ e.name }}</span><span class="badge" :class="'b-' + e.scope">{{ badgeOf(e) }}</span></div>
                <div class="sub">{{ t('{size} · {paper} · {per} per sheet', { size: info(e.template).size, paper: info(e.template).paper, per: info(e.template).per }) }}</div>
              </div>
              <div class="actions" @click.stop>
                <button class="icon-btn sm" :title="SCOPES[e.scope].shared ? t('Duplicate into my templates to adapt it') : t('Duplicate')"
                  :aria-label="SCOPES[e.scope].shared ? t('Duplicate into my templates to adapt it') : t('Duplicate')" @click="dup(e)"><Icon name="copy" :size="14" /></button>
                <template v-if="canWrite(e.scope)">
                  <button class="icon-btn sm" :title="t('Rename')" :aria-label="t('Rename')" @click="startRename(e)"><Icon name="edit" :size="14" /></button>
                  <button class="icon-btn sm danger" :title="t('Delete')" :aria-label="t('Delete')" @click="del(e)"><Icon name="trash" :size="14" /></button>
                </template>
              </div>
            </article>
            <button v-if="s.id === 'personal' && !q && canCreate" class="card create" @click="emit('create')">
              <span class="cplus"><Icon name="plus" :size="20" /></span>
              <span class="name">{{ t('Create a template') }}</span>
              <span class="sub">{{ t('Opens the editor with a blank template') }}</span>
            </button>
          </div>
          <p v-if="!s.items.length && (s.id !== 'personal' || q)" class="empty">
            {{ q ? t('No template matches this filter.') : t('No template in this category yet.') }}
          </p>
        </section>
        <p v-if="tab === 'shared'" class="foot-hint">
          <Icon name="info" :size="13" />
          {{ t('Shared templates cannot be edited here: duplicate them into “My templates” to adapt them.') }}
          <template v-if="canWrite('national')">{{ ' ' + t('Administrator mode is on: you can rename or delete them.') }}</template>
        </p>
      </template>

      <!-- File -->
      <section v-else class="section file">
        <div v-if="!fileTpl" class="drop" :class="{ over }" role="button" tabindex="0" @dragover.prevent="over = true" @dragleave="over = false"
          @drop.prevent="onDrop" @click="fileInput.click()" @keydown.enter.prevent="fileInput.click()" @keydown.space.prevent="fileInput.click()">
          <Icon name="fileUp" :size="30" :stroke="1.5" />
          <strong>{{ t('Drop a template file here') }}</strong>
          <span><TextSlots :text="t('or {link} on your computer (.json)')"><template #link><u>{{ t('choose a file') }}</u></template></TextSlots></span>
          <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="loadFile($event.target.files[0]); $event.target.value = ''" />
        </div>
        <div v-if="fileError" class="note warn"><Icon name="warning" :size="15" /><span>{{ fileError }}</span></div>
        <div v-if="fileTpl" class="fpreview">
          <div class="fthumb"><TemplateThumb :template="fileTpl" :record="record" :max-w="420" :max-h="260" /></div>
          <div class="finfo">
            <span class="badge b-file">{{ t('File') }}</span>
            <div class="fname">{{ fileTpl.name }}</div>
            <div class="sub">{{ fileInfo(fileTpl) }}</div>
            <div class="fbtns">
              <button class="btn primary" @click="emit('pick', fileTpl)"><Icon name="check" :size="15" />{{ t('{action} this template', { action: pickLabel }) }}</button>
              <button class="btn" @click="saveFile"><Icon name="save" :size="15" />{{ t('Save to My templates') }}</button>
              <button class="btn ghost" @click="fileTpl = null">{{ t('Choose another file') }}</button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <Modal v-if="renaming" :title="t('Rename template')" @close="renaming = null">
      <input v-model="renaming.name" class="input big" :aria-label="t('Template name')" autofocus @keydown.enter="confirmRename" />
      <template #footer>
        <button class="btn ghost" @click="renaming = null">{{ t('Cancel') }}</button>
        <button class="btn primary" @click="confirmRename">{{ t('Rename') }}</button>
      </template>
    </Modal>
  </div>
</template>

<style scoped>
.picker { display: flex; flex-direction: column; gap: 16px; }
.panel { display: flex; flex-direction: column; gap: 16px; }
.tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.tab {
  display: flex; align-items: flex-start; gap: 12px; text-align: left; padding: 12px 14px;
  border: 1px solid var(--border-strong); border-radius: 10px; background: var(--panel);
  transition: border-color .12s, box-shadow .12s, background .12s;
}
.tab:hover { border-color: #aeb6c0; }
.tab.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent); }
.tico { flex: none; width: 36px; height: 36px; border-radius: 9px; display: grid; place-items: center; background: #eef0f3; color: var(--text-2); }
.tab.on .tico { background: var(--accent); color: #fff; }
.ttxt { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.tlabel { font-weight: 650; font-size: 14px; display: flex; align-items: center; gap: 6px; }
.tab.on .tlabel { color: var(--accent); }
.tcount { font-size: 11px; font-weight: 600; color: var(--text-3); background: #eef0f3; border-radius: 9px; padding: 0 6px; }
.thint { font-size: 12px; color: var(--text-2); line-height: 1.35; }
.search {
  display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 10px; max-width: 360px;
  border: 1px solid var(--border-strong); border-radius: 8px; color: var(--text-3); background: var(--panel);
}
.search:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft-2); }
.search input { flex: 1; border: 0; outline: none; background: transparent; font-size: 13px; }
.section h3 { display: flex; align-items: center; gap: 7px; margin: 4px 0 10px; font-size: 13px; font-weight: 650; }
.section + .section { margin-top: 6px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.card {
  position: relative; display: flex; flex-direction: column; text-align: left; cursor: pointer;
  border: 1px solid var(--border); border-radius: 10px; background: var(--panel); overflow: hidden;
  transition: border-color .12s, box-shadow .12s, transform .12s;
}
.card:hover { border-color: #aeb6c0; box-shadow: 0 6px 20px rgba(16, 24, 40, .10); }
.card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.card.sel { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.preview { height: 150px; display: grid; place-items: center; background: #eef0f3; padding: 10px; }
.meta { padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 3px; }
.name { font-weight: 600; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sub { font-size: 12px; color: var(--text-2); }
.nrow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.nrow .name { flex: 1; min-width: 0; }
.badge { flex: none; font-size: 10.5px; font-weight: 600; padding: 1px 7px; border-radius: 9px; background: #eef0f3; color: var(--text-2); }
.b-national { color: var(--accent-hover); }
.b-region { color: #8a4b00; }
.b-personal { color: #2f6b3a; }
.b-file { color: #6b3fa0; align-self: flex-start; }
.actions { position: absolute; top: 6px; right: 6px; display: flex; gap: 2px; padding: 2px; border-radius: 7px; background: rgba(255, 255, 255, .95); box-shadow: 0 1px 4px rgba(16, 24, 40, .15); opacity: 0; transition: opacity .12s; }
.card:hover .actions, .card:focus-within .actions { opacity: 1; }
.create { align-items: center; justify-content: center; gap: 6px; min-height: 200px; border-style: dashed; border-width: 1.5px; color: var(--text-2); }
.create:hover { color: var(--accent); border-color: var(--accent); }
.cplus { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
.empty { color: var(--text-3); margin: 4px 0 0; }
.foot-hint { display: flex; align-items: center; gap: 6px; color: var(--text-3); font-size: 12px; margin: 0; }
.drop {
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 40px 20px; cursor: pointer; text-align: center;
  border: 1.5px dashed var(--border-strong); border-radius: 12px; color: var(--text-2); background: var(--panel-2);
  transition: border-color .12s, background .12s;
}
.drop:hover, .drop.over { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.drop strong { font-size: 14px; color: var(--text); }
.file { display: flex; flex-direction: column; gap: 12px; }
.fpreview { display: flex; gap: 24px; align-items: center; padding: 16px; border: 1px solid var(--border); border-radius: 12px; }
.fthumb { flex: none; min-width: 200px; display: grid; place-items: center; padding: 16px; background: #eef0f3; border-radius: 8px; }
.finfo { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.fname { font-size: 16px; font-weight: 650; }
.fbtns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.fbtns .btn { height: 32px; padding: 0 12px; }
.input.big { height: 34px; font-size: 13px; }
</style>
