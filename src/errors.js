// Error safety net. Errors caught by an action and errors nobody caught (Vue errors, rejected promises)
// are shown to the user in the toast and reported to the plugin log (POST Log, event client.error).
// Only technical information is sent: error name, message, first stack frames, place. Never record
// values or template content.
import { toast } from './toast.js'
import { ApiError, logClientError } from './lib/api.js'
import { t } from './lib/i18n.js'

const MAX_LOGS = 10 // per page load; the server also limits the rate (60 calls per minute)
const logged = new Set()

/**
 * Message for the user: the error's own message when it was written for users (plain Error raised by
 * the application, ApiError from the server), otherwise the given fallback (TypeError and the like).
 */
export function userMessage(err, fallback) {
  const own = err && (err instanceof ApiError || err.constructor === Error) && typeof err.message === 'string' ? err.message : ''
  return own || fallback
}

// Addresses are reduced to the name of the file, without host, path or query (a URL may carry a record id or a
// selection key): "https://host/ca/index.php/…/assets/index-AbC.js?x=1:3:14" becomes "index-AbC.js:3:14"
export function withoutUrls(text) {
  return String(text).replace(/\b(?:blob:)?(?:https?|file):\/\/[^\s()'"]*/gi, (url) => {
    const path = url.replace(/[?#][^:]*(?=(?::\d+)*$)|[?#].*$/, '')
    return path.slice(path.lastIndexOf('/') + 1) || '(url)'
  })
}

// First two frames of the stack. Chromium starts the stack with a "Name: message" header, Firefox and
// Safari with the first frame: only frame lines are kept ("at …" or "function@url")
export function stackFrames(err) {
  const lines = String(err.stack || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
  if (lines.length && (lines[0] === err.name || lines[0].startsWith(err.name + ':'))) lines.shift()
  return withoutUrls(lines
    .filter((s) => /^at\s|@/.test(s))
    .slice(0, 2)
    .join(' | '))
}

export function describe(err) {
  if (!(err instanceof Error)) return 'Non-error value: ' + typeof err
  const frames = stackFrames(err)
  // A JSON syntax error quotes the text it was parsing: its message is not sent
  const message = err instanceof SyntaxError ? '(message withheld)' : withoutUrls(err.message).slice(0, 200)
  return `${err.name}: ${message}${frames ? ' @ ' + frames : ''}`
}

// Print job errors raised by the browser's following of the job, unknown to the server: they are logged
// (the trace holds the error name, message and place only, never values of records)
const CLIENT_JOB_ERRORS = new Set(['TIMEOUT', 'QUEUE_TIMEOUT'])

/**
 * Sends a technical trace of an unexpected error to the plugin log. Not sent: errors answered by the
 * server (ApiError) and failed print jobs (error carrying the job), which the server has already recorded,
 * except the end of the following of a job by the browser (CLIENT_JOB_ERRORS).
 */
export function logError(err, where) {
  if (err instanceof ApiError || (err?.job && !CLIENT_JOB_ERRORS.has(err.code))) return
  const message = describe(err)
  const key = where + '|' + message
  if (logged.has(key) || logged.size >= MAX_LOGS) return
  logged.add(key)
  logClientError(message, { where: String(where || '').slice(0, 200) })
}

/** Reports an error caught by an action: console, toast with a message for the user, plugin log. */
export function reportError(err, fallback = t('Something went wrong.'), where = '') {
  console.error(err)
  toast(userMessage(err, fallback), 'error')
  logError(err, where)
}

/** Installs the global handlers: Vue errors (app.config.errorHandler) and unhandled promise rejections. */
export function installErrorHandlers(app) {
  const fallback = t('An unexpected error occurred. If it happens again, reload the page.')
  app.config.errorHandler = (err, instance, info) => {
    const name = instance?.$options?.__name || instance?.$options?.name || 'app'
    reportError(err, fallback, `vue:${name}:${info}`)
  }
  window.addEventListener('unhandledrejection', (ev) => {
    ev.preventDefault() // already written to the console by reportError
    reportError(ev.reason, fallback, 'unhandledrejection')
  })
}
