// Contexte simulé pour la démonstration : l'écran d'impression est atteint depuis un ensemble ou une recherche.
// Données entièrement fictives (data/catalog.js). Dans le greffon, le contexte vient de la sélection réelle
// (lib/selection.js), et ce module est remplacé à la construction par data/context.greffon.js.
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
