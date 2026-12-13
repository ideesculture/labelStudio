<script setup>
// Position and size of the selected element, lock and visibility.
import { selectedEl as el } from '../../../store'
import NumField from '../../NumField.vue'
import Check from '../../Check.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'
</script>

<template>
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
</template>
