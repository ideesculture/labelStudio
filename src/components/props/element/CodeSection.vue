<script setup>
// Barcode or QR code: value shown under a barcode, colour of the code.
import { selectedEl as el } from '../../../store'
import ColorField from '../../ColorField.vue'
import Check from '../../Check.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'
</script>

<template>
  <Section :title="t('Code')">
    <div v-if="el.type === 'barcode'" class="row">
      <Check v-model="el.code.showText">{{ t('Show the value under the code') }}</Check>
    </div>
    <div class="prow">
      <span class="lbl">{{ t('Colour') }}</span>
      <ColorField v-model="el.style.color" />
    </div>
    <p class="hint">{{ t('Simulated rendering: stable pattern derived from the value, not readable by a scanner.') }}</p>
  </Section>
</template>
