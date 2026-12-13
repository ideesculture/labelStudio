<script setup>
import { ref, onMounted, watch, computed, nextTick } from 'vue'
import { initLibrary } from './store'
import { activeToast, closeToast } from './toast'
import { route, status } from './router'
import { device } from './lib/device'
import { apiMode } from './lib/api'
import { postToParent } from './lib/host'
import { initSelection, selection } from './lib/selection'
import { t } from './lib/i18n'
import Icon from './components/Icon.vue'
import { screen, loadScreen } from './screens'

// Screens loaded on demand (screens.js)
const TabletScreen = screen(() => import('./components/TabletScreen.vue'))
const EditorScreen = screen(() => import('./components/EditorScreen.vue'))
const PrintScreen = screen(() => import('./components/PrintScreen.vue'))
const InstallScreen = screen(() => import('./components/InstallScreen.vue'))
const ConfigScreen = screen(() => import('./components/ConfigScreen.vue'))

const ready = computed(() => !apiMode || selection.ready)
const usable = computed(() => ['ok', 'newer'].includes(status.schema) && status.engine === 'ok')

// Start-up: selection of the host page, then template library. Runs at mount when the plugin is usable,
// otherwise as soon as it becomes usable (installation or migration done in #/installation).
const started = ref(false)
const libraryError = ref(null)
async function start() {
  libraryError.value = null
  if (apiMode && (!started.value || selection.error)) {
    selection.error = null
    selection.ready = false
    await initSelection()
    if (selection.error) return
  }
  started.value = true
  try {
    await initLibrary(apiMode ? selection.table : null)
  } catch (e) {
    console.error(e)
    // always an object, so that a rejection without a value still shows the error state
    const message = e instanceof Error ? e.message : e ? String(e) : ''
    libraryError.value = { message: message || t('unknown error') }
  }
}

// Screen shown, or null while one of the start-up states (preparing, errors) is shown instead
const view = computed(() => {
  if (route.name === 'install') return InstallScreen
  if (route.name === 'config') return ConfigScreen
  if (!ready.value || (selection.error && apiMode) || libraryError.value) return null
  if (device.tablet) return TabletScreen
  return route.name === 'print' ? PrintScreen : EditorScreen
})

// Waits until the screen chosen at start-up is shown: its file loaded (or its loading failed, the error screen
// is then shown), and Vue has rendered it
async function viewShown() {
  await nextTick()
  try {
    await loadScreen(view.value)
  } catch {
    // shown by ScreenFallback, reported by the error safety net
  }
  // the rendering of the loaded screen (or of its error screen) is done in the microtasks that follow
  await new Promise((resolve) => setTimeout(resolve, 0))
}

onMounted(async () => {
  // Not usable: the router shows the installation (or configuration) screen, which needs no selection;
  // selection.ready stays false so that nothing is read from the plugin tables before the installation
  if (!apiMode || usable.value) await start()
  // The host page removes its own "Close" button on "ready": only once a screen is really there
  await viewShown()
  postToParent('ready', { route: route.name })
})
watch(usable, (now, before) => { if (apiMode && now && !before && !started.value) start() })
// Title of the parent document (optional, § g.5)
// Toast announced by screen readers: errors at once (assertive), other messages when idle (polite). Both live
// regions stay in the page, so that the message inserted into them is announced
const LIVE = ['polite', 'assertive']
const liveOf = (toast) => (toast.kind === 'error' ? 'assertive' : 'polite')
const TITLES = { print: t('Print labels'), editor: t('Label editor'), config: t('labelStudio configuration'), install: t('labelStudio installation') }
watch(() => route.name, (n) => { document.title = TITLES[n] || t('Labels'); postToParent('title', { title: document.title }) }, { immediate: true })
</script>

<template>
  <div v-if="apiMode && status.schema === 'newer'" class="newer">
    <Icon name="warning" :size="14" />{{ t('Plugin version older than the database: template editing disabled') }}
  </div>
  <component :is="view" v-if="view" />
  <div v-else-if="!ready" class="boot"><Icon name="clock" :size="18" />{{ t('Preparing the selection…') }}</div>
  <div v-else-if="selection.error && apiMode" class="boot err">
    <Icon name="warning" :size="18" />{{ selection.error.message }}
    <button class="btn" @click="start">{{ t('Retry') }}</button>
  </div>
  <div v-else-if="libraryError" class="boot err">
    <Icon name="warning" :size="18" />{{ t('The template library could not be loaded: {message}', { message: libraryError.message }) }}
    <button class="btn" @click="start">{{ t('Retry') }}</button>
  </div>
  <div v-for="live in LIVE" :key="live" :aria-live="live" aria-atomic="true">
    <transition name="toast">
      <div v-if="activeToast && liveOf(activeToast) === live" class="toast" :class="activeToast.kind">
        <Icon :name="activeToast.kind === 'error' ? 'warning' : 'check'" :size="14" />{{ activeToast.msg }}
        <a v-if="activeToast.link" :href="activeToast.link.href" target="_blank" rel="noopener" @click="closeToast">{{ activeToast.link.label }}</a>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.newer { display: flex; align-items: center; gap: 8px; justify-content: center; padding: 6px 12px; background: #fff4e5; color: #8a4b00; font-size: 12.5px; border-bottom: 1px solid #f3d8b0; }
.boot { display: flex; align-items: center; justify-content: center; gap: 10px; height: 100vh; color: var(--text-2); font-size: 14px; }
.boot.err { color: var(--danger); }
.toast {
  position: fixed; left: 50%; bottom: 48px; transform: translateX(-50%); z-index: 300;
  display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: var(--radius);
  background: #1f242b; color: #fff; box-shadow: var(--shadow-pop); font-weight: 500; max-width: 80vw;
}
.toast.error { background: var(--danger); }
.toast a { color: inherit; text-decoration: underline; font-weight: 600; }
.toast-enter-active, .toast-leave-active { transition: opacity .18s, transform .18s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 8px); }
</style>
