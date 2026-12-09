// Font catalogue. `css` is the CSS font-family stack; web fonts are loaded in index.html.
export const FONTS = [
  { id: 'arial', label: 'Arial / Arimo', css: "Arial, Arimo, 'Liberation Sans', sans-serif" },
  { id: 'liberation', label: 'Liberation Sans', css: "'Liberation Sans', Arimo, Arial, sans-serif" },
  { id: 'helvetica', label: 'Helvetica', css: "Helvetica, 'Helvetica Neue', Arimo, Arial, sans-serif" },
  { id: 'roboto', label: 'Roboto', css: "Roboto, Arial, sans-serif" },
  { id: 'roboto-condensed', label: 'Roboto Condensed', css: "'Roboto Condensed', 'Arial Narrow', sans-serif" },
  { id: 'open-sans', label: 'Open Sans', css: "'Open Sans', Arial, sans-serif" },
  { id: 'source-sans', label: 'Source Sans 3', css: "'Source Sans 3', Arial, sans-serif" },
  { id: 'plex-sans', label: 'IBM Plex Sans', css: "'IBM Plex Sans', Arial, sans-serif" },
  { id: 'plex-mono', label: 'IBM Plex Mono', css: "'IBM Plex Mono', 'Courier New', monospace" },
  { id: 'dejavu', label: 'DejaVu Sans', css: "'DejaVu Sans', Verdana, sans-serif" },
  { id: 'times', label: 'Times New Roman', css: "'Times New Roman', Tinos, Times, serif" },
  { id: 'courier', label: 'Courier New', css: "'Courier New', Cousine, Courier, monospace" },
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
