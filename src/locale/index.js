// Each folder src/locale/<lang>/ (two-letter code) with an index.js adds a language. English needs no dictionary
const modules = import.meta.glob('./*/index.js', { eager: true })

export const DICTIONARIES = Object.fromEntries(
  Object.entries(modules).map(([file, mod]) => [file.split('/')[1], /** @type {any} */ (mod).default]),
)
