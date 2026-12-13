<script setup>
// Shown in place of a screen while its file loads (after a short delay), or when it cannot be loaded: network
// failure, or plugin updated while the page was open (the files of the previous version no longer exist).
// The error itself goes to the plugin log through the error safety net (errors.js), not on the screen.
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
