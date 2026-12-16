// Every access is protected: the storage may be full, refused (private browsing) or unavailable

export function readItem(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** Returns false when the storage refused it. */
export function writeItem(key, value) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // nothing to remove
  }
}

// Copy of the server library written by earlier plugin versions. The demo still uses that key: purged in the plugin only
const LEGACY_PLUGIN_KEYS = ['labelstudio.library.v1']

export function purgeLegacyPluginKeys() {
  for (const key of LEGACY_PLUGIN_KEYS) removeItem(key)
}
