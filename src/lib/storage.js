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
