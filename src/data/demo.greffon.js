// Plugin build: replaces data/demo.js (vite.config.js). Same exports, without the demonstration data: in the
// plugin, the fields, records, rights and states come from the API.
import { reactive } from 'vue'

export const DEMO_GROUPS = []
export const demoField = (key) => null
export const DEMO_DEFAULT_KEYS = {}
export const DEMO_CODE_SOURCE = null
export const describeDemoRecord = (r) => null

export const DEMO_GROUP = null
export const DEMO_WORDING = null

export const DEMO_STATUS = { schema: {}, engine: {}, rights: {}, pluginVersion: '' }

export const DEMO_CONFIG_TABLES = []
export const demoConfigFields = () => []

export const demoSession = reactive({ admin: false })
export function initDemo() {}
