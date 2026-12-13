<script setup>
// Box of an element other than a line or a rectangle: background, padding, corners, border.
import { selectedEl as el } from '../../../store'
import NumField from '../../NumField.vue'
import ColorField from '../../ColorField.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'
</script>

<template>
  <Section :title="t('Box')">
    <div class="prow"><span class="lbl">{{ t('Background') }}</span><ColorField v-model="el.style.bg" allow-none /></div>
    <div class="g2">
      <NumField v-model="el.style.padding" :label="t('Padding')" unit="mm" :step="0.1" :min="0" :max="50" :title="t('Inner padding')" />
      <NumField v-model="el.style.radius" :label="t('Corners')" unit="mm" :step="0.5" :min="0" :title="t('Corner radius')" />
    </div>
    <div class="g2">
      <NumField v-model="el.style.borderWidth" :label="t('Border')" unit="mm" :step="0.05" :min="0" :max="10" :title="t('Border thickness')" />
      <ColorField v-model="el.style.borderColor" />
    </div>
  </Section>
</template>
