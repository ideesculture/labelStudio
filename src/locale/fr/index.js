// French dictionary: English source string -> French text. Split by area of the interface; the parts are
// merged here. The same source string must have the same translation in every part.
import editor from './editor.js'
import screens from './screens.js'
import core from './core.js'

export default { ...core, ...screens, ...editor }
