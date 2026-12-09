// Simulated Comodo context: the print screen is reached from a saved set or a search.
// Demo region: Méditerranée (group code MED).
import { makeRecord } from './catalog.js'

// Données réelles (copie de production du 08/12/2026, lecture seule), région Méditerranée.
// Les champs absents de la base (poids, volume, US, emplacement détaillé) restent vides.
function real(o) {
  const r = makeRecord({ code: 'BAM', num: 1, total: o.total, epi: '', travee: '', tablette: '', inv: '', ue: '', nr: '', poids: '', volume: '', classe: '', ...o })
  return { ...r, ct_id: o.idno, ct_numero: o.numero || '', mo_inventaire: '', mo_quantite: '', mo_datation: o.datation || '',
    lo_epi: '', lo_travee: '', lo_tablette: '', lo_emplacement: o.emplacement || o.centre }
}

const VISTRE = {
  oa: '9233', inrap: 'D029585', nom: 'VISTRE 1', commune: 'Nîmes', dept: '30', region: 'Occitanie',
  annee: '2013', resp: 'MARTIN, Claire', type: 'Diagnostic', centre: 'CRA Nîmes', total: 16,
  ctType: 'BAC-600x400x118', matiere: '',
}
const VISTRE_BACS = [
  [1, 'céramique', 'céramique Néo et âge du Bronze'], [2, 'céramique', 'céramique Néo'],
  [3, 'céramique', 'céramique Néo'], [4, 'céramique', 'céramique Néo'], [5, 'céramique', 'céramique Néo'],
  [6, 'céramique', 'céramique Néo et âge du Bronze'], [7, 'céramique', 'céramique Néo'],
  [8, 'céramique ; silex ; quartzite', 'céramique Néo // lithique'], [10, 'céramique', 'céramique Néo/proto, céramique Bronze/proto'],
  [11, 'céramique', 'céramique Proto'], [13, 'faune', 'faune'], [16, 'céramique ; lapidaire', 'céramique Néo // meules'],
]
const SET_RECORDS = VISTRE_BACS.map(([n, mat, desc]) => real({
  ...VISTRE, idno: `9233-bac-${n}`, numero: `${n}/16`, cat: mat, desc,
}))

const SEARCH_RECORDS = [
  real({ oa: '6853', inrap: 'F027278', nom: 'Centre aquatique Estagnol parcelle BM 7', commune: "Clermont-l'Hérault", dept: '34', region: 'Occitanie', annee: '2007', resp: 'MOREAU, Luc', type: 'Fouille', centre: 'CRA Nîmes', emplacement: 'CRA Nîmes › Nîmes saint Césaire › PAL13', total: 16, ctType: 'BAC-600x400x118', idno: '6853-1', numero: '1/16', cat: 'divers', desc: 'divers' }),
  real({ oa: '6853', inrap: 'F027278', nom: 'Centre aquatique Estagnol parcelle BM 7', commune: "Clermont-l'Hérault", dept: '34', region: 'Occitanie', annee: '2007', resp: 'MOREAU, Luc', type: 'Fouille', centre: 'CRA Nîmes', emplacement: 'CRA Nîmes › Nîmes saint Césaire › PAL13', total: 16, ctType: 'BAC-600x400x118', idno: '6853-2', numero: '2/16', cat: 'divers', desc: 'divers' }),
  real({ ...VISTRE, idno: '9233-bac-12', numero: '12/16', cat: 'céramique ; terre crue ; terre cuite', desc: 'céramique Proto // torchis // terre cuite // scories de terre' }),
  real({ ...VISTRE, idno: '9233-bac-14', numero: '14/16', cat: 'céramique ; tuile', desc: 'céramique Antique à Moderne // tuiles' }),
  real({ oa: '7279', inrap: 'D027671-2', nom: 'LGV CNM secteur 18 zone 2 Mas du Grès tranche 2A', commune: 'Milhaud', dept: '30', region: 'Occitanie', annee: '2009', resp: 'BERNARD, Jean', type: 'Diagnostic', centre: 'CRA Nîmes', total: 12, ctType: 'BAC-600x400x118', idno: '7279-tr2-bac-1', numero: '1/12', cat: 'divers', desc: 'divers' }),
  real({ oa: '1113462', inrap: 'F162590', nom: '12 chemin de la Madrague', commune: 'Castelnau-le-Lez', dept: '34', region: 'Occitanie', annee: '2026', resp: 'DURAND, Paul', type: 'Fouille', centre: 'CRA Nîmes', total: 3, ctType: 'PAL-1200x800', idno: '1113462-pal-dépose-1', numero: '1/3', cat: 'enduits peints', desc: 'dépose enduits peints en plaques' }),
  real({ oa: '1113462', inrap: 'F162590', nom: '12 chemin de la Madrague', commune: 'Castelnau-le-Lez', dept: '34', region: 'Occitanie', annee: '2026', resp: 'DURAND, Paul', type: 'Fouille', centre: 'CRA Nîmes', total: 3, ctType: 'PAL-1200x800', idno: '1113462-pal-dépose-2', numero: '2/3', cat: 'enduits peints', desc: 'dépose enduits peints en plaques' }),
  real({ oa: '081379', inrap: 'F030136', nom: 'Fortin de Girolata', commune: 'Osani', dept: '2A', region: 'Corse', annee: '2016', resp: 'LEROY, Anne', type: 'Fouille', centre: 'CRA Marseille', total: 11, ctType: 'BAC-400x300x118', idno: '081379-BAC-tc-11', numero: '11/11', cat: 'mortiers', desc: 'mortiers' }),
  real({ oa: '081379', inrap: 'F030136', nom: 'Fortin de Girolata', commune: 'Osani', dept: '2A', region: 'Corse', annee: '2016', resp: 'LEROY, Anne', type: 'Fouille', centre: 'CRA Marseille', total: 11, ctType: 'BAC-400x300x118', idno: '081379-BAC-orga-10', numero: '10/11', cat: 'ossements humains', desc: 'ossements humains' }),
]

export const CONTEXTS = {
  set: {
    kind: 'set',
    kindLabel: 'Ensemble',
    title: 'Contenants VISTRE 1 (D029585) — CRA Nîmes',
    back: 'Retour à l\'ensemble',
    records: SET_RECORDS,
  },
  search: {
    kind: 'search',
    kindLabel: 'Recherche',
    title: 'Contenants · région Méditerranée · CRA Nîmes et Marseille',
    back: 'Retour aux résultats',
    records: SEARCH_RECORDS,
  },
}
