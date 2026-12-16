// Draft in the local storage, which every account and instance of the same web origin share: it is linked to the library
// only for the same user and instance. An in-place save sends the original revision (CONFLICT if it changed)
import { reactive } from 'vue'
import { normalizeTemplate, createDefaultTemplate } from '../lib/template.js'
import { apiMode, boot } from '../lib/api.js'
import { readItem, writeItem, removeItem } from '../lib/storage.js'
import { selection } from '../lib/selection.js'
import { state } from './state.js'

const LS_TPL = 'labelstudio.template.v1'
const LS_ORIGIN = 'labelstudio.template.origin.v1'

/** User and instance (plugin), or the demo. */
const owner = () => (apiMode ? { user: boot.user?.id ?? null, instance: boot.apiBase } : { user: null, instance: 'demo' })

/** Library version the open template starts from; serverId and revision: plugin only. */
export const origin = reactive({ id: null, serverId: null, revision: null })

function writeOrigin() {
  writeItem(LS_ORIGIN, JSON.stringify({ ...owner(), id: origin.id, serverId: origin.serverId, revision: origin.revision }))
}

export function setOrigin(entry) {
  Object.assign(origin, entry ? { id: entry.id, serverId: entry.serverId ?? null, revision: entry.revision ?? null } : { id: null, serverId: null, revision: null })
  writeOrigin()
}

function readOrigin() {
  try {
    const o = JSON.parse(readItem(LS_ORIGIN) || 'null')
    return o && typeof o === 'object' ? o : null
  } catch {
    return null
  }
}

/** The template will be saved as a new one. */
export function detach(tpl) {
  tpl.id = null
  if (tpl.scope !== 'file') tpl.scope = null
}

/** The owner is written with the draft, so that another account never loads it. */
export function writeDraft(json) {
  writeItem(LS_TPL, json)
  writeOrigin()
}

/** Never call it on a session expiry or with unsaved changes: the draft then holds work that its owner finds again. */
export function clearDraft() {
  removeItem(LS_TPL)
  removeItem(LS_ORIGIN)
}

/** Returns true when it puts a default template: no draft, or a draft of another user or instance (not shown). */
export function loadDraft() {
  try {
    const raw = readItem(LS_TPL)
    const saved = readOrigin()
    const own = owner()
    const foreign = saved && (saved.user !== own.user || saved.instance !== own.instance)
    if (raw && !foreign) {
      const tpl = normalizeTemplate(JSON.parse(raw))
      // Detached without a known origin (old drafts); initLibrary checks that the entry still exists
      if (tpl.id && saved && saved.id === tpl.id) Object.assign(origin, { id: saved.id, serverId: saved.serverId ?? null, revision: saved.revision ?? null })
      else detach(tpl)
      state.template = tpl
      return false
    }
  } catch (e) {
    console.warn('Unreadable local template, default template loaded', e)
  }
  // Plugin: only the background band until the field catalogue is known
  state.template = apiMode ? createDefaultTemplate({ table: selection.table || 'ca_objects', keys: {} }) : createDefaultTemplate()
  return true
}
