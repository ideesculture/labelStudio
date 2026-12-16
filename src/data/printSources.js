// Engine copies for the demo and the development server. In the plugin build, printSources.greffon.js replaces them: the
// engine is loaded by URL only, as the Content Security Policy allows no injected text
import css from '../../providencePlugin/labelStudio/print/print.css?raw'
import qrcode from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import render from '../../providencePlugin/labelStudio/print/render.js?raw'

export const PRINT_SOURCES = { css, qrcode, render }
