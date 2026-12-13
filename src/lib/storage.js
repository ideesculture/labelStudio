// Local storage of the browser. Every access is protected: the storage may be full, refused (private browsing,
// browser settings) or unavailable, and the interface must keep working without it.

/** Value of a key, or null when it is missing or the storage cannot be read. */
export function readItem(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Writes a key; returns false when the storage refused it (full, unavailable). */
export function writeItem(key, value) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

/** Removes a key (nothing happens when the storage is unavailable). */
export function removeItem(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // nothing to remove
  }
}

// Keys that earlier versions wrote in the plugin and that are no longer used there: the copy of the server
// library (shared and group templates included), written by removeFromLibrary before the plugin kept the library
// on the server only. The demo still uses that key for its own library: purged in the plugin only.
const LEGACY_PLUGIN_KEYS = ['labelstudio.library.v1']

/** Removes what earlier versions left in the storage of the plugin users (startup.js, plugin only). */
export function purgeLegacyPluginKeys() {
  for (const key of LEGACY_PLUGIN_KEYS) removeItem(key)
}
