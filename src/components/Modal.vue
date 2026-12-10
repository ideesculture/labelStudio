<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'
import { t } from '../lib/i18n'
const props = defineProps({ title: String, wide: Boolean })
const emit = defineEmits(['close'])
const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); emit('close') } }
onMounted(() => window.addEventListener('keydown', onKey, true))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true))
</script>

<template>
  <Teleport to="body">
    <div class="backdrop" @pointerdown.self="emit('close')">
      <div class="modal" :class="{ wide }" role="dialog" :aria-label="title">
        <header>
          <h2>{{ title }}</h2>
          <button class="icon-btn" :title="t('Close (Esc)')" @click="emit('close')"><Icon name="x" /></button>
        </header>
        <div class="mbody scroll"><slot /></div>
        <footer v-if="$slots.footer"><slot name="footer" /></footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.backdrop { position: fixed; inset: 0; z-index: 200; background: rgba(20, 24, 31, .38); display: grid; place-items: center; padding: 24px; }
.modal {
  width: min(460px, 100%); max-height: calc(100vh - 48px); display: flex; flex-direction: column;
  background: var(--panel); border-radius: 10px; box-shadow: 0 24px 64px rgba(16, 24, 40, .28);
  font-size: 13px;
}
.modal.wide { width: min(1080px, 100%); height: min(760px, calc(100vh - 48px)); }
header { display: flex; align-items: center; padding: 14px 14px 10px 20px; }
h2 { flex: 1; margin: 0; font-size: 16px; font-weight: 650; }
.mbody { flex: 1; min-height: 0; overflow: auto; padding: 4px 20px 16px; }
footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 20px; border-top: 1px solid var(--border); }
footer :deep(.btn) { height: 32px; padding: 0 14px; }
</style>
