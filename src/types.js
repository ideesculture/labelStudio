// Shared data shapes of the interface, as JSDoc types for the type check (jsconfig.json, checkJs).
// Import them in a comment: /** @param {import('./types.js').Template} tpl */

/**
 * Element of a label (text, barcode, qr, line, rect, image). Positions and sizes in millimetres.
 * @typedef {object} Element
 * @property {string} id
 * @property {'text'|'barcode'|'qr'|'line'|'rect'|'image'} type
 * @property {string|null} source field key, or a special source: free, today, input
 * @property {string} text fixed text of the free source
 * @property {string} prefix
 * @property {string} suffix
 * @property {string} name name shown in the layers (empty: derived from the source)
 * @property {number} x
 * @property {number} y
 * @property {number} w
 * @property {number} h
 * @property {number} rotation 0, 90, 180 or 270
 * @property {boolean} locked
 * @property {boolean} hidden
 * @property {Record<string, any>} style
 * @property {{ showText: boolean, symbology: string, ecc: string }} code
 * @property {Record<string, any>} shape
 * @property {string} [imageId] image elements: id in Template.images
 * @property {string} [fileName]
 * @property {string} [fit]
 */

/**
 * Label template as the interface holds it (schema version 2, plus id and scope of the library).
 * @typedef {object} Template
 * @property {2} schemaVersion
 * @property {string|null} id library id (null: not saved)
 * @property {'global'|'group'|'user'|'file'|null} scope scope of the library (API names), or 'file'
 * @property {object|null} group
 * @property {string} name
 * @property {string} description
 * @property {string} table
 * @property {string[]} types
 * @property {Record<string, object>} fields field definitions copied from the catalogue (D4)
 * @property {Record<string, any>} label format of the label (width, height, radius, safety…)
 * @property {Element[]} elements
 * @property {{ id: string, name?: string, src: string, width?: number, height?: number }[]} images
 * @property {Record<string, any>} sheet sheet layout (paper, margins, gap, copies, start…)
 * @property {object|null} origin
 */

/**
 * Entry of the template library.
 * @typedef {object} Entry
 * @property {string} id
 * @property {number} [serverId] plugin: id of the TemplateRecord
 * @property {number} [revision]
 * @property {boolean} [editable]
 * @property {string} name
 * @property {'global'|'group'|'user'} scope
 * @property {object|null} [group]
 * @property {string[]} [types]
 * @property {string} [table]
 * @property {number} updatedAt
 * @property {Template} template
 */

/**
 * Selection of records of the host page (lib/selection.js).
 * @typedef {object} Selection
 * @property {boolean} ready
 * @property {Error|null} error error of the selection itself (start-up)
 * @property {string|null} sel
 * @property {string} kind record, ids, set, find or none
 * @property {string} kindLabel
 * @property {string} back
 * @property {string} title
 * @property {string|null} table
 * @property {number[]} ids
 * @property {Record<string, string>} types
 * @property {number} count
 * @property {number} denied
 * @property {string|null} returnUrl
 * @property {Record<string, any>[]} records values for the current template: {_id, _type, _title, ...values}
 * @property {string|null} recordsKey
 * @property {boolean} loading
 * @property {number} progress
 * @property {Record<string, any>} fieldErrors
 * @property {number} missing
 * @property {Error|null} recordsError error of the last record reading
 */

export {}
