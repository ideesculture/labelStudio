<script setup>
// Content of a text, barcode or QR code element: data source, free text, prefix, rendering.
import { computed, useId } from 'vue'
import { state, selectedEl as el, setElementType } from '../../../store'
import { apiMode } from '../../../lib/api'
import { paletteGroups, fieldDefinition } from '../../../lib/catalog'
import { isFieldKey } from '../../../lib/template'
import Segmented from '../../Segmented.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'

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

const uid = useId()
const id = (name) => `${uid}-${name}`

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
</script>

<template>
  <Section :title="t('Content')">
    <div class="prow">
      <label class="lbl" :for="id('source')">{{ t('Source') }}</label>
      <select :id="id('source')" v-model="el.source" class="select" @change="onSource">
        <optgroup v-for="g in SOURCES" :key="g.label" :label="g.label">
          <option v-for="f in g.fields" :key="f.key" :value="f.key">{{ f.label }}</option>
        </optgroup>
      </select>
    </div>
    <textarea v-if="el.source === 'free'" v-model="el.text" class="textarea" rows="2" :placeholder="t('Enter the text')" :aria-label="t('Free text')"></textarea>
    <div class="prow">
      <label class="lbl" :for="id('prefix')">{{ t('Prefix') }}</label>
      <input :id="id('prefix')" v-model="el.prefix" class="input" :placeholder="PREFIX_HINT[el.type]" :title="PREFIX_TITLE[el.type]" spellcheck="false" />
    </div>
    <Segmented :model-value="el.type" :options="RENDER" stretch :title="t('Rendering')" @update:model-value="setElementType(el, $event)" />
  </Section>
</template>
