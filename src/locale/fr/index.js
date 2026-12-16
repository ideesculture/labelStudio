// A source string present in several parts must have the same translation in each
import editor from './editor.js'
import screens from './screens.js'
import core from './core.js'

export default { ...core, ...screens, ...editor }
