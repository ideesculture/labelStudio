// Simulated context for the demo: the print screen is reached from a set or from a search.
// Entirely fictitious data (data/catalog.js), left in French. In the plugin, the context comes from the real
// selection (lib/selection.js), and this module is replaced at build time by data/context.greffon.js.
import { RECORDS } from './catalog.js'

export const CONTEXTS = {
  set: {
    kind: 'set',
    demoMarker: 'ls-demo-context-v1',
    kindLabel: 'Ensemble',
    title: 'Contenants La Haute Herbretière (exemple fictif)',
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
