// Fields common to the demo and the plugin (group “Other”), and helpers for labels, sample values and record titles
import { t } from './i18n.js'
import { boot } from './api.js'
import { demoField, describeDemoRecord } from '../data/demo.js'

export const OTHER_GROUP = {
  id: 'au', label: t('Other'), icon: 'shapes',
  fields: [
    { key: 'today', label: t('Today’s date'), kind: 'date' },
    { key: 'free', label: t('Free text'), kind: 'free' },
    { key: 'barcode', label: t('Barcode'), kind: 'barcode' },
    { key: 'qr', label: t('QR code'), kind: 'qr' },
    { key: 'line', label: t('Line'), kind: 'line' },
    { key: 'rect', label: t('Rectangle'), kind: 'rect' },
  ],
}
const OTHER_FIELDS = Object.fromEntries(OTHER_GROUP.fields.map((f) => [f.key, f]))

export const paletteField = (key) => OTHER_FIELDS[key] || demoField(key)

export function fieldLabel(key) {
  return paletteField(key)?.label || key
}

// Same setting (dateFormat) as the PDF of the server, whatever the language of the interface
const DEFAULT_DATE_FORMAT = 'dd/MM/yyyy'

/** Replaces yyyy, yy, MM and dd, as the server does (formatToday). */
export function formatDate(date, format) {
  const pad = (n) => String(n).padStart(2, '0')
  const parts = { yyyy: String(date.getFullYear()), yy: pad(date.getFullYear() % 100), MM: pad(date.getMonth() + 1), dd: pad(date.getDate()) }
  return String(format).replace(/yyyy|yy|MM|dd/g, (token) => parts[token])
}

export function todayText() {
  return formatDate(new Date(), boot?.settings?.dateFormat || DEFAULT_DATE_FORMAT)
}

// Used by the palette and the renderer
export function sampleValue(key, record) {
  if (key === 'today') return todayText()
  if (key === 'free') return t('Entered text')
  return record?.[key] ?? ''
}

export const recordTitle = (r) => {
  if (r && (r._title || r._id != null)) return r._title || t('no. {id}', { id: r._id })
  return describeDemoRecord(r)?.title || t('no record')
}
