// Fictional field catalogue and sample records (archaeology / container labelling).
// The demo groups and records stay in French on purpose; only the “Other” group is real interface text.
import { t, intlLocale } from '../lib/i18n.js'

export const GROUPS = [
  {
    id: 'op', label: 'Opération', icon: 'flag',
    fields: [
      { key: 'op_code_oa', label: 'Code OA' },
      { key: 'op_code_inrap', label: 'Code Inrap' },
      { key: 'op_nom', label: 'Nom / lieu-dit' },
      { key: 'op_commune', label: 'Commune' },
      { key: 'op_dept', label: 'N° département' },
      { key: 'op_region', label: 'Région' },
      { key: 'op_annee', label: 'Année' },
      { key: 'op_responsable', label: "Responsable d'opération" },
      { key: 'op_type', label: "Type d'intervention" },
    ],
  },
  {
    id: 'ct', label: 'Contenant', icon: 'box',
    fields: [
      { key: 'ct_id', label: 'Identifiant contenant' },
      { key: 'ct_type', label: 'Type-taille' },
      { key: 'ct_matiere', label: 'Matière' },
      { key: 'ct_classe', label: 'Classe' },
      { key: 'ct_poids', label: 'Poids (kg)' },
      { key: 'ct_volume', label: 'Volume (m³)' },
      { key: 'ct_numero', label: 'N° contenant' },
    ],
  },
  {
    id: 'mo', label: 'Mobilier', icon: 'shard',
    fields: [
      { key: 'mo_inventaire', label: "N° d'inventaire" },
      { key: 'mo_ue', label: 'UE / US' },
      { key: 'mo_categorie', label: 'Catégorie' },
      { key: 'mo_datation', label: 'Datation' },
      { key: 'mo_quantite', label: 'Nombre de restes' },
      { key: 'mo_description', label: 'Description' },
    ],
  },
  {
    id: 'lo', label: 'Localisation', icon: 'pin',
    fields: [
      { key: 'lo_centre', label: 'Centre de conservation' },
      { key: 'lo_epi', label: 'Épi' },
      { key: 'lo_travee', label: 'Travée' },
      { key: 'lo_tablette', label: 'Tablette' },
      { key: 'lo_emplacement', label: 'Emplacement (épi · travée · tablette)' },
    ],
  },
  {
    id: 'au', label: t('Other'), icon: 'shapes',
    fields: [
      { key: 'today', label: t('Today’s date'), kind: 'date' },
      { key: 'free', label: t('Free text'), kind: 'free' },
      { key: 'barcode', label: t('Barcode'), kind: 'barcode' },
      { key: 'qr', label: t('QR code'), kind: 'qr' },
      { key: 'line', label: t('Line'), kind: 'line' },
      { key: 'rect', label: t('Rectangle'), kind: 'rect' },
    ],
  },
]

export const FIELDS = GROUPS.flatMap((g) => g.fields.map((f) => ({ kind: 'text', ...f, group: g.id })))
export const FIELD_MAP = Object.fromEntries(FIELDS.map((f) => [f.key, f]))
// Fields that carry record data (usable as a source for text, barcode or QR elements)
export const DATA_FIELDS = FIELDS.filter((f) => f.kind === 'text')

export function makeRecord(o) {
  const n = String(o.num)
  return {
    op_code_oa: o.oa,
    op_code_inrap: o.inrap,
    op_nom: o.nom,
    op_commune: o.commune,
    op_dept: o.dept,
    op_region: o.region,
    op_annee: o.annee,
    op_responsable: o.resp,
    op_type: o.type,
    ct_id: `OA${o.oa}_${o.inrap}_${o.code}_${n}`,
    ct_type: o.ctType,
    ct_matiere: o.matiere,
    ct_classe: o.classe,
    ct_poids: o.poids,
    ct_volume: o.volume,
    ct_numero: `${n}/${o.total}`,
    mo_inventaire: o.inv,
    mo_ue: o.ue,
    mo_categorie: o.cat,
    mo_datation: o.datation,
    mo_quantite: o.nr,
    mo_description: o.desc,
    lo_centre: o.centre,
    lo_epi: `Épi ${o.epi}`,
    lo_travee: `Travée ${o.travee}`,
    lo_tablette: `Tablette ${o.tablette}`,
    lo_emplacement: `E${String(o.epi).padStart(2, '0')} · T${o.travee} · N${o.tablette}`,
  }
}

export const RECORDS = [
  makeRecord({ oa: '186461', inrap: 'D126672', nom: 'La Haute Herbretière', commune: 'Carquefou', dept: '44', region: 'Pays de la Loire', annee: '2024', resp: 'Marie Lebreton', type: 'Fouille préventive', code: 'BAM', num: 1, total: 35, ctType: 'BAC-600x400x118', matiere: 'Polypropylène', classe: 'Classe 1 — stable', poids: '12,4 kg', volume: '0,028 m³', inv: '186461-1042-001', ue: 'US 1042', cat: 'Céramique', datation: 'Second âge du Fer', nr: '148 restes', desc: 'Tessons de panse et bords de jattes, pâte micacée, traces de suie.', centre: 'CRA Carquefou', epi: 12, travee: 'C', tablette: 4 }),
  makeRecord({ oa: '186461', inrap: 'D126672', nom: 'La Haute Herbretière', commune: 'Carquefou', dept: '44', region: 'Pays de la Loire', annee: '2024', resp: 'Marie Lebreton', type: 'Fouille préventive', code: 'BAM', num: 2, total: 35, ctType: 'BAC-600x400x118', matiere: 'Polypropylène', classe: 'Classe 1 — stable', poids: '9,8 kg', volume: '0,028 m³', inv: '186461-1077-002', ue: 'US 1077', cat: 'Lithique', datation: 'Néolithique moyen', nr: '63 restes', desc: 'Éclats et lames en silex, un fragment de hache polie.', centre: 'CRA Carquefou', epi: 12, travee: 'C', tablette: 4 }),
  makeRecord({ oa: '191204', inrap: 'D131845', nom: 'ZAC des Champs Blancs', commune: 'Cesson-Sévigné', dept: '35', region: 'Bretagne', annee: '2023', resp: 'Yann Le Goff', type: 'Diagnostic', code: 'BOI', num: 7, total: 12, ctType: 'BOITE-300x200x100', matiere: 'Carton neutre', classe: 'Classe 2 — sensible', poids: '2,1 kg', volume: '0,006 m³', inv: '191204-2013-007', ue: 'UE 2013', cat: 'Faune', datation: 'Antiquité', nr: '212 restes', desc: 'Restes de bovinés et caprinés, traces de découpe.', centre: 'CRA Cesson-Sévigné', epi: 3, travee: 'A', tablette: 2 }),
  makeRecord({ oa: '178930', inrap: 'D119402', nom: 'Le Clos du Moulin', commune: 'Saint-Herblain', dept: '44', region: 'Pays de la Loire', annee: '2022', resp: 'Sophie Guérin', type: 'Fouille préventive', code: 'BAM', num: 14, total: 20, ctType: 'BAC-400x300x120', matiere: 'Polypropylène', classe: 'Classe 3 — instable', poids: '4,7 kg', volume: '0,014 m³', inv: '178930-0315-014', ue: 'US 315', cat: 'Métal', datation: 'Haut Moyen Âge', nr: '27 objets', desc: 'Clous, fiches à bélière et une boucle de ceinture en alliage cuivreux.', centre: 'CRA Carquefou', epi: 8, travee: 'F', tablette: 1 }),
  makeRecord({ oa: '195577', inrap: 'D134019', nom: 'Rue des Halles', commune: 'Angers', dept: '49', region: 'Pays de la Loire', annee: '2025', resp: 'Thomas Bréhier', type: 'Fouille préventive', code: 'BOI', num: 3, total: 9, ctType: 'BOITE-200x150x60', matiere: 'Polystyrène cristal', classe: 'Classe 2 — sensible', poids: '0,6 kg', volume: '0,002 m³', inv: '195577-4402-003', ue: 'US 4402', cat: 'Verre', datation: 'Époque moderne', nr: '41 fragments', desc: 'Verre à boire et fragments de vitrage au plomb.', centre: 'CRA Angers', epi: 1, travee: 'B', tablette: 6 }),
  makeRecord({ oa: '183016', inrap: 'D123557', nom: 'Les Terres Rouges', commune: 'La Roche-sur-Yon', dept: '85', region: 'Pays de la Loire', annee: '2023', resp: 'Claire Morvan', type: 'Diagnostic', code: 'PRL', num: 22, total: 48, ctType: 'SEAU-10L', matiere: 'Polyéthylène', classe: 'Prélèvement', poids: '7,3 kg', volume: '0,010 m³', inv: '183016-0098-022', ue: 'US 98', cat: 'Prélèvement sédimentaire', datation: 'Néolithique ancien', nr: '1 prélèvement', desc: 'Prélèvement pour tamisage et analyses carpologiques.', centre: 'CRA Carquefou', epi: 15, travee: 'D', tablette: 3 }),
  makeRecord({ oa: '199842', inrap: 'D138210', nom: 'Bois de la Chaussée', commune: 'Vannes', dept: '56', region: 'Bretagne', annee: '2026', resp: 'Erwan Kervella', type: 'Fouille préventive', code: 'BAM', num: 5, total: 16, ctType: 'BAC-600x400x220', matiere: 'Polypropylène', classe: 'Classe 1 — stable', poids: '18,9 kg', volume: '0,053 m³', inv: '199842-3120-005', ue: 'US 3120', cat: 'Terre cuite architecturale', datation: 'Antiquité tardive', nr: '96 restes', desc: 'Tegulae et imbrices, une estampille partielle.', centre: 'CRA Cesson-Sévigné', epi: 6, travee: 'E', tablette: 5 }),
]

// Title of a preview record: title of the real record (plugin), otherwise fields of the demo
export const recordTitle = (r) => {
  if (r && (r._title || r._id != null)) return r._title || t('no. {id}', { id: r._id })
  return r && r.ct_id ? `${r.ct_id} — ${r.mo_categorie}` : t('no record')
}

export function todayFr() {
  return new Date().toLocaleDateString(intlLocale)
}

export function fieldLabel(key) {
  return FIELD_MAP[key]?.label || key
}

// Sample value of a field for a given record (used by the palette and the renderer)
export function sampleValue(key, record) {
  if (key === 'today') return todayFr()
  if (key === 'free') return t('Entered text')
  return record?.[key] ?? ''
}
