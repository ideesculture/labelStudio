// Screens loaded on demand, each one a separate file of the build. ScreenFallback is shown while a screen loads (after
// 200 ms) or when it cannot be loaded
import { defineAsyncComponent } from 'vue'
import ScreenFallback from './components/ScreenFallback.vue'

const loaders = new WeakMap()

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

/** Same request as the one made by Vue; nothing for a component not made by screen(). */
export function loadScreen(component) {
  return loaders.get(component)?.() ?? Promise.resolve()
}

/** A failed import quotes the full address of the file: only its name is kept, without the stack. */
export function withoutUrls(err) {
  if (!(err instanceof Error)) return err
  const e = new (err instanceof TypeError ? TypeError : Error)(String(err.message).replace(/\b[a-z][\w+.-]*:\/\/\S*\/([^/\s]+)/gi, '$1'))
  e.stack = e.name + ': ' + e.message
  return e
}
