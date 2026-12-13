// Start-up of the application (main.js), before the first screen is mounted. Order:
// 1. device: tablet or computer (address, cookie, user agent), needed by the router;
// 2. rendering engine: shared script print/render.js, unless the host page has already loaded it;
// 3. host page: close request of the parent page (iframe);
// 4. demonstration: administrator switch (data/demo.js, empty in the plugin); plugin: removal of what earlier
//    versions left in the local storage (lib/storage.js);
// 5. editor: display preferences, local draft, undo history; plugin: preview records and field catalogue,
//    which wait for the selection of the host page (read by App.vue once the plugin is usable);
// 6. router: screen given by the address, then its changes.
// The selection and the template library are read by App.vue once mounted (start()).
import { initDevice } from './lib/device'
import { initEngine, engineReady } from './lib/engine'
import { initHost } from './lib/host'
import { initDemo } from './data/demo'
import { apiMode, bootError } from './lib/api'
import { logError } from './errors'
import { t } from './lib/i18n'
import { purgeLegacyPluginKeys } from './lib/storage'
import { initStore } from './store'
import { initRouter } from './router'

/** Runs the start-up; returns the function that removes the window listeners it added (tests). */
export function initApp() {
  initDevice()
  initEngine()
  const stopHost = initHost()
  initDemo()
  if (apiMode) purgeLegacyPluginKeys()
  initStore()
  const stopRouter = initRouter()
  return () => {
    stopHost()
    stopRouter()
  }
}

/** Longest wait for the engine loaded by URL (lib/engine.js) before the start-up error screen. */
export const ENGINE_TIMEOUT_MS = 30 * 1000

/**
 * Error screen shown instead of the application when it cannot start: written with text nodes only (no markup
 * built from text), in the element of the application.
 * @param {string} message for the user
 * @param {string} [detail] technical reason, shown under the message
 */
export function showStartError(message, detail = '') {
  const root = document.getElementById('app') || document.body
  const box = document.createElement('div')
  box.className = 'start-error'
  box.setAttribute('role', 'alert')
  const p = document.createElement('p')
  p.textContent = message
  box.appendChild(p)
  if (detail) {
    const small = document.createElement('p')
    small.className = 'start-error-detail'
    small.textContent = detail
    box.appendChild(small)
  }
  root.replaceChildren(box)
}

function withTimeout(promise, ms) {
  let timer
  const late = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error('print engine not loaded after ' + ms + ' ms')), ms)
  })
  return Promise.race([promise, late]).finally(() => clearTimeout(timer))
}

/**
 * Starts the application (main.js): start-up data of the host page checked (lib/hostBoot.js), start-up steps
 * (initApp), then mount once the engine is there. Shows the start-up error screen instead when the start-up data
 * were refused, or when the engine is not loaded within timeoutMs. Resolves true once mounted.
 * @param {() => void} mount
 */
export async function startApp(mount, timeoutMs = ENGINE_TIMEOUT_MS) {
  if (bootError) {
    console.error('labelStudio: start-up data refused:', bootError)
    showStartError(t('labelStudio cannot start: the start-up data of this page were refused. Reload the page; if this happens again, tell your administrator.'), bootError)
    return false
  }
  initApp()
  try {
    await withTimeout(engineReady(), timeoutMs)
  } catch (err) {
    console.error(err)
    logError(err, 'engine')
    showStartError(t('The print engine could not be loaded. Reload the page; if this happens again, tell your administrator.'))
    return false
  }
  mount()
  return true
}
