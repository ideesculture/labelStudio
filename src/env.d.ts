// Types for checkJs (jsconfig.json): components, globals of the engine
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface Window {
  /** print/render.js (ES5 script). */
  LabelStudioPrint?: any
  qrcode?: any
  /** Written by the engine in the browser printing frame. */
  LS_RESULT?: { ok: boolean; pages?: number; labels?: number; code?: string; message?: string }
}

interface Navigator {
  /** Chromium only. */
  userAgentData?: { getHighEntropyValues(hints: string[]): Promise<{ model?: string }> }
}
