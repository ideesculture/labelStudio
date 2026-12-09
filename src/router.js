// Minimal hash router: #/imprimer (print screen) and #/editeur (template editor).
import { reactive } from 'vue'
import { CONTEXTS } from './data/context.js'
import { device } from './lib/device.js'
import { toast } from './store.js'

const params = new URLSearchParams(location.search)
const from = params.get('from')

export const route = reactive({ name: 'editor', templateId: null })
export const ctx = reactive({ from: CONTEXTS[from] ? from : 'set', fromUrl: !!CONTEXTS[from] })

function parse() {
  const h = location.hash.replace(/^#\/?/, '')
  const [path, id] = h.split('/')
  if (path === 'imprimer') route.name = 'print'
  else if (path === 'editeur') route.name = 'editor'
  else route.name = ctx.fromUrl || device.tablet ? 'print' : 'editor'
  route.templateId = id || null
  // Tablets only generate labels: the editor is not available there
  if (device.tablet && route.name === 'editor') {
    route.name = 'print'
    route.templateId = null
    history.replaceState(null, '', `${location.pathname}${location.search}#/imprimer`)
    setTimeout(() => toast('La modification des modèles se fait sur ordinateur'), 0)
  }
}
parse()
window.addEventListener('hashchange', parse)

export function go(name, templateId = null) {
  const target = (name === 'print' ? '#/imprimer' : '#/editeur') + (templateId ? '/' + templateId : '')
  if (location.hash === target) parse()
  else location.hash = target
}

export const context = () => CONTEXTS[ctx.from]

// Demo only: switch between the "set" and "search" origins without reloading
export function setContext(from) {
  ctx.from = from
  const p = new URLSearchParams(location.search)
  p.set('from', from)
  history.replaceState(null, '', `${location.pathname}?${p}${location.hash}`)
}
