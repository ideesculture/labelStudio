// Type declarations for the JavaScript type check (jsconfig.json, checkJs): Vite imports, single-file
// components and the globals shared with the plugin host page and the rendering engine.
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface Window {
  /** Start-up data written by the plugin host page (CONTRAT.md § g); absent in the demo. */
  LABELSTUDIO_BOOT?: Record<string, any>
  /** Shared rendering engine (providencePlugin/labelStudio/print/render.js, ES5 script). */
  LabelStudioPrint?: any
  /** QR code generator loaded before the engine (print/vendor/qrcode.js). */
  qrcode?: any
  /** Result written by the engine in the browser printing frame. */
  LS_RESULT?: { ok: boolean; pages?: number; labels?: number; code?: string; message?: string }
}

interface Navigator {
  /** User-Agent Client Hints (Chromium only). */
  userAgentData?: { getHighEntropyValues(hints: string[]): Promise<{ model?: string }> }
}
