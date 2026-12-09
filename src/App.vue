<script setup>
import { onMounted } from 'vue'
import { state, initLibrary } from './store'
import { route } from './router'
import { device } from './lib/device'
import TabletScreen from './components/TabletScreen.vue'
import EditorScreen from './components/EditorScreen.vue'
import PrintScreen from './components/PrintScreen.vue'
import Icon from './components/Icon.vue'

onMounted(() => { initLibrary() })
</script>

<template>
  <TabletScreen v-if="device.tablet" />
  <PrintScreen v-else-if="route.name === 'print'" />
  <EditorScreen v-else />
  <transition name="toast">
    <div v-if="state.ui.toast" class="toast" :class="state.ui.toast.kind">
      <Icon :name="state.ui.toast.kind === 'error' ? 'warning' : 'check'" :size="14" />{{ state.ui.toast.msg }}
    </div>
  </transition>
</template>

<style scoped>
.toast {
  position: fixed; left: 50%; bottom: 48px; transform: translateX(-50%); z-index: 300;
  display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: var(--radius);
  background: #1f242b; color: #fff; box-shadow: var(--shadow-pop); font-weight: 500; max-width: 80vw;
}
.toast.error { background: var(--danger); }
.toast-enter-active, .toast-leave-active { transition: opacity .18s, transform .18s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 8px); }
</style>
