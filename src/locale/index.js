// Registry of the interface dictionaries: each folder src/locale/<lang>/ whose index.js exports a dictionary
// (English source string -> translation) adds a language, without any change to lib/i18n.js. The folder name is
// the two-letter language code. English is the source language and needs no dictionary.
const modules = import.meta.glob('./*/index.js', { eager: true })

/** Dictionaries by two-letter language code. */
export const DICTIONARIES = Object.fromEntries(
  Object.entries(modules).map(([file, mod]) => [file.split('/')[1], /** @type {any} */ (mod).default]),
)
