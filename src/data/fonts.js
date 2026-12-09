// Catalogue des polices proposées dans l'éditeur. Les fichiers sont ceux du greffon (fonts/ttf, déclarés par
// LabelStudioPrint.injectFontFaces) : `css` désigne la famille ls-… du moteur de rendu. Une graisse absente
// d'une famille est remplacée par la plus proche (CONTRAT.md § i.3).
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
  { value: 300, label: '300 · Léger' },
  { value: 400, label: '400 · Normal' },
  { value: 500, label: '500 · Moyen' },
  { value: 600, label: '600 · Demi-gras' },
  { value: 700, label: '700 · Gras' },
  { value: 800, label: '800 · Extra-gras' },
]
