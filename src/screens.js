// Screens of the application loaded on demand: each one is a separate file of the build, loaded the first time
// it is shown (printing does not load the editor, nor the reverse). ScreenFallback is shown while a screen loads
// (after 200 ms) or when it cannot be loaded; the error goes to the plugin log through the error safety net
// (errors.js), without the address of the file.
import { defineAsyncComponent } from 'vue'
import ScreenFallback from './components/ScreenFallback.vue'

const loaders = new WeakMap()

/** Screen component loaded by loader (() => import(…)) the first time it is shown. */
export function screen(loader) {
  let request = null
  const load = () => (request ??= loader().catch((err) => {
    request = null // tried again the next time the screen is shown
    throw withoutUrls(err)
  }))
  const component = defineAsyncComponent({ loader: load, loadingComponent: ScreenFallback, errorComponent: ScreenFallback, delay: 200 })
  loaders.set(component, load)
  return component
}

/** Loading of the file of a screen made by screen() (the same request as the one Vue makes); nothing for another value. */
export function loadScreen(component) {
  return loaders.get(component)?.() ?? Promise.resolve()
}

/**
 * The same error without the addresses it quotes (a failed import quotes the full address of the file): only the
 * file name is kept, and no stack frames, which hold the addresses of the files too.
 */
export function withoutUrls(err) {
  if (!(err instanceof Error)) return err
  const e = new (err instanceof TypeError ? TypeError : Error)(String(err.message).replace(/\b[a-z][\w+.-]*:\/\/\S*\/([^/\s]+)/gi, '$1'))
  e.stack = e.name + ': ' + e.message
  return e
}
