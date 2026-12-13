<script setup>
// Fit of an image in its box.
import { selectedEl as el } from '../../../store'
import Segmented from '../../Segmented.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'

const IMG_FIT = [
  { value: 'contain', label: t('Contain'), title: t('Whole image, proportions kept') },
  { value: 'cover', label: t('Fill'), title: t('Fills the box, proportions kept (crops)') },
  { value: 'stretch', label: t('Stretch'), title: t('Fills the box by distorting the image') },
]
</script>

<template>
  <Section :title="t('Image')">
    <Segmented v-model="el.fit" :options="IMG_FIT" stretch :title="t('Image fit')" />
  </Section>
</template>
