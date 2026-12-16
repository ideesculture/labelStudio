// Error safety net: errors go to a toast and to the plugin log (POST Log, client.error). Only technical information
// is sent (name, message, first stack frames, place), never values or template content
import { toast } from './toast.js'
import { ApiError, logClientError } from './lib/api.js'
import { t } from './lib/i18n.js'

const MAX_LOGS = 10 // per page load; the server also limits the rate (60 calls per minute)
const logged = new Set()

/** The error's own message when written for users (plain Error, ApiError), otherwise the fallback. */
export function userMessage(err, fallback) {
  const own = err && (err instanceof ApiError || err.constructor === Error) && typeof err.message === 'string' ? err.message : ''
  return own || fallback
}

// A URL may carry a record id or a selection key: "https://host/ca/…/index-AbC.js?x=1:3:14" becomes "index-AbC.js:3:14"
export function withoutUrls(text) {
  return String(text).replace(/\b(?:blob:)?(?:https?|file):\/\/[^\s()'"]*/gi, (url) => {
    const path = url.replace(/[?#][^:]*(?=(?::\d+)*$)|[?#].*$/, '')
    return path.slice(path.lastIndexOf('/') + 1) || '(url)'
  })
}

// First two frames: "at …" (Chromium, after a "Name: message" header) or "function@url" (Firefox, Safari)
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
  // a JSON syntax error quotes the text it was parsing
  const message = err instanceof SyntaxError ? '(message withheld)' : withoutUrls(err.message).slice(0, 200)
  return `${err.name}: ${message}${frames ? ' @ ' + frames : ''}`
}

// Raised by the browser, unknown to the server
const CLIENT_JOB_ERRORS = new Set(['TIMEOUT', 'QUEUE_TIMEOUT'])

/** Not sent: what the server has already recorded (ApiError, failed print jobs), except CLIENT_JOB_ERRORS. */
export function logError(err, where) {
  if (err instanceof ApiError || (err?.job && !CLIENT_JOB_ERRORS.has(err.code))) return
  const message = describe(err)
  const key = where + '|' + message
  if (logged.has(key) || logged.size >= MAX_LOGS) return
  logged.add(key)
  logClientError(message, { where: String(where || '').slice(0, 200) })
}

export function reportError(err, fallback = t('Something went wrong.'), where = '') {
  console.error(err)
  toast(userMessage(err, fallback), 'error')
  logError(err, where)
}

/** Vue errors and unhandled promise rejections. */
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
