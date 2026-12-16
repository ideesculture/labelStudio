// Images (base64, up to 200 KB each) are compared as strings, outside the JSON: serializing them at every step of a
// drag is slow

// Canonical JSON: sorted keys
export function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']'
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  return JSON.stringify(v ?? null)
}

export function canonWithoutImages(tpl) {
  const { images, ...rest } = tpl
  return canon(rest)
}

/** New entries sharing the same strings: the copy does not change with the editor. */
export function copyImages(images) {
  return Array.isArray(images) ? images.map((img) => ({ ...img })) : undefined
}

const withoutSrc = (img) => (img && typeof img === 'object' ? { ...img, src: null } : img)

export function sameImages(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return !Array.isArray(a) && !Array.isArray(b)
  if (a.length !== b.length) return false
  return a.every((img, i) => img?.src === b[i]?.src && canon(withoutSrc(img)) === canon(withoutSrc(b[i])))
}
