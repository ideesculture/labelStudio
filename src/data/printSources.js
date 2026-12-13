// Copies of the shared rendering engine bundled with the application, for the stand-alone demo and the development
// server, which have no plugin to serve them. The plugin build replaces this module by printSources.greffon.js
// (vite.config.js): there, the engine is only loaded by URL from the plugin (LsAssets/Get/print), and no script
// or style is ever injected as text (strict Content Security Policy).
import css from '../../providencePlugin/labelStudio/print/print.css?raw'
import qrcode from '../../providencePlugin/labelStudio/print/vendor/qrcode.js?raw'
import render from '../../providencePlugin/labelStudio/print/render.js?raw'

/** Text of print.css, vendor/qrcode.js and render.js; null in the plugin build. */
export const PRINT_SOURCES = { css, qrcode, render }
