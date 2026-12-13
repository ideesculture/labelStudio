// Short message at the bottom of the screen (App.vue), shared by every screen, the router and the error net.
import { shallowRef } from 'vue'

/**
 * Message shown: { msg, kind ('info' | 'error'), t (time it was shown), link ({ href, label } or null) }.
 * Shallow: the value is the object itself, not a proxy, so that the timer of a message recognises it.
 */
export const activeToast = shallowRef(null)

// Display times, in ms: a message with a link stays longer, to leave time to click
const SHORT = 3200
const LONG = 12000

// link: optional { href, label } shown after the message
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
