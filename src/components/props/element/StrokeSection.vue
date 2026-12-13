<script setup>
// Stroke of a line or a rectangle; background and corners of a rectangle.
import { useId } from 'vue'
import { selectedEl as el } from '../../../store'
import NumField from '../../NumField.vue'
import ColorField from '../../ColorField.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'

const uid = useId()
const id = (name) => `${uid}-${name}`
const DASH = [
  { value: 'solid', label: t('Solid') },
  { value: 'dashed', label: t('Dashed') },
  { value: 'dotted', label: t('Dotted') },
]
</script>

<template>
  <Section :title="t('Stroke')">
    <div class="g2">
      <NumField v-model="el.shape.strokeWidth" :label="t('Thick.')" unit="mm" :step="0.05" :min="0" :max="20" :title="t('Stroke thickness')" />
      <select v-model="el.shape.dash" class="select" :title="t('Stroke style')" :aria-label="t('Stroke style')">
        <option v-for="d in DASH" :key="d.value" :value="d.value">{{ d.label }}</option>
      </select>
    </div>
    <div class="prow"><label class="lbl" :for="id('stroke')">{{ t('Colour') }}</label><ColorField v-model="el.shape.strokeColor" :input-id="id('stroke')" /></div>
    <template v-if="el.type === 'rect'">
      <div class="prow"><label class="lbl" :for="id('fill')">{{ t('Background') }}</label><ColorField v-model="el.shape.fill" allow-none :input-id="id('fill')" /></div>
      <div class="prow">
        <label class="lbl" :for="id('radius')">{{ t('Corners') }}</label>
        <NumField v-model="el.style.radius" unit="mm" :step="0.5" :min="0" :input-id="id('radius')" />
      </div>
    </template>
    <p v-if="el.type === 'line'" class="hint">{{ t('The line follows the longer side of its box: horizontal if the box is wider than it is tall.') }}</p>
  </Section>
</template>
