// Start-up before the first screen is mounted. App.vue reads the selection and the template library once mounted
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

/** Returns the function that removes the window listeners (tests). */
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

/** Longest wait for the engine before the start-up error screen. */
export const ENGINE_TIMEOUT_MS = 30 * 1000

/**
 * Written with text nodes only: no markup built from text.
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
 * Mounts once the engine is there, or shows the start-up error screen (start-up data refused, engine not loaded in time).
 * Resolves true once mounted.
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
