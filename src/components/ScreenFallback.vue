<script setup>
// Shown while the file of a screen loads, or when it cannot be loaded: network failure, or plugin updated while the
// page was open (the previous files are gone). The error itself goes to the plugin log (errors.js)
import Icon from './Icon.vue'
import { t } from '../lib/i18n'

defineProps({ error: { type: Error, default: null } })
const reload = () => location.reload()
</script>

<template>
  <div v-if="error" class="boot err screen-error">
    <Icon name="warning" :size="18" />{{ t('This screen could not be loaded.') }}
    <button class="btn" @click="reload">{{ t('Reload the page') }}</button>
  </div>
  <div v-else class="boot"><Icon name="clock" :size="18" />{{ t('Loading…') }}</div>
</template>

<style scoped>
.boot { display: flex; align-items: center; justify-content: center; gap: 10px; height: 100vh; color: var(--text-2); font-size: 14px; }
.boot.err { color: var(--danger); }
</style>
