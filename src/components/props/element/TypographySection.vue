<script setup>
// Typography of a text, or of the value under a barcode: font, size, weight, spacing, alignment, colour, overflow.
import { computed, useId } from 'vue'
import { selectedEl as el } from '../../../store'
import { FONTS, WEIGHTS } from '../../../data/fonts'
import Icon from '../../Icon.vue'
import NumField from '../../NumField.vue'
import Segmented from '../../Segmented.vue'
import ColorField from '../../ColorField.vue'
import Section from '../../Section.vue'
import { t } from '../../../lib/i18n'

const st = computed(() => el.value.style)
const fitId = useId()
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
</script>

<template>
  <Section :title="el.type === 'barcode' ? t('Text under the code') : t('Typography')">
    <select v-model="st.font" class="select" :title="t('Font')" :aria-label="t('Font')" :style="{ fontFamily: FONTS.find(f => f.id === st.font)?.css }">
      <option v-for="f in FONTS" :key="f.id" :value="f.id">{{ f.label }}</option>
    </select>
    <div class="g2">
      <NumField v-model="st.size" :label="t('Size')" unit="pt" :step="0.5" :min="2" :max="400" :decimals="2" :title="t('Size in points')" />
      <select v-model.number="st.weight" class="select" :title="t('Weight')" :aria-label="t('Weight')">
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
      <button class="icon-btn" :class="{ on: st.italic }" :title="t('Italic')" :aria-label="t('Italic')"
        :aria-pressed="!!st.italic" @click="st.italic = !st.italic"><Icon name="italic" :size="15" /></button>
      <button v-if="el.type === 'text'" class="icon-btn" :class="{ on: st.uppercase }" :title="t('Uppercase')" :aria-label="t('Uppercase')"
        :aria-pressed="!!st.uppercase" @click="st.uppercase = !st.uppercase"><Icon name="caseUpper" :size="15" /></button>
      <div class="grow"><ColorField v-model="st.color" :label="t('Text colour')" /></div>
    </div>
    <div v-if="el.type === 'text'" class="prow">
      <label class="lbl" :for="fitId">{{ t('Overflow') }}</label>
      <select :id="fitId" v-model="st.fit" class="select">
        <option v-for="f in FIT" :key="f.value" :value="f.value">{{ f.label }}</option>
      </select>
    </div>
  </Section>
</template>

<style scoped>
.grow { flex: 1; min-width: 0; }
</style>
