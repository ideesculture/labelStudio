<script setup>
// Stroke of a line or a rectangle; background and corners of a rectangle.
import { selectedEl as el } from '../../../store'
import NumField from '../../NumField.vue'
import ColorField from '../../ColorField.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'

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
      <select v-model="el.shape.dash" class="select" :title="t('Stroke style')">
        <option v-for="d in DASH" :key="d.value" :value="d.value">{{ d.label }}</option>
      </select>
    </div>
    <div class="prow"><span class="lbl">{{ t('Colour') }}</span><ColorField v-model="el.shape.strokeColor" /></div>
    <template v-if="el.type === 'rect'">
      <div class="prow"><span class="lbl">{{ t('Background') }}</span><ColorField v-model="el.shape.fill" allow-none /></div>
      <div class="prow"><span class="lbl">{{ t('Corners') }}</span><NumField v-model="el.style.radius" unit="mm" :step="0.5" :min="0" /></div>
    </template>
    <p v-if="el.type === 'line'" class="hint">{{ t('The line follows the longer side of its box: horizontal if the box is wider than it is tall.') }}</p>
  </Section>
</template>
