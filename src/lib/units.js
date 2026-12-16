// All model values are in millimetres
import { intlLocale } from './i18n.js'

export const PX_PER_MM = 3.7795 // CSS px per mm at 100 % zoom (96 dpi)

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
export const round = (v, d = 2) => {
  const f = 10 ** d
  return Math.round(v * f) / f
}

// By number of decimals. No thousands separator: typed values are read back by parseNumber
const formats = new Map()
function numberFormat(d) {
  if (!formats.has(d)) formats.set(d, new Intl.NumberFormat(intlLocale, { maximumFractionDigits: d, useGrouping: false }))
  return formats.get(d)
}

/** Decimal comma or point of the interface language, no useless zeros. */
export const fmt = (v, d = 2) => (v == null || Number.isNaN(v) ? '' : numberFormat(d).format(round(v, d) + 0)) // + 0: no "-0"

/**
 * Comma or point accepted, spaces ignored, hyphen or minus sign. With both, the last one is the decimal separator:
 * "1,234.5" and "1.234,5" give 1234.5. null when the text does not start with a number.
 */
export function parseNumber(s) {
  let text = String(s)
  if (text.includes(',') && text.includes('.')) {
    const thousands = text.lastIndexOf(',') > text.lastIndexOf('.') ? '.' : ','
    text = text.split(thousands).join('')
  }
  const v = parseFloat(text.replace(/\s/g, '').replace('\u2212', '-').replace(',', '.'))
  return Number.isNaN(v) ? null : v
}

/** k: px per mm. */
export const pxBox = (b, k) => ({ left: b.x * k + 'px', top: b.y * k + 'px', width: b.w * k + 'px', height: b.h * k + 'px' })
