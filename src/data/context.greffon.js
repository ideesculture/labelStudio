// Construction du greffon (lot L5) : remplace data/context.js, dont les fiches de démonstration ne doivent
// pas être livrées. Dans le greffon, le contexte vient toujours de la sélection réelle (lib/selection.js).
export const CONTEXTS = {
  set: { kind: 'set', kindLabel: 'Ensemble', title: '', back: 'Retour à l\'ensemble', records: [] },
  search: { kind: 'search', kindLabel: 'Recherche', title: '', back: 'Retour aux résultats', records: [] },
}
