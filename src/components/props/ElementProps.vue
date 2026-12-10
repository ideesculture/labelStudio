<script setup>
import { computed } from 'vue'
import {
  state, selectedEls, removeSelected, duplicateSelected, align, distribute, reorder, bbox,
} from '../../store'
import { apiMode } from '../../lib/api'
import { paletteGroups, fieldDefinition } from '../../lib/catalog'
import { FONTS, WEIGHTS } from '../../data/fonts'
import { elementName, isFieldKey } from '../../lib/template'
import { round } from '../../lib/units'
import Icon from '../Icon.vue'
import NumField from '../NumField.vue'
import Segmented from '../Segmented.vue'
import ColorField from '../ColorField.vue'
import Check from '../Check.vue'
import Section from '../Section.vue'
import Layers from './Layers.vue'

const sel = computed(() => selectedEls.value)
const el = computed(() => (sel.value.length === 1 ? sel.value[0] : null))
const st = computed(() => el.value?.style)
const isData = computed(() => el.value && ['text', 'barcode', 'qr'].includes(el.value.type))
const hasText = computed(() => el.value && (el.value.type === 'text' || (el.value.type === 'barcode' && el.value.code.showText)))
const TYPE_ICON = { text: 'text', barcode: 'barcode', qr: 'qr', line: 'line', rect: 'rect', image: 'image' }
const IMG_FIT = [
  { value: 'contain', label: 'Contenir', title: 'Image entière, proportions gardées' },
  { value: 'cover', label: 'Remplir', title: 'Remplit la zone, proportions gardées (rogne)' },
  { value: 'stretch', label: 'Étirer', title: 'Remplit la zone en déformant' },
]

// Sources proposées : les champs du catalogue (ceux de la configuration du plugin, comme la palette),
// puis les champs que le modèle porte déjà et que le catalogue ne propose plus
const SOURCES = computed(() => {
  const groups = paletteGroups.value.map((g) => ({
    label: g.label,
    fields: g.fields.filter((f) => !f.kind || ['text', 'date', 'free'].includes(f.kind)),
  })).filter((g) => g.fields.length)
  const known = new Set(groups.flatMap((g) => g.fields.map((f) => f.key)))
  const own = Object.entries(state.template.fields || {}).filter(([k]) => !known.has(k)).map(([key, d]) => ({ key, label: (d && d.label) || key }))
  const cur = el.value?.source
  if (cur && !known.has(cur) && !own.some((f) => f.key === cur)) own.push({ key: cur, label: cur })
  if (own.length) groups.unshift({ label: 'Dans ce modèle', fields: own })
  return groups
})
// Champ du catalogue choisi comme source : sa définition est copiée dans le modèle (D4), comme à l'ajout
function onSource() {
  const key = el.value?.source
  if (!apiMode || !isFieldKey(key) || state.template.fields[key]) return
  const def = fieldDefinition(key)
  if (def) state.template.fields[key] = def
}

const PREFIX_HINT = { text: 'ex. « OA », « Dép. »', barcode: 'ex. « INV- »', qr: 'ex. « https://… »' }
const PREFIX_TITLE = {
  text: 'Texte placé avant la valeur',
  barcode: 'Texte figé codé avant la valeur, dans le code-barres',
  qr: "Texte figé codé avant la valeur, par exemple le début d'une adresse web",
}

const RENDER = [
  { value: 'text', label: 'Texte', icon: 'text' },
  { value: 'barcode', label: 'Code-barres', icon: 'barcode' },
  { value: 'qr', label: 'QR', icon: 'qr' },
]
const H_ALIGN = [
  { value: 'left', icon: 'textLeft', title: 'Aligner à gauche' },
  { value: 'center', icon: 'textCenter', title: 'Centrer' },
  { value: 'right', icon: 'textRight', title: 'Aligner à droite' },
  { value: 'justify', icon: 'textJustify', title: 'Justifier' },
]
const V_ALIGN = [
  { value: 'top', icon: 'vTop', title: 'En haut' },
  { value: 'middle', icon: 'vMiddle', title: 'Au milieu' },
  { value: 'bottom', icon: 'vBottom', title: 'En bas' },
]
const FIT = [
  { value: 'wrap', label: 'Retour à la ligne' },
  { value: 'nowrap', label: 'Une ligne, tronquée' },
  { value: 'shrink', label: 'Réduire pour tenir (multiligne)' },
  { value: 'shrinkLine', label: 'Une ligne, réduite pour tenir' },
]
const DASH = [
  { value: 'solid', label: 'Plein' },
  { value: 'dashed', label: 'Tirets' },
  { value: 'dotted', label: 'Points' },
]
const ALIGN_BTNS = [
  { m: 'left', icon: 'alignLeft', t: 'Aligner à gauche' },
  { m: 'hcenter', icon: 'alignHCenter', t: 'Centrer horizontalement' },
  { m: 'right', icon: 'alignRight', t: 'Aligner à droite' },
  { m: 'top', icon: 'alignTop', t: 'Aligner en haut' },
  { m: 'vcenter', icon: 'alignVCenter', t: 'Centrer verticalement' },
  { m: 'bottom', icon: 'alignBottom', t: 'Aligner en bas' },
]

function setType(t) {
  const e = el.value
  if (e.type === t) return
  if (t === 'barcode') {
    Object.assign(e.style, { font: 'plex-mono', size: Math.min(e.style.size, 6), align: 'center', padding: 0 })
    e.h = Math.max(e.h, 8)
  }
  if (t === 'qr') {
    const s = Math.max(8, Math.min(e.w, e.h, 20))
    e.w = s; e.h = s
    e.style.padding = 0
  }
  if (t === 'text' && e.source === null) e.source = 'free'
  e.type = t
}

const multiBox = computed(() => (sel.value.length > 1 ? bbox(sel.value) : null))
function moveMulti(axis, v) {
  const d = v - multiBox.value[axis]
  sel.value.forEach((e) => { if (!e.locked) e[axis] = round(e[axis] + d) })
}
</script>

<template>
  <div class="eprops">
    <!-- Nothing selected -->
    <div v-if="!sel.length" class="empty">
      <div class="empty-ico"><Icon name="cursor" :size="20" /></div>
      <div class="empty-t">Aucun élément sélectionné</div>
      <div class="hint">Cliquez sur un élément de l'étiquette, ou tracez un cadre pour en sélectionner plusieurs.
        <span class="kbd">Ctrl A</span> sélectionne tout.</div>
    </div>

    <!-- Multiple selection -->
    <template v-else-if="!el">
      <div class="ehead">
        <span class="eico"><Icon name="layers" :size="15" /></span>
        <div class="ename"><strong>{{ sel.length }} éléments</strong><span class="hint">Sélection multiple</span></div>
        <button class="icon-btn" title="Dupliquer (Ctrl D)" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" title="Supprimer (Suppr)" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>
      <Section title="Aligner et répartir">
        <div class="row">
          <div class="btn-group">
            <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.t" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
          </div>
        </div>
        <div class="row">
          <div class="btn-group">
            <button class="icon-btn" title="Répartir horizontalement (3 éléments ou plus)" :disabled="sel.length < 3" @click="distribute('x')"><Icon name="distributeH" :size="15" /></button>
            <button class="icon-btn" title="Répartir verticalement (3 éléments ou plus)" :disabled="sel.length < 3" @click="distribute('y')"><Icon name="distributeV" :size="15" /></button>
          </div>
          <span class="hint">Alignement sur l'emprise de la sélection</span>
        </div>
      </Section>
      <Section title="Position">
        <div class="g2">
          <NumField label="X" unit="mm" :model-value="round(multiBox.x)" @update:model-value="moveMulti('x', $event)" />
          <NumField label="Y" unit="mm" :model-value="round(multiBox.y)" @update:model-value="moveMulti('y', $event)" />
        </div>
      </Section>
    </template>

    <!-- Single element -->
    <template v-else>
      <div class="ehead">
        <span class="eico"><Icon :name="TYPE_ICON[el.type]" :size="15" /></span>
        <div class="ename">
          <strong :title="elementName(el, state.template.fields)">{{ elementName(el, state.template.fields) }}</strong>
          <span class="hint">{{ { text: 'Zone de texte', barcode: 'Code-barres', qr: 'QR code', line: 'Ligne', rect: 'Rectangle', image: 'Image' }[el.type] }}</span>
        </div>
        <button class="icon-btn" title="Dupliquer (Ctrl D)" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" title="Supprimer (Suppr)" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>

      <div class="quick">
        <div class="btn-group">
          <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.t + ' sur l\'étiquette'" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
        </div>
        <div class="btn-group">
          <button class="icon-btn" title="Premier plan" @click="reorder('front')"><Icon name="front" :size="15" /></button>
          <button class="icon-btn" title="Arrière-plan" @click="reorder('back')"><Icon name="back" :size="15" /></button>
        </div>
      </div>

      <Section v-if="isData" title="Contenu">
        <div class="prow">
          <span class="lbl">Source</span>
          <select v-model="el.source" class="select" @change="onSource">
            <optgroup v-for="g in SOURCES" :key="g.label" :label="g.label">
              <option v-for="f in g.fields" :key="f.key" :value="f.key">{{ f.label }}</option>
            </optgroup>
          </select>
        </div>
        <textarea v-if="el.source === 'free'" v-model="el.text" class="textarea" rows="2" placeholder="Saisissez le texte"></textarea>
        <div class="prow">
          <span class="lbl">Préfixe</span>
          <input v-model="el.prefix" class="input" :placeholder="PREFIX_HINT[el.type]" :title="PREFIX_TITLE[el.type]" spellcheck="false" />
        </div>
        <Segmented :model-value="el.type" :options="RENDER" stretch title="Rendu" @update:model-value="setType" />
      </Section>

      <Section title="Position et taille">
        <div class="g2">
          <NumField v-model="el.x" label="X" unit="mm" :step="0.5" title="Position horizontale" />
          <NumField v-model="el.y" label="Y" unit="mm" :step="0.5" title="Position verticale" />
          <NumField v-model="el.w" label="L" unit="mm" :step="0.5" :min="0.2" title="Largeur" />
          <NumField v-model="el.h" label="H" unit="mm" :step="0.5" :min="0.2" title="Hauteur" />
        </div>
        <div class="row">
          <Check v-model="el.locked">Verrouiller</Check>
          <span class="spacer"></span>
          <Check v-model="el.hidden">Masquer</Check>
        </div>
      </Section>

      <Section v-if="hasText" :title="el.type === 'barcode' ? 'Texte sous le code' : 'Typographie'">
        <select v-model="st.font" class="select" title="Police" :style="{ fontFamily: FONTS.find(f => f.id === st.font)?.css }">
          <option v-for="f in FONTS" :key="f.id" :value="f.id">{{ f.label }}</option>
        </select>
        <div class="g2">
          <NumField v-model="st.size" label="Corps" unit="pt" :step="0.5" :min="2" :max="400" :decimals="2" title="Taille en points" />
          <select v-model.number="st.weight" class="select" title="Graisse">
            <option v-for="w in WEIGHTS" :key="w.value" :value="w.value">{{ w.label }}</option>
          </select>
        </div>
        <div v-if="el.type === 'text'" class="g2">
          <NumField v-model="st.lineHeight" label="Interl." :step="0.05" :min="0.6" :max="3" title="Interlignage (multiple du corps)" />
          <NumField v-model="st.letterSpacing" label="Appr." unit="pt" :step="0.1" :min="-2" :max="10" title="Approche (espacement des lettres)" />
        </div>
        <div class="row">
          <Segmented v-model="st.align" :options="el.type === 'text' ? H_ALIGN : H_ALIGN.slice(0, 3)" icon-only />
          <Segmented v-if="el.type === 'text'" v-model="st.valign" :options="V_ALIGN" icon-only />
        </div>
        <div class="row">
          <button class="icon-btn" :class="{ on: st.italic }" title="Italique" @click="st.italic = !st.italic"><Icon name="italic" :size="15" /></button>
          <button v-if="el.type === 'text'" class="icon-btn" :class="{ on: st.uppercase }" title="Majuscules" @click="st.uppercase = !st.uppercase"><Icon name="caseUpper" :size="15" /></button>
          <div class="grow"><ColorField v-model="st.color" /></div>
        </div>
        <div v-if="el.type === 'text'" class="prow">
          <span class="lbl">Débordement</span>
          <select v-model="st.fit" class="select">
            <option v-for="f in FIT" :key="f.value" :value="f.value">{{ f.label }}</option>
          </select>
        </div>
      </Section>

      <Section v-if="el.type === 'barcode' || el.type === 'qr'" title="Code">
        <div v-if="el.type === 'barcode'" class="row">
          <Check v-model="el.code.showText">Afficher la valeur sous le code</Check>
        </div>
        <div class="prow">
          <span class="lbl">Couleur</span>
          <ColorField v-model="st.color" />
        </div>
        <p class="hint">Rendu simulé : motif stable dérivé de la valeur, non lisible par un lecteur.</p>
      </Section>

      <Section v-if="el.type === 'line' || el.type === 'rect'" title="Trait">
        <div class="g2">
          <NumField v-model="el.shape.strokeWidth" label="Ép." unit="mm" :step="0.05" :min="0" :max="20" title="Épaisseur du trait" />
          <select v-model="el.shape.dash" class="select" title="Style du trait">
            <option v-for="d in DASH" :key="d.value" :value="d.value">{{ d.label }}</option>
          </select>
        </div>
        <div class="prow"><span class="lbl">Couleur</span><ColorField v-model="el.shape.strokeColor" /></div>
        <template v-if="el.type === 'rect'">
          <div class="prow"><span class="lbl">Fond</span><ColorField v-model="el.shape.fill" allow-none /></div>
          <div class="prow"><span class="lbl">Coins</span><NumField v-model="st.radius" unit="mm" :step="0.5" :min="0" /></div>
        </template>
        <p v-if="el.type === 'line'" class="hint">La ligne suit le plus grand côté de sa zone : horizontale si la zone est plus large que haute.</p>
      </Section>

      <Section v-if="el.type === 'image'" title="Image">
        <Segmented v-model="el.fit" :options="IMG_FIT" stretch title="Ajustement" />
      </Section>

      <Section v-if="el.type !== 'line' && el.type !== 'rect'" title="Zone">
        <div class="prow"><span class="lbl">Fond</span><ColorField v-model="st.bg" allow-none /></div>
        <div class="g2">
          <NumField v-model="st.padding" label="Marge" unit="mm" :step="0.1" :min="0" :max="50" title="Marge intérieure" />
          <NumField v-model="st.radius" label="Coins" unit="mm" :step="0.5" :min="0" title="Rayon des coins" />
        </div>
        <div class="g2">
          <NumField v-model="st.borderWidth" label="Bord." unit="mm" :step="0.05" :min="0" :max="10" title="Épaisseur de la bordure" />
          <ColorField v-model="st.borderColor" />
        </div>
      </Section>
    </template>

    <Layers />
  </div>
</template>

<style scoped>
.empty { padding: 28px 20px 22px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; border-bottom: 1px solid var(--border); }
.empty-ico { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
.empty-t { font-weight: 600; }
.ehead { display: flex; align-items: center; gap: 8px; padding: 10px 8px 10px 12px; border-bottom: 1px solid var(--border); }
.eico { flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
.ename { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.ename strong { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
.quick { display: flex; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid var(--border); }
.grow { flex: 1; min-width: 0; }
</style>
