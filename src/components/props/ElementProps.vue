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
import { t } from '../../lib/i18n'

const sel = computed(() => selectedEls.value)
const el = computed(() => (sel.value.length === 1 ? sel.value[0] : null))
const st = computed(() => el.value?.style)
const isData = computed(() => el.value && ['text', 'barcode', 'qr'].includes(el.value.type))
const hasText = computed(() => el.value && (el.value.type === 'text' || (el.value.type === 'barcode' && el.value.code.showText)))
const TYPE_ICON = { text: 'text', barcode: 'barcode', qr: 'qr', line: 'line', rect: 'rect', image: 'image' }
const IMG_FIT = [
  { value: 'contain', label: t('Contain'), title: t('Whole image, proportions kept') },
  { value: 'cover', label: t('Fill'), title: t('Fills the box, proportions kept (crops)') },
  { value: 'stretch', label: t('Stretch'), title: t('Fills the box by distorting the image') },
]

// Sources offered: the catalogue fields (those of the plugin configuration, like the palette),
// then the fields the template already carries and that the catalogue no longer offers
const SOURCES = computed(() => {
  const groups = paletteGroups.value.map((g) => ({
    label: g.label,
    fields: g.fields.filter((f) => !f.kind || ['text', 'date', 'free'].includes(f.kind)),
  })).filter((g) => g.fields.length)
  const known = new Set(groups.flatMap((g) => g.fields.map((f) => f.key)))
  const own = Object.entries(state.template.fields || {}).filter(([k]) => !known.has(k)).map(([key, d]) => ({ key, label: (d && d.label) || key }))
  const cur = el.value?.source
  if (cur && !known.has(cur) && !own.some((f) => f.key === cur)) own.push({ key: cur, label: cur })
  if (own.length) groups.unshift({ label: t('In this template'), fields: own })
  return groups
})
// Catalogue field chosen as source: its definition is copied into the template (D4), as when adding a field
function onSource() {
  const key = el.value?.source
  if (!apiMode || !isFieldKey(key) || state.template.fields[key]) return
  const def = fieldDefinition(key)
  if (def) state.template.fields[key] = def
}

const PREFIX_HINT = { text: t('e.g. “OA”, “Dep.”'), barcode: t('e.g. “INV-”'), qr: t('e.g. “https://…”') }
const PREFIX_TITLE = {
  text: t('Text placed before the value'),
  barcode: t('Fixed text encoded before the value, in the barcode'),
  qr: t('Fixed text encoded before the value, for example the start of a web address'),
}

const RENDER = [
  { value: 'text', label: t('Text'), icon: 'text' },
  { value: 'barcode', label: t('Barcode'), icon: 'barcode' },
  { value: 'qr', label: t('QR'), icon: 'qr' },
]
const H_ALIGN = [
  { value: 'left', icon: 'textLeft', title: t('Align left') },
  { value: 'center', icon: 'textCenter', title: t('Centre') },
  { value: 'right', icon: 'textRight', title: t('Align right') },
  { value: 'justify', icon: 'textJustify', title: t('Justify') },
]
const V_ALIGN = [
  { value: 'top', icon: 'vTop', title: t('At the top') },
  { value: 'middle', icon: 'vMiddle', title: t('In the middle') },
  { value: 'bottom', icon: 'vBottom', title: t('At the bottom') },
]
const FIT = [
  { value: 'wrap', label: t('Wrap lines') },
  { value: 'nowrap', label: t('One line, truncated') },
  { value: 'shrink', label: t('Shrink to fit (multi-line)') },
  { value: 'shrinkLine', label: t('One line, shrunk to fit') },
]
const DASH = [
  { value: 'solid', label: t('Solid') },
  { value: 'dashed', label: t('Dashed') },
  { value: 'dotted', label: t('Dotted') },
]
const ALIGN_BTNS = [
  { m: 'left', icon: 'alignLeft', t: t('Align left'), tl: t('Align left on the label') },
  { m: 'hcenter', icon: 'alignHCenter', t: t('Centre horizontally'), tl: t('Centre horizontally on the label') },
  { m: 'right', icon: 'alignRight', t: t('Align right'), tl: t('Align right on the label') },
  { m: 'top', icon: 'alignTop', t: t('Align top'), tl: t('Align top on the label') },
  { m: 'vcenter', icon: 'alignVCenter', t: t('Centre vertically'), tl: t('Centre vertically on the label') },
  { m: 'bottom', icon: 'alignBottom', t: t('Align bottom'), tl: t('Align bottom on the label') },
]

function setType(type) {
  const e = el.value
  if (e.type === type) return
  if (type === 'barcode') {
    Object.assign(e.style, { font: 'plex-mono', size: Math.min(e.style.size, 6), align: 'center', padding: 0 })
    e.h = Math.max(e.h, 8)
  }
  if (type === 'qr') {
    const s = Math.max(8, Math.min(e.w, e.h, 20))
    e.w = s; e.h = s
    e.style.padding = 0
  }
  if (type === 'text' && e.source === null) e.source = 'free'
  e.type = type
}

const KBD_ALL = '<span class="kbd">Ctrl A</span>'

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
      <div class="empty-t">{{ t('No element selected') }}</div>
      <div class="hint">{{ t('Click an element on the label, or draw a frame to select several.') }}
        <span v-html="t('{key} selects everything.', { key: KBD_ALL })"></span></div>
    </div>

    <!-- Multiple selection -->
    <template v-else-if="!el">
      <div class="ehead">
        <span class="eico"><Icon name="layers" :size="15" /></span>
        <div class="ename"><strong>{{ t('{n} elements', { n: sel.length }) }}</strong><span class="hint">{{ t('Multiple selection') }}</span></div>
        <button class="icon-btn" :title="t('Duplicate (Ctrl D)')" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" :title="t('Delete (Del)')" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>
      <Section :title="t('Align and distribute')">
        <div class="row">
          <div class="btn-group">
            <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.t" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
          </div>
        </div>
        <div class="row">
          <div class="btn-group">
            <button class="icon-btn" :title="t('Distribute horizontally (3 elements or more)')" :disabled="sel.length < 3" @click="distribute('x')"><Icon name="distributeH" :size="15" /></button>
            <button class="icon-btn" :title="t('Distribute vertically (3 elements or more)')" :disabled="sel.length < 3" @click="distribute('y')"><Icon name="distributeV" :size="15" /></button>
          </div>
          <span class="hint">{{ t('Aligned to the bounds of the selection') }}</span>
        </div>
      </Section>
      <Section :title="t('Position')">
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
          <span class="hint">{{ { text: t('Text box'), barcode: t('Barcode'), qr: t('QR code'), line: t('Line'), rect: t('Rectangle'), image: t('Image') }[el.type] }}</span>
        </div>
        <button class="icon-btn" :title="t('Duplicate (Ctrl D)')" @click="duplicateSelected"><Icon name="copy" :size="15" /></button>
        <button class="icon-btn danger" :title="t('Delete (Del)')" @click="removeSelected"><Icon name="trash" :size="15" /></button>
      </div>

      <div class="quick">
        <div class="btn-group">
          <button v-for="b in ALIGN_BTNS" :key="b.m" class="icon-btn" :title="b.tl" @click="align(b.m)"><Icon :name="b.icon" :size="15" /></button>
        </div>
        <div class="btn-group">
          <button class="icon-btn" :title="t('Bring to front')" @click="reorder('front')"><Icon name="front" :size="15" /></button>
          <button class="icon-btn" :title="t('Send to back')" @click="reorder('back')"><Icon name="back" :size="15" /></button>
        </div>
      </div>

      <Section v-if="isData" :title="t('Content')">
        <div class="prow">
          <span class="lbl">{{ t('Source') }}</span>
          <select v-model="el.source" class="select" @change="onSource">
            <optgroup v-for="g in SOURCES" :key="g.label" :label="g.label">
              <option v-for="f in g.fields" :key="f.key" :value="f.key">{{ f.label }}</option>
            </optgroup>
          </select>
        </div>
        <textarea v-if="el.source === 'free'" v-model="el.text" class="textarea" rows="2" :placeholder="t('Enter the text')"></textarea>
        <div class="prow">
          <span class="lbl">{{ t('Prefix') }}</span>
          <input v-model="el.prefix" class="input" :placeholder="PREFIX_HINT[el.type]" :title="PREFIX_TITLE[el.type]" spellcheck="false" />
        </div>
        <Segmented :model-value="el.type" :options="RENDER" stretch :title="t('Rendering')" @update:model-value="setType" />
      </Section>

      <Section :title="t('Position and size')">
        <div class="g2">
          <NumField v-model="el.x" label="X" unit="mm" :step="0.5" :title="t('Horizontal position')" />
          <NumField v-model="el.y" label="Y" unit="mm" :step="0.5" :title="t('Vertical position')" />
          <NumField v-model="el.w" :label="t('W')" unit="mm" :step="0.5" :min="0.2" :title="t('Width')" />
          <NumField v-model="el.h" :label="t('H')" unit="mm" :step="0.5" :min="0.2" :title="t('Height')" />
        </div>
        <div class="row">
          <Check v-model="el.locked">{{ t('Lock') }}</Check>
          <span class="spacer"></span>
          <Check v-model="el.hidden">{{ t('Hide') }}</Check>
        </div>
      </Section>

      <Section v-if="hasText" :title="el.type === 'barcode' ? t('Text under the code') : t('Typography')">
        <select v-model="st.font" class="select" :title="t('Font')" :style="{ fontFamily: FONTS.find(f => f.id === st.font)?.css }">
          <option v-for="f in FONTS" :key="f.id" :value="f.id">{{ f.label }}</option>
        </select>
        <div class="g2">
          <NumField v-model="st.size" :label="t('Size')" unit="pt" :step="0.5" :min="2" :max="400" :decimals="2" :title="t('Size in points')" />
          <select v-model.number="st.weight" class="select" :title="t('Weight')">
            <option v-for="w in WEIGHTS" :key="w.value" :value="w.value">{{ w.label }}</option>
          </select>
        </div>
        <div v-if="el.type === 'text'" class="g2">
          <NumField v-model="st.lineHeight" :label="t('Lead.')" :step="0.05" :min="0.6" :max="3" :title="t('Leading (multiple of the font size)')" />
          <NumField v-model="st.letterSpacing" :label="t('Track.')" unit="pt" :step="0.1" :min="-2" :max="10" :title="t('Tracking (letter spacing)')" />
        </div>
        <div class="row">
          <Segmented v-model="st.align" :options="el.type === 'text' ? H_ALIGN : H_ALIGN.slice(0, 3)" icon-only />
          <Segmented v-if="el.type === 'text'" v-model="st.valign" :options="V_ALIGN" icon-only />
        </div>
        <div class="row">
          <button class="icon-btn" :class="{ on: st.italic }" :title="t('Italic')" @click="st.italic = !st.italic"><Icon name="italic" :size="15" /></button>
          <button v-if="el.type === 'text'" class="icon-btn" :class="{ on: st.uppercase }" :title="t('Uppercase')" @click="st.uppercase = !st.uppercase"><Icon name="caseUpper" :size="15" /></button>
          <div class="grow"><ColorField v-model="st.color" /></div>
        </div>
        <div v-if="el.type === 'text'" class="prow">
          <span class="lbl">{{ t('Overflow') }}</span>
          <select v-model="st.fit" class="select">
            <option v-for="f in FIT" :key="f.value" :value="f.value">{{ f.label }}</option>
          </select>
        </div>
      </Section>

      <Section v-if="el.type === 'barcode' || el.type === 'qr'" :title="t('Code')">
        <div v-if="el.type === 'barcode'" class="row">
          <Check v-model="el.code.showText">{{ t('Show the value under the code') }}</Check>
        </div>
        <div class="prow">
          <span class="lbl">{{ t('Colour') }}</span>
          <ColorField v-model="st.color" />
        </div>
        <p class="hint">{{ t('Simulated rendering: stable pattern derived from the value, not readable by a scanner.') }}</p>
      </Section>

      <Section v-if="el.type === 'line' || el.type === 'rect'" :title="t('Stroke')">
        <div class="g2">
          <NumField v-model="el.shape.strokeWidth" :label="t('Thick.')" unit="mm" :step="0.05" :min="0" :max="20" :title="t('Stroke thickness')" />
          <select v-model="el.shape.dash" class="select" :title="t('Stroke style')">
            <option v-for="d in DASH" :key="d.value" :value="d.value">{{ d.label }}</option>
          </select>
        </div>
        <div class="prow"><span class="lbl">{{ t('Colour') }}</span><ColorField v-model="el.shape.strokeColor" /></div>
        <template v-if="el.type === 'rect'">
          <div class="prow"><span class="lbl">{{ t('Background') }}</span><ColorField v-model="el.shape.fill" allow-none /></div>
          <div class="prow"><span class="lbl">{{ t('Corners') }}</span><NumField v-model="st.radius" unit="mm" :step="0.5" :min="0" /></div>
        </template>
        <p v-if="el.type === 'line'" class="hint">{{ t('The line follows the longer side of its box: horizontal if the box is wider than it is tall.') }}</p>
      </Section>

      <Section v-if="el.type === 'image'" :title="t('Image')">
        <Segmented v-model="el.fit" :options="IMG_FIT" stretch :title="t('Image fit')" />
      </Section>

      <Section v-if="el.type !== 'line' && el.type !== 'rect'" :title="t('Box')">
        <div class="prow"><span class="lbl">{{ t('Background') }}</span><ColorField v-model="st.bg" allow-none /></div>
        <div class="g2">
          <NumField v-model="st.padding" :label="t('Padding')" unit="mm" :step="0.1" :min="0" :max="50" :title="t('Inner padding')" />
          <NumField v-model="st.radius" :label="t('Corners')" unit="mm" :step="0.5" :min="0" :title="t('Corner radius')" />
        </div>
        <div class="g2">
          <NumField v-model="st.borderWidth" :label="t('Border')" unit="mm" :step="0.05" :min="0" :max="10" :title="t('Border thickness')" />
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
