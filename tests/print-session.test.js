// usePrintSession (print screen and tablet screen), in the demo: the printing itself is replaced by a stub.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createApp, ref, computed, nextTick } from 'vue'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

vi.mock('../src/lib/printing.js', () => ({ printLabels: vi.fn(), engineFor: () => 'browser' }))

const { printLabels } = await import('../src/lib/printing.js')
const { usePrintSession } = await import('../src/composables/usePrintSession.js')
const { createDefaultTemplate } = await import('../src/lib/template.js')
const { selection } = await import('../src/lib/selection.js')
const { activeToast } = await import('../src/toast.js')

let app
let template
// Mounts a component using the session; returns the session
function mount(options = {}) {
  let session
  template = ref(createDefaultTemplate())
  app = createApp({
    setup() {
      session = usePrintSession({
        template, entry: computed(() => null), fromFile: computed(() => false), device: 'tablet',
        resetCopies: true, failMessage: 'Failed', where: 'test', ...options,
      })
      return () => null
    },
  })
  document.body.innerHTML = '<div id="app"></div>'
  app.mount('#app')
  return session
}

// A server job that runs until it is cancelled
function jobUntilCancelled() {
  printLabels.mockImplementation((o) => new Promise((resolve, reject) => {
    o.onProgress({ id: 'j1', status: 'running', progress: 10 })
    o.signal.addEventListener('abort', () => reject(Object.assign(new Error('Printing cancelled.'), { code: 'CANCELLED' })))
  }))
}

beforeEach(() => {
  printLabels.mockReset()
  selection.loading = false
  selection.recordsError = null
  activeToast.value = null
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  app.unmount()
  vi.restoreAllMocks()
})

describe('usePrintSession', () => {
  it('counts the labels of the records and prints them', async () => {
    printLabels.mockResolvedValue({ engine: 'browser', pages: 1, labels: 3 })
    const s = mount()
    expect(s.total.value).toBeGreaterThan(0)
    await s.run(false)
    expect(printLabels).toHaveBeenCalledTimes(1)
    const o = printLabels.mock.calls[0][0]
    expect(o).toMatchObject({ device: 'tablet', download: false, templateId: null })
    expect(o.signal).toBeInstanceOf(AbortSignal)
    expect(s.busy.value).toBe('')
  })

  it('does not print while the records are being read', async () => {
    const s = mount()
    selection.loading = true
    await s.run(false)
    expect(printLabels).not.toHaveBeenCalled()
  })

  it('cancels the job in progress: signal aborted, no error shown', async () => {
    jobUntilCancelled()
    const s = mount()
    const running = s.run(true)
    await nextTick()
    expect(s.busy.value).toBe('pdf')
    expect(s.canCancel.value).toBe(true)
    s.cancel()
    await running
    expect(printLabels.mock.calls[0][0].signal.aborted).toBe(true)
    expect(s.busy.value).toBe('')
    expect(s.canCancel.value).toBe(false)
    expect(activeToast.value).toMatchObject({ msg: 'Printing cancelled.', kind: 'info' })
    expect(console.error).not.toHaveBeenCalled()
  })

  it('reports a failed print', async () => {
    printLabels.mockRejectedValue(new Error('Engine crashed.'))
    const s = mount()
    await s.run(false)
    expect(activeToast.value).toMatchObject({ msg: 'Engine crashed.', kind: 'error' })
  })

  it('resets the settings when another template is chosen, copies included or not', async () => {
    let s = mount()
    s.copies.value = 3
    s.started.value = true
    template.value = createDefaultTemplate()
    await nextTick()
    expect(s.copies.value).toBe(1)
    expect(s.started.value).toBe(false)
    app.unmount()
    s = mount({ resetCopies: false })
    s.copies.value = 3
    template.value = createDefaultTemplate()
    await nextTick()
    expect(s.copies.value).toBe(3)
  })

  it('starts a single job on a double click', async () => {
    jobUntilCancelled()
    const s = mount()
    const first = s.run(false)
    await s.run(false)
    expect(printLabels).toHaveBeenCalledTimes(1)
    s.cancel()
    await first
  })

  it('sends the context “file” for a template read from a file', async () => {
    printLabels.mockResolvedValue({ engine: 'browser', pages: 1, labels: 1 })
    let s = mount()
    await s.run(false)
    expect(printLabels.mock.calls[0][0].context).not.toBe('file')
    app.unmount()
    s = mount({ fromFile: computed(() => true) })
    await s.run(false)
    expect(printLabels.mock.calls[1][0].context).toBe('file')
  })

  it('shows that the cancellation is in progress, once', async () => {
    jobUntilCancelled()
    const s = mount()
    const running = s.run(false)
    await nextTick()
    s.cancel()
    expect(s.cancelling.value).toBe(true)
    s.cancel()
    await running
    expect(s.cancelling.value).toBe(false)
  })

  it('does not announce a cancelled print when the server did not confirm the cancellation', async () => {
    printLabels.mockImplementation((o) => new Promise((resolve, reject) => {
      o.onProgress({ id: 'j1', status: 'running' })
      o.signal.addEventListener('abort', () => reject(Object.assign(new Error('Not confirmed.'), { code: 'CANCEL_UNCONFIRMED', job: { id: 'j1' } })))
    }))
    const s = mount()
    const running = s.run(false)
    await nextTick()
    s.cancel()
    await running
    expect(activeToast.value).toMatchObject({ msg: 'Not confirmed.', kind: 'error' })
  })
})
