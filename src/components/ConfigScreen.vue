<script setup>
// Screen #/configuration[/<table>] (configure right, CONTRAT.md § b.3 and e.6): fields offered in the editor,
// per table and per type (checkboxes, label, renamable groups, drag-and-drop order), and main settings.
// A group exists on the server side only through its fields (group property of each field, rank): an empty group is not saved.
// Without the plugin (demo) and as long as batch L2 has not delivered the catalogue, the data is simulated.
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { api, apiMode } from '../lib/api'
import { route, go } from '../router'
import { closeApp } from '../lib/host'
import { GROUPS } from '../data/catalog'
import { toast } from '../store'
import { t } from '../lib/i18n'
import { norm, firstFreeName } from '../lib/text'
import Icon from './Icon.vue'

const DEMO_TABLES = [
  { table: 'ca_objects', name: 'Objets', types: [{ code: 'contenant', name: 'Contenant' }, { code: 'mobilier', name: 'Mobilier' }, { code: 'prelevement', name: 'Prélèvement' }] },
  { table: 'ca_collections', name: 'Collections', types: [{ code: 'operations', name: 'Opération' }] },
  { table: 'ca_storage_locations', name: 'Emplacements', types: [{ code: 'palette', name: 'Palette' }, { code: 'tablette', name: 'Tablette' }] },
  { table: 'ca_entities', name: 'Entités', types: [{ code: 'ind', name: 'Personne' }, { code: 'org', name: 'Organisme' }] },
]
function demoFields() {
  let rank = 0
  return GROUPS.flatMap((g) => g.fields.filter((f) => !f.kind).map((f) => ({
    key: 't_' + f.key, label: f.label, group: g.label, kind: 'template', template: 'demo:' + f.key,
    enabled: !/poids|volume|classe/.test(f.key), rank: rank++, source: 'default', typeCode: null,
  })))
}

const tables = ref([])
const table = ref(route.templateId || 'ca_objects')
const type = ref('')
// Groups in display order: [{ id, name, fields }]; the order of the fields is that of the groups, then of the rows
const groups = ref([])
let groupSeq = 0
const fields = computed(() => groups.value.flatMap((g) => g.fields))
function buildGroups(list) {
  const empty = groups.value.filter((g) => !g.fields.length)
  const by = new Map()
  for (const f of [...list].sort((a, b) => a.rank - b.rank)) {
    const name = f.group || t('Record')
    if (!by.has(name)) by.set(name, [])
    by.get(name).push(f)
  }
  groups.value = [...by.entries()].map(([name, fs]) => ({ id: ++groupSeq, name, fields: fs }))
  for (const g of empty) if (!by.has(g.name)) groups.value.push(g)
}
const loading = ref(false)
// Unsaved changes: to the fields of the table and type shown, and to the settings
const fieldsDirty = ref(false)
const settingsDirty = ref(false)
// The fields shown were read from the server (not while loading, nor after a failed reading): only then may
// they be saved, since an empty list sent to FieldsSave brings the table back to the default catalogue
const fieldsLoaded = ref(false)
const fieldsError = ref(null)
// Settings read from the server: otherwise the defaults shown must not be saved over the real ones
const settingsLoaded = ref(!apiMode)
const canSave = computed(() => !loading.value
  && ((fieldsDirty.value && fieldsLoaded.value) || (settingsDirty.value && settingsLoaded.value)))
const q = ref('')
const settings = ref({ singlePageEngine: 'server', openMode: 'iframe' })

async function loadTables() {
  tables.value = apiMode ? (await api.get('Tables')).data : DEMO_TABLES
  if (!tables.value.some((tb) => tb.table === table.value)) table.value = tables.value[0]?.table || 'ca_objects'
}
// Sequence number of the latest reading of the fields: the answer to an older request is ignored
let fieldsSeq = 0
async function loadFields() {
  const n = ++fieldsSeq
  loading.value = true
  fieldsLoaded.value = false
  fieldsError.value = null
  groups.value = []
  try {
    const list = apiMode
      ? (await api.get('Fields', { table: table.value, type: type.value || null, mode: 'config' })).data.fields
      : demoFields()
    if (n !== fieldsSeq) return
    buildGroups(list)
    fieldsDirty.value = false
    fieldsLoaded.value = true
  } catch (e) {
    if (n !== fieldsSeq) return
    fieldsError.value = e
    toast(e.message, 'error')
  } finally {
    if (n === fieldsSeq) loading.value = false
  }
}
async function loadSettings() {
  if (!apiMode) return
  settings.value = (await api.get('Settings')).data
  settingsLoaded.value = true
}
// Reading at the opening: tables and fields of the first table, then settings. A failure is shown with
// “Retry”, which reads again only what is missing (fields being edited are not read over)
let tablesLoaded = false
const startError = ref(null)
async function start() {
  startError.value = null
  try {
    if (!tablesLoaded) {
      await loadTables()
      tablesLoaded = true
      await loadFields()
    }
    if (!settingsLoaded.value) await loadSettings()
  } catch (e) {
    startError.value = e
    toast(e.message, 'error')
  }
}
onMounted(start)
// Changes of table or type made here (going back after a refusal, type reset with the table): no reading
let quiet = false
watch([table, type], ([tb], [oldTable, oldType]) => {
  if (quiet) {
    quiet = false
    return
  }
  if (fieldsDirty.value) {
    if (!confirm(t('The changes to the fields have not been saved. Discard them?'))) {
      quiet = true
      table.value = oldTable
      type.value = oldType
      return
    }
    // discarded: no second question if the table or the type changes again while the fields load
    fieldsDirty.value = false
  }
  // the types of the previous table do not apply to this one: a single reading, for all types
  if (tb !== oldTable && type.value) {
    quiet = true
    type.value = ''
  }
  loadFields()
  if (route.templateId !== table.value) history.replaceState(null, '', `${location.pathname}${location.search}#/configuration/${table.value}`)
})

const types = computed(() => tables.value.find((tb) => tb.table === table.value)?.types || [])
const matches = (f) => !q.value || norm(f.label + ' ' + f.key).includes(norm(q.value))
const shown = (g) => g.fields.filter(matches)
const enabledCount = computed(() => fields.value.filter((f) => f.enabled).length)
function setAll(list, on) { for (const f of list) f.enabled = on; fieldsDirty.value = true }

/* ---------- groups: add, rename, move, remove ---------- */

function addGroup() {
  const names = new Set(groups.value.map((x) => x.name))
  const g = { id: ++groupSeq, name: firstFreeName(t('New group'), names, (b, n) => `${b} ${n}`), fields: [] }
  groups.value.push(g)
  nextTick(() => { const el = document.querySelector(`[data-group="${g.id}"] .gname`); if (el) { el.focus(); el.select() } })
}
// Rename: an empty name is refused; the name of another group merges the two
function renameGroup(g, value) {
  const name = String(value).trim().slice(0, 100)
  if (!name || name === g.name) return
  const other = groups.value.find((x) => x !== g && x.name === name)
  if (other) {
    other.fields.push(...g.fields)
    groups.value.splice(groups.value.indexOf(g), 1)
    for (const f of other.fields) f.group = name
  } else {
    g.name = name
    for (const f of g.fields) f.group = name
  }
  fieldsDirty.value = true
}
function moveGroup(g, d) {
  const i = groups.value.indexOf(g)
  const j = i + d
  if (j < 0 || j >= groups.value.length) return
  groups.value.splice(i, 1)
  groups.value.splice(j, 0, g)
  fieldsDirty.value = true
}
function removeGroup(g) {
  if (!g.fields.length) groups.value.splice(groups.value.indexOf(g), 1)
}

/* ---------- fields: drag and drop by the handle, or keyboard arrows on the handle ---------- */

const drag = ref(null) // field being moved
const over = ref(null) // target: { key, pos: 'before' | 'after' } or { group: id }
function place(f, g, ref_ = null, pos = 'after') {
  if (ref_ === f) return
  const from = groups.value.find((x) => x.fields.includes(f))
  if (from) from.fields.splice(from.fields.indexOf(f), 1)
  const i = ref_ ? g.fields.indexOf(ref_) + (pos === 'after' ? 1 : 0) : g.fields.length
  g.fields.splice(i, 0, f)
  f.group = g.name
  fieldsDirty.value = true
}
function onDragStart(e, f) {
  drag.value = f
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', f.key)
  const row = e.currentTarget.closest('.row')
  if (row) e.dataTransfer.setDragImage(row, 12, 12)
}
function onDragEnd() { drag.value = null; over.value = null }
function rowPos(e) {
  const r = e.currentTarget.getBoundingClientRect()
  return e.clientY < r.top + r.height / 2 ? 'before' : 'after'
}
function onRowOver(e, f) {
  if (!drag.value) return
  e.preventDefault()
  e.stopPropagation()
  over.value = { key: f.key, pos: rowPos(e) }
}
function onRowDrop(e, g, f) {
  if (!drag.value) return
  e.preventDefault()
  e.stopPropagation()
  place(drag.value, g, f, rowPos(e))
  onDragEnd()
}
function onGroupOver(e, g) {
  if (!drag.value) return
  e.preventDefault()
  over.value = { group: g.id }
}
function onGroupDrop(e, g) {
  if (!drag.value) return
  e.preventDefault()
  place(drag.value, g)
  onDragEnd()
}
// Keyboard: up or down arrow on the handle; at the end of a group, the field moves to the neighbouring group
function step(f, d) {
  const gi = groups.value.findIndex((x) => x.fields.includes(f))
  const g = groups.value[gi]
  const i = g.fields.indexOf(f)
  const j = i + d
  if (j >= 0 && j < g.fields.length) {
    g.fields.splice(i, 1)
    g.fields.splice(j, 0, f)
    fieldsDirty.value = true
  } else {
    const to = groups.value[gi + d]
    if (!to) return
    g.fields.splice(i, 1)
    if (d < 0) to.fields.push(f); else to.fields.unshift(f)
    f.group = to.name
    fieldsDirty.value = true
  }
  nextTick(() => { const el = document.querySelector(`[data-field="${CSS.escape(f.key)}"] .grip`); if (el) el.focus() })
}
async function save() {
  if (!canSave.value) return
  const n = fieldsSeq
  // only what was read and then changed is sent: settings alone are saved without FieldsSave
  const sendFields = fieldsDirty.value && fieldsLoaded.value
  const sendSettings = settingsDirty.value && settingsLoaded.value
  try {
    if (apiMode && sendFields) {
      const body = { table: table.value, type: type.value || null, fields: groups.value.flatMap((g) => g.fields.map((f) => ({ f, group: g.name }))).map(({ f, group }, k) => ({
        key: f.key, enabled: f.enabled, rank: k, label: f.label, group,
        definition: f.source === 'custom' ? (f.kind === 'bundle' ? { kind: 'bundle', bundle: f.bundle } : { kind: 'template', template: f.template, options: f.options }) : null,
      })) }
      const saved = (await api.post('FieldsSave', body)).data.fields
      // another table or type chosen while saving: the list shown is no longer this one
      if (n === fieldsSeq) buildGroups(saved)
    }
    if (apiMode && sendSettings) {
      await api.post('SettingsSave', { singlePageEngine: settings.value.singlePageEngine, openMode: settings.value.openMode })
    }
    if (sendFields && n === fieldsSeq) fieldsDirty.value = false
    if (sendSettings) settingsDirty.value = false
    toast(apiMode ? t('Configuration saved') : t('Demo: nothing is saved'))
  } catch (e) { toast(e.message, 'error') }
}
</script>

<template>
  <div class="config">
    <header class="bar">
      <span class="brand"><Icon name="label" :size="18" />labelStudio</span>
      <span class="title">{{ t('Configuration') }}</span>
      <span class="spacer"></span>
      <button class="link" @click="go('install')"><Icon name="shield" :size="14" />{{ t('Installation') }}</button>
      <button class="link" @click="go('print')"><Icon name="print" :size="14" />{{ t('Print labels') }}</button>
      <button class="link" @click="closeApp()"><Icon name="close" :size="14" />{{ t('Close') }}</button>
    </header>
    <main>
      <p v-if="!apiMode" class="note"><Icon name="flask" :size="15" /><span>{{ t('Demo: simulated catalogue (the real catalogue is computed by the plugin).') }}</span></p>
      <p v-if="startError" class="note warn start-error">
        <Icon name="warning" :size="15" /><span>{{ t('The configuration could not be read: {message}', { message: startError.message }) }}</span>
        <button class="btn small" @click="start">{{ t('Retry') }}</button>
      </p>
      <section>
        <h1>{{ t('Fields offered in the editor') }}</h1>
        <div class="filters">
          <label>{{ t('Table') }}
            <select v-model="table" class="select"><option v-for="tb in tables" :key="tb.table" :value="tb.table">{{ tb.name }}</option></select>
          </label>
          <label>{{ t('Type') }}
            <select v-model="type" class="select"><option value="">{{ t('All types') }}</option><option v-for="ty in types" :key="ty.code" :value="ty.code">{{ ty.name }}</option></select>
          </label>
          <input v-model="q" class="input search" type="search" :placeholder="t('Search for a field')" />
          <span class="count">{{ t('{n} / {total} fields offered', { n: enabledCount, total: fields.length }) }}</span>
        </div>
        <p class="hint">{{ t('The settings of a type add to those of “All types”. A saved template keeps its own copy of the fields: it can still be printed identically.') }}</p>
        <p class="hint">{{ t('The groups are those of the editor palette. To arrange a field, drag it by its handle, within its group or to another one; with the keyboard, use the up and down arrows on the handle. An empty group is not saved.') }}</p>
        <div v-if="loading" class="hint">{{ t('Loading…') }}</div>
        <p v-else-if="fieldsError" class="note warn fields-error">
          <Icon name="warning" :size="15" /><span>{{ t('The fields could not be read: {message}', { message: fieldsError.message }) }}</span>
          <button class="btn small" @click="loadFields">{{ t('Retry') }}</button>
        </p>
        <div
          v-for="(g, gi) in groups" v-show="!q || shown(g).length" :key="g.id" class="group" :data-group="g.id"
          :class="{ target: over && over.group === g.id }" @dragover="onGroupOver($event, g)" @drop="onGroupDrop($event, g)"
        >
          <div class="ghead">
            <input class="input gname" type="text" maxlength="100" :value="g.name" :title="t('Group name')" @change="renameGroup(g, $event.target.value); $event.target.value = g.name" @keydown.enter="$event.target.blur()" />
            <span class="gcount">{{ g.fields.length }}</span>
            <span class="spacer"></span>
            <button class="link small" @click="setAll(shown(g), true)">{{ t('Check all') }}</button>
            <button class="link small" @click="setAll(shown(g), false)">{{ t('Uncheck all') }}</button>
            <button class="icon-btn sm" :title="t('Move group up')" :disabled="gi === 0" @click="moveGroup(g, -1)"><Icon name="chevronUp" :size="13" /></button>
            <button class="icon-btn sm" :title="t('Move group down')" :disabled="gi === groups.length - 1" @click="moveGroup(g, 1)"><Icon name="chevronDown" :size="13" /></button>
            <button v-if="!g.fields.length" class="icon-btn sm" :title="t('Remove this empty group')" @click="removeGroup(g)"><Icon name="close" :size="13" /></button>
          </div>
          <div
            v-for="f in shown(g)" :key="f.key" class="row" :data-field="f.key"
            :class="{ off: !f.enabled, dragging: drag === f, before: over && over.key === f.key && over.pos === 'before', after: over && over.key === f.key && over.pos === 'after' }"
            @dragover="onRowOver($event, f)" @drop="onRowDrop($event, g, f)"
          >
            <input v-model="f.enabled" type="checkbox" :title="f.enabled ? t('Offered in the editor') : t('Hidden in the editor')" @change="fieldsDirty = true" />
            <input v-model="f.label" class="input lbl" type="text" maxlength="255" @input="fieldsDirty = true" />
            <code class="key" :title="f.kind === 'template' ? f.template : f.bundle">{{ f.key }}</code>
            <span v-if="f.source === 'custom'" class="src">{{ t('added') }}</span>
            <button
              class="grip" type="button" draggable="true" :title="t('Drag to move (or up and down arrows)')" :aria-label="t('Move the field')"
              @dragstart="onDragStart($event, f)" @dragend="onDragEnd" @keydown.up.prevent="step(f, -1)" @keydown.down.prevent="step(f, 1)"
            ><Icon name="grip" :size="15" /></button>
          </div>
          <p v-if="!g.fields.length" class="empty">{{ t('Empty group: drag fields here.') }}</p>
        </div>
        <div class="addg"><button class="btn ghost small" @click="addGroup"><Icon name="plus" :size="13" />{{ t('Add a group') }}</button></div>
      </section>
      <section>
        <h2>{{ t('Settings') }}</h2>
        <label class="opt"><input v-model="settings.singlePageEngine" type="radio" value="server" @change="settingsDirty = true" /> {{ t('Every print job produces a PDF on the server (recommended)') }}</label>
        <label class="opt"><input v-model="settings.singlePageEngine" type="radio" value="browser" @change="settingsDirty = true" /> {{ t('A single sheet is printed by the browser') }}</label>
        <label class="opt"><input v-model="settings.openMode" type="radio" value="iframe" @change="settingsDirty = true" /> {{ t('Open labelStudio on top of the CollectiveAccess page') }}</label>
        <label class="opt"><input v-model="settings.openMode" type="radio" value="tab" @change="settingsDirty = true" /> {{ t('Open labelStudio in a new tab') }}</label>
      </section>
      <div class="actions"><button class="btn primary" :disabled="!canSave" @click="save"><Icon name="save" :size="15" />{{ t('Save') }}</button></div>
    </main>
  </div>
</template>

<style scoped>
.config { height: 100vh; overflow-y: auto; background: var(--bg); font-size: 13px; }
.bar { display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 16px; background: var(--accent); color: #fff; }
.brand { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
.title { opacity: .85; }
.spacer { flex: 1; }
.bar .link { color: #e6edff; background: transparent; border: 0; display: inline-flex; gap: 6px; align-items: center; }
main { max-width: 980px; margin: 0 auto; padding: 28px 24px 60px; }
section { background: #fff; border: 1px solid var(--border, #e3e6ea); border-radius: 10px; padding: 18px 22px; margin-bottom: 18px; }
h1 { font-size: 18px; margin: 0 0 12px; }
h2 { font-size: 15px; margin: 0 0 10px; }
.filters { display: flex; gap: 14px; align-items: flex-end; flex-wrap: wrap; }
.filters label { display: flex; flex-direction: column; gap: 4px; color: var(--text-2); }
.search { width: 220px; }
.count { margin-left: auto; color: var(--text-2); }
.hint { color: var(--text-2); }
.group { margin-top: 14px; border-radius: 6px; }
.group.target { outline: 2px dashed var(--accent); outline-offset: 3px; }
.ghead { display: flex; gap: 10px; align-items: center; padding: 4px 0; border-bottom: 1px solid #eef0f3; }
.gname { font-weight: 600; width: 280px; max-width: 45%; border-color: transparent; background: transparent; }
.gname:hover, .gname:focus { border-color: var(--border, #e3e6ea); background: #fff; }
.gcount { color: var(--text-2); font-size: 11px; }
.row { display: flex; gap: 10px; align-items: center; padding: 3px 0; border-top: 2px solid transparent; border-bottom: 2px solid transparent; }
.row.before { border-top-color: var(--accent); }
.row.after { border-bottom-color: var(--accent); }
.row.dragging { opacity: .4; }
.grip { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 24px; border: 0; border-radius: 5px; background: transparent; color: var(--text-2); cursor: grab; }
.grip:hover, .grip:focus-visible { background: #eef0f3; color: inherit; }
.grip:active { cursor: grabbing; }
.empty { margin: 6px 0; padding: 10px; border: 1px dashed var(--border, #e3e6ea); border-radius: 6px; color: var(--text-2); text-align: center; }
.addg { margin-top: 14px; }
.row.off .lbl { color: var(--text-2); }
.lbl { flex: 1; max-width: 360px; }
.key { color: var(--text-2); font-size: 11px; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.src { color: var(--text-2); font-size: 11px; }
.opt { display: flex; gap: 8px; align-items: center; padding: 3px 0; }
.actions { display: flex; justify-content: flex-end; }
.note { display: flex; gap: 8px; align-items: center; }
</style>
