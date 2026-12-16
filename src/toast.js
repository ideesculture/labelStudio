// Message at the bottom of the screen (App.vue), shared by the screens, the router and the error net
import { shallowRef } from 'vue'

/**
 * { msg, kind ('info' | 'error'), t (time shown), link ({ href, label } or null) }.
 * Shallow: the value is the object itself, not a proxy, so that its timer recognises it.
 */
export const activeToast = shallowRef(null)

// In ms; longer with a link, to leave time to click
const SHORT = 3200
const LONG = 12000

// link: optional { href, label }
export function toast(msg, kind = 'info', link = null) {
  const shown = { msg, kind, t: Date.now(), link }
  activeToast.value = shown
  setTimeout(() => {
    if (activeToast.value === shown) activeToast.value = null
  }, link ? LONG : SHORT)
}

export function closeToast() {
  activeToast.value = null
}
