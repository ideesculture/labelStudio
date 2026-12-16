// Shared by the tests
import fs from 'node:fs'
import path from 'node:path'

const BOOT_ID = 'labelstudio-boot'

export function clearBoot() {
  document.getElementById(BOOT_ID)?.remove()
}

/** Start-up data in the page, as LsHostController writes it: plugin mode. */
export function setBoot(data) {
  clearBoot()
  const el = document.createElement('script')
  el.id = BOOT_ID
  el.type = 'application/json'
  el.textContent = JSON.stringify(data)
  document.head.appendChild(el)
}

/** The test DOM does not run <script> elements. */
export function loadPrintEngine() {
  new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)
}

/** JSON answer of a stubbed fetch. */
export const json = (body, status = 200, headers = {}) => ({ status, headers: new Headers({ 'Content-Type': 'application/json', ...headers }), json: async () => body })

/** Name of the API action in a request address. */
export const actionOf = (url) => new URL(String(url), 'http://localhost').pathname.split('/').pop()

/** Returns the function that removes the window listeners added from now on. */
export function trackListeners() {
  const add = window.addEventListener
  const added = []
  window.addEventListener = function (...args) {
    added.push(args)
    add.apply(window, args)
  }
  return () => {
    window.addEventListener = add
    for (const args of added) window.removeEventListener(...args)
  }
}
