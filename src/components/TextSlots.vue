<script setup>
// Replaces each {name} of a translated sentence by the slot of that name (as is without a slot). Safer than v-html:
// a value put in the text can never become markup.
//   <TextSlots :text="t('{key} selects everything.')"><template #key><span class="kbd">Ctrl A</span></template></TextSlots>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
})

const parts = computed(() =>
  props.text
    .split(/(\{\w+\})/)
    .filter((part) => part !== '')
    .map((part) => {
      const m = /^\{(\w+)\}$/.exec(part)
      return m ? { slot: m[1], text: part } : { slot: null, text: part }
    }),
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i"><slot v-if="part.slot" :name="part.slot">{{ part.text }}</slot><template v-else>{{ part.text }}</template></template>
</template>
