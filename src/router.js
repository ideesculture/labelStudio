// Hash router: #/imprimer[/<id>|/fichier], #/editeur[/<id>], #/configuration[/<table>], #/installation
import { reactive, computed } from 'vue'
import { CONTEXTS } from './data/context.js'
import { device } from './lib/device.js'
import { toast } from './toast.js'
import { apiMode, boot } from './lib/api.js'
import { selection } from './lib/selection.js'
import { t } from './lib/i18n.js'

// templateId: #/imprimer/<id> (or “fichier”) and #/editeur/<id>; table: #/configuration/<table>
export const route = reactive({ name: 'editor', templateId: null, table: null })
// Demo: simulated origin of the selection (?from=set|search)
export const ctx = reactive({ from: 'set', fromUrl: false })

const NAMES = { imprimer: 'print', editeur: 'editor', configuration: 'config', installation: 'install' }
const PATHS = { print: 'imprimer', editor: 'editeur', config: 'configuration', install: 'installation' }

// From the start-up state, which the installation screen refreshes; the demo allows everything
const ALL_RIGHTS = { print: true, editTemplates: true, manageShared: true, configure: true }
export const status = reactive({
  schema: computed(() => (apiMode ? (boot.schema && boot.schema.state) || 'error' : 'ok')),
  engine: computed(() => (apiMode ? (boot.engine && boot.engine.state) || 'missing' : 'ok')),
  rights: computed(() => (apiMode ? boot.rights || {} : ALL_RIGHTS)),
})
/** Right granted, not on a tablet, and database not newer than the code. */
export const editAllowed = () => !device.tablet && status.schema !== 'newer' && !!(status.rights.editTemplates || status.rights.manageShared)

function redirect(name, why) {
  route.name = name
  route.templateId = null
  route.table = null
  history.replaceState(null, '', `${location.pathname}${location.search}#/${PATHS[name]}`)
  if (why) setTimeout(() => toast(why), 0)
}

function parse() {
  const h = location.hash.replace(/^#\/?/, '')
  const [path, param] = h.split('/')
  const def = apiMode ? (boot.route && NAMES[boot.route]) || 'print' : ctx.fromUrl || device.tablet ? 'print' : 'editor'
  route.name = NAMES[path] || def
  route.templateId = route.name === 'config' ? null : param || null
  route.table = route.name === 'config' ? param || null : null
  // Schema absent, incomplete or outdated: installation screen only
  if (['absent', 'error', 'outdated'].includes(status.schema) || (route.name !== 'install' && route.name !== 'config' && status.engine !== 'ok')) {
    if (route.name !== 'install') redirect('install')
    return
  }
  if (route.name === 'config' && !status.rights.configure) return redirect('print', t('Configuration is reserved for labelStudio administrators'))
  // Tablets only generate labels
  if (device.tablet && (route.name === 'editor' || route.name === 'config')) return redirect('print', t('Templates can only be edited on a computer'))
  if (route.name === 'editor' && !editAllowed()) return redirect('print', t('You are not allowed to edit templates'))
}
/** Also follows the changes of the address; returns the function that stops following them. */
export function initRouter() {
  // demo only: the plugin has a real selection
  const from = import.meta.env.MODE !== 'production' ? new URLSearchParams(location.search).get('from') : null
  Object.assign(ctx, { from: CONTEXTS[from] ? from : 'set', fromUrl: !!CONTEXTS[from] })
  parse()
  window.addEventListener('hashchange', parse)
  return () => window.removeEventListener('hashchange', parse)
}

/** param: template id (print, editor) or table (configuration). */
export function go(name, param = null) {
  const target = '#/' + (PATHS[name] || 'imprimer') + (param ? '/' + param : '')
  if (location.hash === target) parse()
  else location.hash = target
}

export const context = () => (apiMode ? selection : CONTEXTS[ctx.from])

// Demo only: switches the origin without reloading
export function setContext(origin) {
  ctx.from = origin
  const p = new URLSearchParams(location.search)
  p.set('from', origin)
  history.replaceState(null, '', `${location.pathname}?${p}${location.hash}`)
}
