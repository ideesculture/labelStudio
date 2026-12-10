// Label size presets (width × height in mm)
import { t } from '../lib/i18n.js'

export const LABEL_PRESETS = [
  { id: '10x21', label: '10 × 21 mm', w: 10, h: 21 },
  { id: '21x38', label: '21 × 38 mm', w: 21, h: 38 },
  { id: '38x99', label: t('38 × 99.1 mm'), w: 38, h: 99.1 },
  { id: '63x38', label: t('63.5 × 38.1 mm'), w: 63.5, h: 38.1 },
  { id: '70x37', label: '70 × 37 mm', w: 70, h: 37 },
  { id: '99x38', label: t('99.1 × 38.1 mm'), w: 99.1, h: 38.1 },
  { id: '105x74', label: '105 × 74 mm', w: 105, h: 74 },
  { id: 'a6', label: 'A6 · 105 × 148 mm', w: 105, h: 148 },
  { id: 'a5', label: 'A5 · 148 × 210 mm', w: 148, h: 210 },
  { id: 'a4', label: 'A4 · 210 × 297 mm', w: 210, h: 297 },
  { id: 'a3', label: 'A3 · 297 × 420 mm', w: 297, h: 420 },
]

export const PAPERS = [
  { id: 'A5', label: 'A5', w: 148, h: 210 },
  { id: 'A4', label: 'A4', w: 210, h: 297 },
  { id: 'A3', label: 'A3', w: 297, h: 420 },
]

export const LABEL_MIN = 10
export const LABEL_MAX = 420
