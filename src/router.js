// Fragment (hash) router (CONTRAT.md § b.3 and g.4): #/imprimer[/<id>|/fichier], #/editeur[/<id>],
// #/configuration[/<table>], #/installation.
import { reactive } from 'vue'
import { CONTEXTS } from './data/context.js'
import { device } from './lib/device.js'
import { toast } from './store.js'
import { apiMode } from './lib/api.js'
import { selection } from './lib/selection.js'
import { t } from './lib/i18n.js'

const params = new URLSearchParams(location.search)
const from = params.get('from')

export const route = reactive({ name: 'editor', templateId: null })
export const ctx = reactive({ from: CONTEXTS[from] ? from : 'set', fromUrl: !!CONTEXTS[from] })

const NAMES = { imprimer: 'print', editeur: 'editor', configuration: 'config', installation: 'install' }
const PATHS = { print: 'imprimer', editor: 'editeur', config: 'configuration', install: 'installation' }

// Rights and states of the plugin (LABELSTUDIO_BOOT); in the demo, everything is allowed
const B = apiMode ? window.LABELSTUDIO_BOOT : null
export const status = reactive({
  schema: B ? (B.schema && B.schema.state) || 'error' : 'ok',
  engine: B ? (B.engine && B.engine.state) || 'missing' : 'ok',
  rights: B ? B.rights || {} : { print: true, editTemplates: true, manageShared: true, configure: true },
})
/** Template editing allowed: right granted (D1), not on a tablet, and database not newer than the code. */
export const editAllowed = () => !device.tablet && status.schema !== 'newer' && !!(status.rights.editTemplates || status.rights.manageShared)
/** Printing and editing features: schema up to date and PDF engine in working order (§ b.3, EngineState). */
export const appUsable = () => (status.schema === 'ok' || status.schema === 'newer') && status.engine === 'ok'

function redirect(name, why) {
  route.name = name
  route.templateId = null
  history.replaceState(null, '', `${location.pathname}${location.search}#/${PATHS[name]}`)
  if (why) setTimeout(() => toast(why), 0)
}

function parse() {
  const h = location.hash.replace(/^#\/?/, '')
  const [path, id] = h.split('/')
  const def = apiMode ? (B.route && NAMES[B.route]) || 'print' : ctx.fromUrl || device.tablet ? 'print' : 'editor'
  route.name = NAMES[path] || def
  route.templateId = id || null
  // Schema absent, incomplete or outdated: everything leads to the installation screen
  if (['absent', 'error', 'outdated'].includes(status.schema) || (route.name !== 'install' && route.name !== 'config' && status.engine !== 'ok')) {
    if (route.name !== 'install') redirect('install')
    return
  }
  if (route.name === 'config' && !status.rights.configure) return redirect('print', t('Configuration is reserved for labelStudio administrators'))
  // Tablets only generate labels: the editor is not available there
  if (device.tablet && (route.name === 'editor' || route.name === 'config')) return redirect('print', t('Templates can only be edited on a computer'))
  if (route.name === 'editor' && !editAllowed()) return redirect('print', t('You are not allowed to edit templates'))
}
parse()
window.addEventListener('hashchange', parse)

export function go(name, templateId = null) {
  const target = '#/' + (PATHS[name] || 'imprimer') + (templateId ? '/' + templateId : '')
  if (location.hash === target) parse()
  else location.hash = target
}

// Context of the print screen: real selection (plugin) or simulated context (demo)
export const context = () => (apiMode ? selection : CONTEXTS[ctx.from])

// Demo only: switch between the "set" and "search" origins without reloading
export function setContext(origin) {
  ctx.from = origin
  const p = new URLSearchParams(location.search)
  p.set('from', origin)
  history.replaceState(null, '', `${location.pathname}?${p}${location.hash}`)
}
