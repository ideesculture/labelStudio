// Draft of the editor kept in the local storage (the template being edited), with its origin kept next to it
// (not in the template JSON): who and where it was edited, and the library version it starts from. The local
// storage is shared by every account and every instance served from the same web origin: a draft is only
// linked to the library for the same user on the same instance, and an in-place save sends the revision of
// that version (the server answers CONFLICT if it changed).
import { reactive } from 'vue'
import { normalizeTemplate, createDefaultTemplate } from '../lib/template.js'
import { apiMode, boot } from '../lib/api.js'
import { selection } from '../lib/selection.js'
import { state } from './state.js'

const LS_TPL = 'labelstudio.template.v1'
const LS_ORIGIN = 'labelstudio.template.origin.v1'

/** Owner of the draft: user and instance (plugin), or the demo. */
const owner = () => (apiMode ? { user: boot.user?.id ?? null, instance: boot.apiBase } : { user: null, instance: 'demo' })

/** Library version the open template starts from: id (library), serverId and revision (plugin). */
export const origin = reactive({ id: null, serverId: null, revision: null })

function writeOrigin() {
  try {
    localStorage.setItem(LS_ORIGIN, JSON.stringify({ ...owner(), id: origin.id, serverId: origin.serverId, revision: origin.revision }))
  } catch (e) {
    console.warn(e)
  }
}

/** Sets the origin from a library entry (null: template not linked to the library). */
export function setOrigin(entry) {
  Object.assign(origin, entry ? { id: entry.id, serverId: entry.serverId ?? null, revision: entry.revision ?? null } : { id: null, serverId: null, revision: null })
  writeOrigin()
}

function readOrigin() {
  try {
    const o = JSON.parse(localStorage.getItem(LS_ORIGIN) || 'null')
    return o && typeof o === 'object' ? o : null
  } catch {
    return null
  }
}

/** Cuts the link between a template and the library: it will be saved as a new template. */
export function detach(tpl) {
  tpl.id = null
  if (tpl.scope !== 'file') tpl.scope = null
}

/** Writes the template (JSON text) as the draft; the owner is written with it, so that another account never takes it over. */
export function writeDraft(json) {
  try {
    localStorage.setItem(LS_TPL, json)
    state.ui.savedAt = Date.now()
  } catch (e) {
    console.warn(e)
  }
  writeOrigin()
}

/**
 * Puts the draft of the previous session in the editor. Without a draft, or with a draft left by another user
 * or on another instance (not shown), a default template: returns true in that case.
 */
export function loadDraft() {
  try {
    const raw = localStorage.getItem(LS_TPL)
    const saved = readOrigin()
    const own = owner()
    const foreign = saved && (saved.user !== own.user || saved.instance !== own.instance)
    if (raw && !foreign) {
      const tpl = normalizeTemplate(JSON.parse(raw))
      // Linked again only with a known origin (drafts written before it existed are detached);
      // initLibrary then checks that the entry still exists
      if (tpl.id && saved && saved.id === tpl.id) Object.assign(origin, { id: saved.id, serverId: saved.serverId ?? null, revision: saved.revision ?? null })
      else detach(tpl)
      state.template = tpl
      return false
    }
  } catch (e) {
    console.warn('Unreadable local template, default template loaded', e)
  }
  // Plugin: only the background band until the field catalogue is known (editor/document.js)
  state.template = apiMode ? createDefaultTemplate({ table: selection.table || 'ca_objects', keys: {} }) : createDefaultTemplate()
  return true
}
