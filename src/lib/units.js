// Unit helpers. All model values are in millimetres.
export const PX_PER_MM = 3.7795 // CSS px per mm at 100 % zoom (96 dpi)
export const PT_PER_MM = 2.834645669

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
export const round = (v, d = 2) => {
  const f = 10 ** d
  return Math.round(v * f) / f
}
// Decimal formatting with a comma separator (French convention; NumField parses the same format)
export const fmt = (v, d = 2) => (v == null || Number.isNaN(v) ? '' : String(round(v, d)).replace('.', ','))
export const fmtMm = (v, d = 1) => `${fmt(v, d)} mm`
/** CSS position and size (px) of a box in mm, at a scale in px per mm. */
export const pxBox = (b, k) => ({ left: b.x * k + 'px', top: b.y * k + 'px', width: b.w * k + 'px', height: b.h * k + 'px' })
