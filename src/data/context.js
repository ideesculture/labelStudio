// Demo context, fictitious and in French on purpose; replaced by data/context.greffon.js in the plugin build
import { RECORDS } from './catalog.js'

export const CONTEXTS = {
  set: {
    kind: 'set',
    demoMarker: 'ls-demo-context-v1',
    kindLabel: 'Ensemble',
    title: 'Contenants de la rue Henry-Farman (exemple fictif)',
    back: 'Retour à l\'ensemble',
    records: RECORDS.slice(0, 4),
  },
  search: {
    kind: 'search',
    kindLabel: 'Recherche',
    title: 'Contenants · exemples fictifs',
    back: 'Retour aux résultats',
    records: RECORDS.slice(4),
  },
}
