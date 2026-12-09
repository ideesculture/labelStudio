// Routeur par fragment (CONTRAT.md § b.3 et g.4) : #/imprimer[/<id>|/fichier], #/editeur[/<id>],
// #/configuration[/<table>], #/installation.
import { reactive } from 'vue'
import { CONTEXTS } from './data/context.js'
import { device } from './lib/device.js'
import { toast } from './store.js'
import { apiMode } from './lib/api.js'
import { selection } from './lib/selection.js'

const params = new URLSearchParams(location.search)
const from = params.get('from')

export const route = reactive({ name: 'editor', templateId: null })
export const ctx = reactive({ from: CONTEXTS[from] ? from : 'set', fromUrl: !!CONTEXTS[from] })

const NAMES = { imprimer: 'print', editeur: 'editor', configuration: 'config', installation: 'install' }
const PATHS = { print: 'imprimer', editor: 'editeur', config: 'configuration', install: 'installation' }

// Droits et états du greffon (LABELSTUDIO_BOOT) ; en démonstration, tout est permis
const B = apiMode ? window.LABELSTUDIO_BOOT : null
export const status = reactive({
  schema: B ? (B.schema && B.schema.state) || 'error' : 'ok',
  engine: B ? (B.engine && B.engine.state) || 'missing' : 'ok',
  rights: B ? B.rights || {} : { print: true, editTemplates: true, manageShared: true, configure: true },
})
/** Modification des modèles permise : droit (D1), pas sur tablette, base ni plus récente que le code. */
export const editAllowed = () => !device.tablet && status.schema !== 'newer' && !!(status.rights.editTemplates || status.rights.manageShared)
/** Fonctions d'impression et d'édition : schéma à jour et moteur PDF en état de marche (§ b.3, EngineState). */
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
  // Schéma absent, incomplet ou à mettre à jour : tout mène à l'installation
  if (['absent', 'error', 'outdated'].includes(status.schema) || (route.name !== 'install' && route.name !== 'config' && status.engine !== 'ok')) {
    if (route.name !== 'install') redirect('install')
    return
  }
  if (route.name === 'config' && !status.rights.configure) return redirect('print', "La configuration est réservée aux administrateurs de labelStudio")
  // Tablets only generate labels: the editor is not available there
  if (device.tablet && (route.name === 'editor' || route.name === 'config')) return redirect('print', 'La modification des modèles se fait sur ordinateur')
  if (route.name === 'editor' && !editAllowed()) return redirect('print', "Vous n'avez pas le droit de modifier les modèles")
}
parse()
window.addEventListener('hashchange', parse)

export function go(name, templateId = null) {
  const target = '#/' + (PATHS[name] || 'imprimer') + (templateId ? '/' + templateId : '')
  if (location.hash === target) parse()
  else location.hash = target
}

// Contexte de l'écran d'impression : sélection réelle (greffon) ou contexte simulé (démonstration)
export const context = () => (apiMode ? selection : CONTEXTS[ctx.from])

// Demo only: switch between the "set" and "search" origins without reloading
export function setContext(from) {
  ctx.from = from
  const p = new URLSearchParams(location.search)
  p.set('from', from)
  history.replaceState(null, '', `${location.pathname}?${p}${location.hash}`)
}
