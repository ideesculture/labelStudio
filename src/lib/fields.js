// Palette fields common to the demo and the plugin (group “Other”: special sources and shapes), and the helpers
// giving a field its label, a sample value and a record its title. The fictitious catalogue of the demo is only
// reached through the demonstration adapter (data/demo.js).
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

/** Palette field of a key: special source or shape, otherwise field of the demo catalogue; null if unknown. */
export const paletteField = (key) => OTHER_FIELDS[key] || demoField(key)

export function fieldLabel(key) {
  return paletteField(key)?.label || key
}

// Format of the printed date of the day: setting dateFormat of the plugin (start-up data), the one used by the
// server for the PDF, so that the preview and the browser printing show the same date; default of the setting
// otherwise (demo). Independent of the language and of the region of the interface.
const DEFAULT_DATE_FORMAT = 'dd/MM/yyyy'

/** Date in a dateFormat pattern: yyyy, yy, MM and dd are replaced, as by the server (formatToday). */
export function formatDate(date, format) {
  const pad = (n) => String(n).padStart(2, '0')
  const parts = { yyyy: String(date.getFullYear()), yy: pad(date.getFullYear() % 100), MM: pad(date.getMonth() + 1), dd: pad(date.getDate()) }
  return String(format).replace(/yyyy|yy|MM|dd/g, (token) => parts[token])
}

/** Today's date as printed on the labels. */
export function todayText() {
  return formatDate(new Date(), boot?.settings?.dateFormat || DEFAULT_DATE_FORMAT)
}

// Sample value of a field for a given record (used by the palette and the renderer)
export function sampleValue(key, record) {
  if (key === 'today') return todayText()
  if (key === 'free') return t('Entered text')
  return record?.[key] ?? ''
}

// Title of a preview record: title of the real record (plugin), otherwise that of a demo record
export const recordTitle = (r) => {
  if (r && (r._title || r._id != null)) return r._title || t('no. {id}', { id: r._id })
  return describeDemoRecord(r)?.title || t('no record')
}
