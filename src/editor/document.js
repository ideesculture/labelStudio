// Template open in the editor as a library document: open, new, save, save as, rename, delete, import and
// export a file; changes not saved (dirty). Plugin: field catalogue of the template's table for the palette.
import { shallowRef, computed, watch } from 'vue'
import { state } from './state.js'
import { origin, setOrigin, detach, writeDraft } from './draft.js'
import { resetHistory } from './history.js'
import { canonWithoutImages, copyImages, sameImages } from './snapshot.js'
import { createDefaultTemplate, normalizeTemplate, toSchemaV2 } from '../lib/template.js'
import { apiMode } from '../lib/api.js'
import { selection } from '../lib/selection.js'
import { catalog, loadCatalog, fieldDefinition } from '../lib/catalog.js'
import { loadLibrary, getEntry, saveToLibrary, renameEntry, removeFromLibrary, canWrite } from '../lib/library.js'
import { toast } from '../toast.js'
import { t } from '../lib/i18n.js'

// Delay before the address of an exported file is released (the download has started by then)
const REVOKE_DELAY_MS = 1000

/**
 * Default template. Demo: fictitious fields. Plugin: fields from the table's catalogue, found in
 * nearly every instance (number, label, related people, location); a field missing from the
 * catalogue is simply left out, so that no unknown field appears in a new template.
 */
export async function defaultTemplate(table) {
  if (!apiMode) return createDefaultTemplate()
  const tbl = table || 'ca_objects'
  await loadCatalog(tbl, null)
  const list = catalog.table === tbl ? catalog.fields : []
  const has = (k) => list.some((f) => f.key === k)
  const first = (...ks) => ks.find(has) || null
  const keys = {
    idno: first(tbl + '.idno', tbl + '.idno_stub'),
    label: first(tbl + '.preferred_labels', tbl + '.preferred_labels.displayname', tbl + '.preferred_labels.name'),
    people: first('t_ca_entities_preferred_labels'),
    place: first('t_emplacement', 't_ca_storage_locations_preferred_labels', 't_parent_preferred_labels'),
  }
  const fields = {}
  for (const k of Object.values(keys)) if (k) fields[k] = fieldDefinition(k)
  return createDefaultTemplate({ table: tbl, keys, fields })
}

/**
 * Plugin: field catalogue of the palette, read once the selection of the host page is known. App.vue only
 * reads the selection when the plugin is usable, so nothing is asked before the installation, and the
 * catalogue is read as soon as the installation is done, without reloading the page (loadCatalog keeps a
 * catalogue already read). pristine: the editor started without a draft; as soon as the catalogue is known,
 * the default template gets its fields, unless the user has already edited or opened something else.
 */
export function initDocument({ pristine }) {
  if (!apiMode) return
  watch(() => [state.template.table || selection.table, selection.ready], ([tbl, ready]) => {
    if (ready) loadCatalog(tbl, state.template.types?.[0] || null)
  }, { immediate: true })
  if (pristine) {
    const initial = JSON.stringify(state.template)
    const stop = watch(() => catalog.fields.length, async (n) => {
      if (!n) return
      stop()
      const tpl = await defaultTemplate(catalog.table)
      if (JSON.stringify(state.template) === initial) openTemplate(tpl, { asNew: true })
    })
  }
}

// Saved version of the open template (null: never saved): canonical JSON without the images, and the images
// apart, so that the test below, run at every change, does not serialize the images (editor/snapshot.js)
const saved = shallowRef(null)
function markSaved(tpl) {
  saved.value = tpl ? { doc: canonWithoutImages(tpl), images: copyImages(tpl.images) } : null
}
export const dirty = computed(() => !saved.value || canonWithoutImages(state.template) !== saved.value.doc
  || !sameImages(state.template.images, saved.value.images))
// In-place save: template of the library, writable, and opened from it in this editor (known origin)
export const canSaveInPlace = computed(() => !!state.template.id && origin.id === state.template.id
  && !!getEntry(state.template.id) && canWrite(state.template.scope))

export async function initLibrary(table = null) {
  await loadLibrary(table)
  const e = state.template.id ? getEntry(state.template.id) : null
  // plugin: same template on the server, and a revision to send back
  const linked = e && origin.id === e.id && (!apiMode || (origin.serverId === e.serverId && origin.revision != null))
  if (linked) markSaved(e.template)
  else if (state.template.id) {
    detach(state.template)
    setOrigin(null)
  }
}

// Loads a template into the editor (new undo history)
export function openTemplate(tpl, { asNew = false } = {}) {
  state.template = normalizeTemplate(JSON.parse(JSON.stringify(tpl)))
  state.ui.selected = []
  markSaved(asNew ? null : state.template)
  setOrigin(!asNew && state.template.id ? getEntry(state.template.id) : null)
  resetHistory()
}

export async function newTemplate(table = null) {
  const tpl = await defaultTemplate(table || state.template.table || selection.table || 'ca_objects')
  openTemplate(tpl, { asNew: true })
}

export async function saveCurrent() {
  if (!canSaveInPlace.value) return false
  // revision of the version the editor started from, not the latest one read in the library
  const e = await saveToLibrary(state.template, state.template.scope, null, origin.revision)
  markSaved(e.template)
  setOrigin(e)
  writeDraft(JSON.stringify(state.template))
  toast(t('Template “{name}” saved', { name: state.template.name }))
  return true
}

export async function saveAs(name, scope, groupId = null) {
  // Saved from a copy: if the request fails, the open template keeps its name and its library link
  const draft = { ...state.template, name, id: null }
  const e = await saveToLibrary(draft, scope, groupId)
  state.template.name = name
  state.template.id = e.id
  state.template.scope = scope
  markSaved(e.template)
  setOrigin(e)
  resetHistory()
  toast(t('Template “{name}” saved', { name }))
}

/**
 * Renames the open template. Saved in the library: only the stored name changes (the content being edited
 * is not saved); otherwise the new name applies on the next save. Throws if the library refuses.
 */
export async function renameCurrent(name) {
  if (canSaveInPlace.value) {
    const id = state.template.id
    await renameEntry(id, name, origin.revision)
    state.template.name = name
    const e = getEntry(id)
    if (e) markSaved(e.template)
    setOrigin(e)
    return
  }
  state.template.name = name
}

/**
 * Renames a library entry from the library window. When it is the template open in the editor, and the
 * editor holds the same revision as the library, the open template follows: new name and new revision.
 * Otherwise (editor behind the library) its origin is left as it is: its next save will meet the conflict.
 */
export async function renameInLibrary(id, name) {
  const before = getEntry(id)
  const inStep = !!before && state.template.id === id && origin.id === id && origin.revision === (before.revision ?? null)
  await renameEntry(id, name)
  const e = getEntry(id)
  if (!inStep || !e || e.name !== name) return
  state.template.name = name
  markSaved(e.template)
  setOrigin(e)
}

/** Deletes a library entry; the template open in the editor, if it is that one, stays open, unsaved. */
export async function removeInLibrary(id) {
  await removeFromLibrary(id)
  if (state.template.id !== id || getEntry(id)) return
  detach(state.template)
  setOrigin(null)
}

export function exportTemplate() {
  const data = JSON.stringify(toSchemaV2(state.template), null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const a = document.createElement('a')
  const slug = (state.template.name || 'modele')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
  a.href = URL.createObjectURL(blob)
  a.download = slug ? t('label-{slug}.json', { slug }) : t('label-template.json')
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), REVOKE_DELAY_MS)
  toast(t('Template exported'))
}

export function importTemplate(json) {
  const tpl = normalizeTemplate(typeof json === 'string' ? JSON.parse(json) : json)
  tpl.id = null
  tpl.scope = 'file'
  openTemplate(tpl, { asNew: true })
  toast(t('Template “{name}” loaded from the file', { name: tpl.name }))
}
