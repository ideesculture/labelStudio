<script setup>
import { computed, useId } from 'vue'
import { state, setLabelSize } from '../../store'
import { LABEL_PRESETS, LABEL_MIN, LABEL_MAX } from '../../data/presets'
import Icon from '../Icon.vue'
import NumField from '../NumField.vue'
import ColorField from '../ColorField.vue'
import Check from '../Check.vue'
import Section from '../Section.vue'
import { t, tn } from '../../lib/i18n'

const label = computed(() => state.template.label)
// ids of the fields named by the labels of the rows
const uid = useId()
const fieldId = (name) => `${uid}-${name}`
const preset = computed(() => LABEL_PRESETS.find((p) => Math.abs(p.w - label.value.width) < 0.01 && Math.abs(p.h - label.value.height) < 0.01)?.id || '')
const rotated = computed(() => LABEL_PRESETS.find((p) => Math.abs(p.h - label.value.width) < 0.01 && Math.abs(p.w - label.value.height) < 0.01))

function applyPreset(id) {
  const p = LABEL_PRESETS.find((x) => x.id === id)
  if (p) setLabelSize(p.w, p.h)
}
function swap() { setLabelSize(label.value.height, label.value.width) }

const outside = computed(() => {
  const s = label.value.safety
  return state.template.elements.filter((e) => !e.hidden && (
    e.x < s - 0.01 || e.y < s - 0.01 || e.x + e.w > label.value.width - s + 0.01 || e.y + e.h > label.value.height - s + 0.01)).length
})
</script>

<template>
  <div>
    <Section :title="t('Template')">
      <div class="prow">
        <label class="lbl" :for="fieldId('name')">{{ t('Name') }}</label>
        <input :id="fieldId('name')" v-model="state.template.name" class="input" spellcheck="false" />
      </div>
    </Section>

    <Section :title="t('Label size')">
      <div class="prow">
        <label class="lbl" :for="fieldId('preset')">{{ t('Preset') }}</label>
        <select :id="fieldId('preset')" class="select" :value="preset" @change="applyPreset($event.target.value)">
          <option value="" disabled>{{ rotated ? t('{name} (rotated)', { name: rotated.label }) : t('Custom size') }}</option>
          <option v-for="p in LABEL_PRESETS" :key="p.id" :value="p.id">{{ p.label }}</option>
        </select>
      </div>
      <div class="size-row">
        <NumField :model-value="label.width" :label="t('W')" unit="mm" :step="1" :min="LABEL_MIN" :max="LABEL_MAX" :title="t('Width')"
          @update:model-value="label.width = $event" />
        <button class="icon-btn" :title="t('Swap width and height')" :aria-label="t('Swap width and height')" @click="swap"><Icon name="swap" :size="15" /></button>
        <NumField :model-value="label.height" :label="t('H')" unit="mm" :step="1" :min="LABEL_MIN" :max="LABEL_MAX" :title="t('Height')"
          @update:model-value="label.height = $event" />
      </div>
      <p class="hint">{{ t('From {min} to {max} mm (full A3 page).', { min: LABEL_MIN, max: LABEL_MAX }) }}</p>
    </Section>

    <Section :title="t('Appearance')">
      <div class="prow"><label class="lbl" :for="fieldId('bg')">{{ t('Background') }}</label><ColorField v-model="label.bg" :input-id="fieldId('bg')" /></div>
      <div class="prow">
        <label class="lbl" :for="fieldId('radius')">{{ t('Rounded corners') }}</label>
        <NumField v-model="label.radius" unit="mm" :step="0.5" :min="0" :max="50" :input-id="fieldId('radius')" />
      </div>
      <Check v-model="label.showCut">{{ t('Show the cut border') }}</Check>
    </Section>

    <Section :title="t('Safety margin')">
      <div class="prow">
        <label class="lbl" :for="fieldId('safety')">{{ t('Margin') }}</label>
        <NumField v-model="label.safety" unit="mm" :step="0.5" :min="0" :max="50" :input-id="fieldId('safety')" />
      </div>
      <Check v-model="label.showSafety">{{ t('Show the margin (dotted line)') }}</Check>
      <div v-if="outside" class="note warn">
        <Icon name="warning" :size="14" />
        <span>{{ tn('{n} element extends beyond the safety margin; trimming may crop it.', '{n} elements extend beyond the safety margin; trimming may crop them.', outside) }}</span>
      </div>
      <p v-else class="hint">{{ t('Inner area where content is safe from cutting tolerances.') }}</p>
    </Section>
  </div>
</template>

<style scoped>
.size-row { display: grid; grid-template-columns: 1fr auto 1fr; gap: 4px; align-items: center; }
</style>
