// Catalogue of the fonts offered in the editor. The files are those of the plugin (fonts/ttf, declared by
// LabelStudioPrint.injectFontFaces): `css` names the ls-… family of the rendering engine. A weight missing
// from a family is replaced by the nearest one (CONTRAT.md § i.3).
import { t } from '../lib/i18n.js'

export const FONTS = [
  { id: 'arial', label: 'Arial / Arimo', css: "'ls-arimo', sans-serif" },
  { id: 'liberation', label: 'Liberation Sans', css: "'ls-arimo', sans-serif" },
  { id: 'helvetica', label: 'Helvetica', css: "'ls-arimo', sans-serif" },
  { id: 'roboto', label: 'Roboto', css: "'ls-roboto', sans-serif" },
  { id: 'roboto-condensed', label: 'Roboto Condensed', css: "'ls-roboto-condensed', sans-serif" },
  { id: 'open-sans', label: 'Open Sans', css: "'ls-open-sans', sans-serif" },
  { id: 'source-sans', label: 'Source Sans 3', css: "'ls-source-sans', sans-serif" },
  { id: 'plex-sans', label: 'IBM Plex Sans', css: "'ls-plex-sans', sans-serif" },
  { id: 'plex-mono', label: 'IBM Plex Mono', css: "'ls-plex-mono', monospace" },
  { id: 'dejavu', label: 'DejaVu Sans', css: "'ls-dejavu', sans-serif" },
  { id: 'times', label: 'Times New Roman', css: "'ls-tinos', serif" },
  { id: 'courier', label: 'Courier New', css: "'ls-cousine', monospace" },
]

export const fontCss = (id) => (FONTS.find((f) => f.id === id) || FONTS[0]).css

export const WEIGHTS = [
  { value: 300, label: t('300 · Light') },
  { value: 400, label: t('400 · Regular') },
  { value: 500, label: t('500 · Medium') },
  { value: 600, label: t('600 · Semi-bold') },
  { value: 700, label: t('700 · Bold') },
  { value: 800, label: t('800 · Extra-bold') },
]
