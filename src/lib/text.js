/** Lower case without accents, for searches. */
export const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** base, otherwise numbered from 2. taken: Set of names. */
export function firstFreeName(base, taken, format = (b, n) => `${b} (${n})`) {
  if (!taken.has(base)) return base
  let n = 2
  while (taken.has(format(base, n))) n++
  return format(base, n)
}
