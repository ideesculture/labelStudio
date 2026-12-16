/** Lower case without accents, for searches. */
export const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** base, otherwise numbered from 2. taken: Set of names, or function telling whether a name is taken. */
export function firstFreeName(base, taken, format = (b, n) => `${b} (${n})`) {
  const has = typeof taken === 'function' ? taken : (name) => taken.has(name)
  if (!has(base)) return base
  let n = 2
  while (has(format(base, n))) n++
  return format(base, n)
}
