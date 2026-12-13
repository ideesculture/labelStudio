<script setup>
// Screen #/configuration[/<table>] (configure right, CONTRAT.md § b.3 and e.6): fields offered in the editor,
// per table and per type (checkboxes, label, renamable groups, drag-and-drop order), and main settings.
// Groups of fields: composables/useFieldGroups.js; reading and saving: composables/useFieldConfig.js.
// Without the plugin (demo) and as long as batch L2 has not delivered the catalogue, the data is simulated.
import { ref, onMounted, nextTick } from 'vue'
import { apiMode } from '../lib/api'
import { route, go } from '../router'
import { closeApp } from '../lib/host'
import { t } from '../lib/i18n'
import { norm } from '../lib/text'
import { useFieldGroups } from '../composables/useFieldGroups'
import { useFieldConfig } from '../composables/useFieldConfig'
import Icon from './Icon.vue'

const fg = useFieldGroups()
const { groups, fields, enabledCount, touch, setAll, renameGroup, moveGroup, removeGroup, place } = fg
const {
  tables, table, type, types, settings, settingsDirty, loading, fieldsError, startError, canSave, start, loadFields, save,
} = useFieldConfig(fg, route.table)
onMounted(start)

const q = ref('')
const matches = (f) => !q.value || norm(f.label + ' ' + f.key).includes(norm(q.value))
const shown = (g) => g.fields.filter(matches)

function addGroup() {
  const g = fg.addGroup()
  nextTick(() => { const el = document.querySelector(`[data-group="${g.id}"] .gname`); if (el) { el.focus(); el.select() } })
}

/* ---------- fields: drag and drop by the handle, or keyboard arrows on the handle ---------- */

const drag = ref(null) // field being moved
const over = ref(null) // target: { key, pos: 'before' | 'after' } or { group: id }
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
  if (!fg.step(f, d)) return
  nextTick(() => { const el = document.querySelector(`[data-field="${CSS.escape(f.key)}"] .grip`); if (el) el.focus() })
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
          <input v-model="q" class="input search" type="search" :placeholder="t('Search for a field')" :aria-label="t('Search for a field')" />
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
            <input class="input gname" type="text" maxlength="100" :value="g.name"
              :title="t('Group name')" :aria-label="t('Group name')"
              @change="renameGroup(g, $event.target.value); $event.target.value = g.name" @keydown.enter="$event.target.blur()" />
            <span class="gcount">{{ g.fields.length }}</span>
            <span class="spacer"></span>
            <button class="link small" @click="setAll(shown(g), true)">{{ t('Check all') }}</button>
            <button class="link small" @click="setAll(shown(g), false)">{{ t('Uncheck all') }}</button>
            <button class="icon-btn sm" :title="t('Move group up')" :aria-label="t('Move group up')" :disabled="gi === 0" @click="moveGroup(g, -1)"><Icon name="chevronUp" :size="13" /></button>
            <button class="icon-btn sm" :title="t('Move group down')" :aria-label="t('Move group down')"
              :disabled="gi === groups.length - 1" @click="moveGroup(g, 1)"><Icon name="chevronDown" :size="13" /></button>
            <button v-if="!g.fields.length" class="icon-btn sm" :title="t('Remove this empty group')" :aria-label="t('Remove this empty group')"
              @click="removeGroup(g)"><Icon name="close" :size="13" /></button>
          </div>
          <div
            v-for="f in shown(g)" :key="f.key" class="row" :data-field="f.key"
            :class="{ off: !f.enabled, dragging: drag === f, before: over && over.key === f.key && over.pos === 'before', after: over && over.key === f.key && over.pos === 'after' }"
            @dragover="onRowOver($event, f)" @drop="onRowDrop($event, g, f)"
          >
            <input v-model="f.enabled" type="checkbox" :title="f.enabled ? t('Offered in the editor') : t('Hidden in the editor')"
              :aria-label="t('Offer {key} in the editor', { key: f.key })" @change="touch" />
            <input v-model="f.label" class="input lbl" type="text" maxlength="255" :aria-label="t('Label of {key}', { key: f.key })" @input="touch" />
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
