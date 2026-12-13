// Small text helpers shared by several screens.

/** Lower case without accents, to compare a search text with labels and keys. */
export const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/**
 * First name not taken: base itself, otherwise base with the first free number from 2.
 * taken: Set of names, or a function telling whether a name is taken.
 * format(base, n) writes the numbered name (default: “base (2)”).
 */
export function firstFreeName(base, taken, format = (b, n) => `${b} (${n})`) {
  const has = typeof taken === 'function' ? taken : (name) => taken.has(name)
  if (!has(base)) return base
  let n = 2
  while (has(format(base, n))) n++
  return format(base, n)
}
