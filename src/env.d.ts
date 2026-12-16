// Types for checkJs (jsconfig.json): Vite imports, components, globals of the host page and of the engine
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface Window {
  /** Written by the plugin host page; absent in the demo. */
  LABELSTUDIO_BOOT?: Record<string, any>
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
