// Comparison and copies of the template that leave its embedded images aside. The images are JPEG files in
// base64 (up to 200 KB each): serializing them at every change (each step of a drag) is what made the
// "unsaved changes" test and the undo history slow and heavy. The rest of the template is compared as JSON;
// the images are compared entry by entry, their content (src) as a plain string comparison, without
// serializing it.

// Canonical JSON (sorted keys) to compare the editor content with the saved version
export function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']'
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}'
  return JSON.stringify(v ?? null)
}

/** Canonical JSON of the template without its images. */
export function canonWithoutImages(tpl) {
  const { images, ...rest } = tpl
  return canon(rest)
}

/**
 * Copy of an image list: new entries, sharing their content (strings are immutable), so that a copy kept
 * aside never changes with the editor. Undefined when the template has no image list.
 */
export function copyImages(images) {
  return Array.isArray(images) ? images.map((img) => ({ ...img })) : undefined
}

// An image entry without its content, for the comparison of its other properties (name, size…)
const withoutSrc = (img) => (img && typeof img === 'object' ? { ...img, src: null } : img)

/** True when two image lists are the same: same entries, in the same order, with the same content. */
export function sameImages(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return !Array.isArray(a) && !Array.isArray(b)
  if (a.length !== b.length) return false
  return a.every((img, i) => img?.src === b[i]?.src && canon(withoutSrc(img)) === canon(withoutSrc(b[i])))
}
