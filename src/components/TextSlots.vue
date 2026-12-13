<script setup>
// Translated sentence with parts given by the template: each {name} of the text is replaced by the slot of the same
// name (markup, components), the rest is plain text. Replaces v-html: the dictionaries never hold HTML, and a value
// put in the text can never become markup.
//   <TextSlots :text="t('{key} selects everything.')"><template #key><span class="kbd">Ctrl A</span></template></TextSlots>
// A {name} without a slot is shown as written.
import { computed } from 'vue'

const props = defineProps({
  /** Text with {name} placeholders (already translated). */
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
