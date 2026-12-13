<script setup>
import { ref, useId } from 'vue'
import Icon from './Icon.vue'
const props = defineProps({ title: { type: String, default: undefined }, collapsed: Boolean })
const open = ref(!props.collapsed)
const bodyId = useId()
</script>

<template>
  <section class="sec" :class="{ closed: !open }">
    <header class="sec-head">
      <button type="button" class="sec-toggle" :aria-expanded="open" :aria-controls="bodyId" @click="open = !open">
        <Icon :name="open ? 'chevronDown' : 'chevronRight'" :size="13" :stroke="2" />
        <span>{{ title }}</span>
      </button>
      <div class="sec-actions"><slot name="actions" /></div>
    </header>
    <div v-show="open" :id="bodyId" class="sec-body"><slot /></div>
  </section>
</template>

<style scoped>
.sec { border-bottom: 1px solid var(--border); }
.sec-head { display: flex; align-items: center; height: 34px; padding: 0 8px 0 6px; }
.sec-toggle {
  flex: 1; display: flex; align-items: center; gap: 5px; height: 26px;
  border: 0; background: transparent; padding: 0 4px; border-radius: var(--radius-sm);
  font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--text-2);
}
.sec-toggle:hover { color: var(--text); }
.sec-actions { display: flex; gap: 2px; }
.sec-body { padding: 2px 12px 12px; display: flex; flex-direction: column; gap: 8px; }
</style>
