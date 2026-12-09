<script setup>
import { computed } from 'vue'
import { state, setLabelSize } from '../../store'
import { LABEL_PRESETS, LABEL_MIN, LABEL_MAX } from '../../data/presets'
import Icon from '../Icon.vue'
import NumField from '../NumField.vue'
import ColorField from '../ColorField.vue'
import Check from '../Check.vue'
import Section from '../Section.vue'

const L = computed(() => state.template.label)
const preset = computed(() => LABEL_PRESETS.find((p) => Math.abs(p.w - L.value.width) < 0.01 && Math.abs(p.h - L.value.height) < 0.01)?.id || '')
const rotated = computed(() => LABEL_PRESETS.find((p) => Math.abs(p.h - L.value.width) < 0.01 && Math.abs(p.w - L.value.height) < 0.01))

function applyPreset(id) {
  const p = LABEL_PRESETS.find((x) => x.id === id)
  if (p) setLabelSize(p.w, p.h)
}
function swap() { setLabelSize(L.value.height, L.value.width) }

const outside = computed(() => {
  const s = L.value.safety
  return state.template.elements.filter((e) => !e.hidden && (
    e.x < s - 0.01 || e.y < s - 0.01 || e.x + e.w > L.value.width - s + 0.01 || e.y + e.h > L.value.height - s + 0.01)).length
})
</script>

<template>
  <div>
    <Section title="Modèle">
      <div class="prow">
        <span class="lbl">Nom</span>
        <input v-model="state.template.name" class="input" spellcheck="false" />
      </div>
    </Section>

    <Section title="Format de l'étiquette">
      <div class="prow">
        <span class="lbl">Prédéfini</span>
        <select class="select" :value="preset" @change="applyPreset($event.target.value)">
          <option value="" disabled>{{ rotated ? rotated.label + ' (pivoté)' : 'Personnalisé' }}</option>
          <option v-for="p in LABEL_PRESETS" :key="p.id" :value="p.id">{{ p.label }}</option>
        </select>
      </div>
      <div class="size-row">
        <NumField :model-value="L.width" label="L" unit="mm" :step="1" :min="LABEL_MIN" :max="LABEL_MAX" title="Largeur"
          @update:model-value="L.width = $event" />
        <button class="icon-btn" title="Permuter largeur et hauteur" @click="swap"><Icon name="swap" :size="15" /></button>
        <NumField :model-value="L.height" label="H" unit="mm" :step="1" :min="LABEL_MIN" :max="LABEL_MAX" title="Hauteur"
          @update:model-value="L.height = $event" />
      </div>
      <p class="hint">De {{ LABEL_MIN }} à {{ LABEL_MAX }} mm (pleine page A3).</p>
    </Section>

    <Section title="Apparence">
      <div class="prow"><span class="lbl">Fond</span><ColorField v-model="L.bg" /></div>
      <div class="prow"><span class="lbl">Coins arrondis</span><NumField v-model="L.radius" unit="mm" :step="0.5" :min="0" :max="50" /></div>
      <Check v-model="L.showCut">Afficher la bordure de coupe</Check>
    </Section>

    <Section title="Marge de sécurité">
      <div class="prow"><span class="lbl">Marge</span><NumField v-model="L.safety" unit="mm" :step="0.5" :min="0" :max="50" /></div>
      <Check v-model="L.showSafety">Afficher la marge (pointillés)</Check>
      <div v-if="outside" class="note warn">
        <Icon name="warning" :size="14" />
        <span>{{ outside }} élément{{ outside > 1 ? 's dépassent' : ' dépasse' }} la marge de sécurité ; le massicotage risque de {{ outside > 1 ? 'les' : 'le' }} rogner.</span>
      </div>
      <p v-else class="hint">Zone intérieure où le contenu est à l'abri des tolérances de découpe.</p>
    </Section>
  </div>
</template>

<style scoped>
.size-row { display: grid; grid-template-columns: 1fr auto 1fr; gap: 4px; align-items: center; }
</style>
