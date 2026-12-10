<script setup>
import { computed } from 'vue'
import { state, records, printSheet } from '../../store'
import { PAPERS } from '../../data/presets'
import { computeLayout, paginate, selectedRecordIds } from '../../lib/engine'
import { recordTitle } from '../../data/catalog'
import { fmt, round } from '../../lib/units'
import Icon from '../Icon.vue'
import NumField from '../NumField.vue'
import Segmented from '../Segmented.vue'
import Check from '../Check.vue'
import Section from '../Section.vue'

const S = computed(() => state.template.sheet)
const L = computed(() => state.template.label)
const layout = computed(() => computeLayout(S.value, L.value))
const pages = computed(() => paginate(layout.value, S.value, records))
const total = computed(() => pages.value.reduce((a, p) => a + p.count, 0))
const ids = computed(() => selectedRecordIds(S.value, records))

const PAPER_OPTS = [...PAPERS.map((p) => ({ value: p.id, label: p.id })), { value: 'custom', label: 'Perso.' }]
const ORIENT = [
  { value: 'portrait', label: 'Portrait', icon: 'portrait' },
  { value: 'landscape', label: 'Paysage', icon: 'landscape' },
]
const FILL = [
  { value: 'successive', label: 'À la suite', title: 'Enregistrements successifs, chacun répété selon le nombre de copies' },
  { value: 'page', label: 'Une planche par enreg.', title: 'Chaque enregistrement remplit une planche entière' },
]

function setForce(v) {
  if (v) { S.value.cols = Math.max(1, layout.value.cols); S.value.rows = Math.max(1, layout.value.rows) }
  S.value.force = v
}
function centerOnPage() {
  const P = layout.value.paper
  const m = S.value.margins
  const cw = layout.value.usedW
  const ch = layout.value.usedH
  m.left = m.right = round(Math.max(0, (P.w - cw) / 2))
  m.top = m.bottom = round(Math.max(0, (P.h - ch) / 2))
}
function toggleRec(i) {
  const cur = new Set(ids.value)
  if (cur.has(i)) cur.delete(i); else cur.add(i)
  const arr = records.map((_, k) => k).filter((k) => cur.has(k))
  S.value.records = arr.length === records.length ? null : arr
}
function setAll(on) { S.value.records = on ? null : [] }
</script>

<template>
  <div>
    <Section title="Papier">
      <Segmented v-model="S.paper" :options="PAPER_OPTS" stretch />
      <div v-if="S.paper === 'custom'" class="g2">
        <NumField v-model="S.custom.w" label="L" unit="mm" :step="1" :min="20" :max="1000" title="Largeur du papier" />
        <NumField v-model="S.custom.h" label="H" unit="mm" :step="1" :min="20" :max="1000" title="Hauteur du papier" />
      </div>
      <Segmented v-model="S.orientation" :options="ORIENT" stretch />
      <Check v-model="S.allowPaperChange" title="L'écran « Imprimer des étiquettes » proposera alors A5, A4 ou A3">Laisser choisir le papier à l'impression</Check>
    </Section>

    <Section title="Marges de la planche">
      <div class="g2">
        <NumField v-model="S.margins.top" label="Haut" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="S.margins.bottom" label="Bas" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="S.margins.left" label="Gauche" unit="mm" :step="0.5" :min="0" />
        <NumField v-model="S.margins.right" label="Droite" unit="mm" :step="0.5" :min="0" />
      </div>
      <button class="btn ghost small" title="Répartir les marges pour centrer la grille d'étiquettes" @click="centerOnPage">
        <Icon name="center" :size="14" /> Centrer la grille sur la page
      </button>
    </Section>

    <Section title="Espacements">
      <div class="g2">
        <NumField v-model="S.gap.h" label="Horiz." unit="mm" :step="0.5" :min="0" title="Espace entre colonnes" />
        <NumField v-model="S.gap.v" label="Vert." unit="mm" :step="0.5" :min="0" title="Espace entre lignes" />
      </div>
    </Section>

    <Section title="Grille">
      <Check :model-value="S.force" @update:model-value="setForce">Forcer le nombre de colonnes et de lignes</Check>
      <div class="g2">
        <NumField :model-value="S.force ? S.cols : layout.autoCols" label="Col." :step="1" :min="1" :max="50" :decimals="0"
          :disabled="!S.force" @update:model-value="S.cols = $event" />
        <NumField :model-value="S.force ? S.rows : layout.autoRows" label="Lignes" :step="1" :min="1" :max="100" :decimals="0"
          :disabled="!S.force" @update:model-value="S.rows = $event" />
      </div>
      <div class="summary">
        <div class="big">{{ layout.cols }} × {{ layout.rows }} <span>= {{ layout.perPage }} étiquettes par planche</span></div>
        <div class="hint">
          Emprise {{ fmt(layout.usedW, 1) }} × {{ fmt(layout.usedH, 1) }} mm
          sur {{ fmt(layout.availW, 1) }} × {{ fmt(layout.availH, 1) }} mm utiles
          <template v-if="!S.force"> · calcul automatique</template>
        </div>
      </div>
      <div v-if="layout.overflowX || layout.overflowY || layout.outsidePaper" class="note warn">
        <Icon name="warning" :size="14" />
        <span>
          <template v-if="layout.outsidePaper">Des étiquettes sortent du papier (en rouge dans l'aperçu).</template>
          <template v-else>La grille déborde des marges{{ layout.overflowX ? ' en largeur' : '' }}{{ layout.overflowX && layout.overflowY ? ' et' : '' }}{{ layout.overflowY ? ' en hauteur' : '' }}.</template>
          Réduisez la grille, les marges ou l'espacement.
        </span>
      </div>
      <div v-else-if="!layout.perPage" class="note warn">
        <Icon name="warning" :size="14" /><span>Aucune étiquette ne tient dans la zone utile.</span>
      </div>
    </Section>

    <Section title="Remplissage">
      <Segmented v-model="S.fill" :options="FILL" stretch />
      <div class="g2">
        <NumField v-model="S.copies" label="Copies" :step="1" :min="1" :max="999" :decimals="0"
          :disabled="S.fill === 'page'" title="Nombre d'étiquettes par enregistrement" />
        <NumField :model-value="S.start + 1" label="1re case" :step="1" :min="1" :max="Math.max(1, layout.perPage)" :decimals="0"
          title="Première case libre sur une planche entamée" @update:model-value="S.start = $event - 1" />
      </div>
      <p class="hint">
        Planche entamée : indiquez la première case libre, ou cliquez sur une case dans l'aperçu de la planche 1.
        Les cases précédentes sont laissées vierges.
      </p>
    </Section>

    <Section :title="`Enregistrements (${ids.length}/${records.length})`">
      <div class="row">
        <button class="btn ghost small" @click="setAll(true)">Tous</button>
        <button class="btn ghost small" @click="setAll(false)">Aucun</button>
      </div>
      <ul class="recs">
        <li v-for="(r, i) in records" :key="i">
          <label class="rec">
            <input type="checkbox" :checked="ids.includes(i)" @change="toggleRec(i)" />
            <span class="rnum">{{ i + 1 }}</span>
            <span class="rtxt" :title="recordTitle(r)">
              <span v-if="r.ct_id" class="rid">{{ r.ct_id }}</span>
              <span class="hint">{{ r.ct_id ? `${r.op_nom} · ${r.mo_categorie}` : recordTitle(r) }}</span>
            </span>
          </label>
        </li>
      </ul>
    </Section>

    <div class="print-box">
      <div class="totals"><strong>{{ total }}</strong> étiquette{{ total > 1 ? 's' : '' }} sur <strong>{{ pages.length }}</strong> planche{{ pages.length > 1 ? 's' : '' }}</div>
      <button class="btn primary" :disabled="!total" @click="printSheet"><Icon name="print" :size="15" /> Imprimer la planche</button>
      <p class="hint">Dans la boîte d'impression : échelle 100 %, sans marges ni en-têtes.</p>
    </div>
  </div>
</template>

<style scoped>
.btn.small { height: 24px; padding: 0 8px; font-size: 11.5px; color: var(--text-2); align-self: flex-start; }
.summary { padding: 8px 10px; background: var(--panel-2); border: 1px solid var(--border); border-radius: var(--radius); display: flex; flex-direction: column; gap: 2px; }
.big { font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.big span { font-size: 11.5px; font-weight: 500; color: var(--text-2); }
.recs { list-style: none; margin: 0 -4px; padding: 0; display: flex; flex-direction: column; }
.rec { display: flex; align-items: center; gap: 8px; padding: 4px; border-radius: var(--radius-sm); cursor: pointer; }
.rec:hover { background: var(--panel-2); }
.rec input { accent-color: var(--accent); margin: 0; }
.rnum { flex: none; width: 18px; height: 18px; border-radius: 4px; background: #eef0f3; display: grid; place-items: center; font-size: 10.5px; font-weight: 600; color: var(--text-2); }
.rtxt { min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.rid { font-family: var(--mono); font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rtxt .hint { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.print-box { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.print-box .btn { justify-content: center; height: 32px; }
.totals { color: var(--text-2); }
.totals strong { color: var(--text); }
</style>
