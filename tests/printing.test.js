// Server print job: cancellation, limits, network failures
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { actionOf, clearBoot, json, loadPrintEngine, setBoot } from './helpers.js'

loadPrintEngine()

let printing
let calls
let states // answers of GET Job, in order, then running; an Error is thrown by fetch (network failure)
let cancelAnswer // answer of POST JobCancel; an Error is thrown by fetch
let minutesPerReading // each reading of the job moves the clock by that much

function fakeApi(url) {
  const action = actionOf(url)
  calls.push(action)
  if (action === 'Jobs') return json({ ok: true, data: { id: 'j1', status: 'queued' } })
  if (action === 'Job') {
    vi.setSystemTime(Date.now() + minutesPerReading * 60 * 1000)
    const next = states.shift() || { status: 'running' }
    if (next instanceof Error) throw next
    return json(next.code ? { ok: false, error: next } : { ok: true, data: { id: 'j1', ...next } })
  }
  // JobCancel
  if (cancelAnswer instanceof Error) throw cancelAnswer
  return json({ ok: true, data: { id: 'j1', ...cancelAnswer } })
}

beforeEach(async () => {
  setBoot({ apiBase: '/api', csrfToken: 'x', context: {} })
  vi.resetModules()
  printing = await import('../src/lib/printing.js')
  calls = []
  states = []
  cancelAnswer = { status: 'cancelled' }
  minutesPerReading = 0
  vi.useFakeTimers()
  vi.stubGlobal('fetch', vi.fn(async (url) => fakeApi(url)))
})

afterEach(() => {
  clearBoot()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const count = (action) => calls.filter((a) => a === action).length
const repeat = (n, state) => Array.from({ length: n }, () => state)
const failure = () => new TypeError('Failed to fetch')
/** Follows a job to its end, the timers being run meanwhile. */
async function follow(signal = null, onProgress = () => {}) {
  let over = false
  const job = printing.serverJob({}, onProgress, signal).finally(() => { over = true })
  job.catch(() => {})
  while (!over) await vi.advanceTimersByTimeAsync(1000)
  return job
}

describe('lib/printing serverJob', () => {
  it('follows the job until it is done', async () => {
    states = [{ status: 'running', progress: 40 }, { status: 'done', pages: 2 }]
    const seen = []
    const job = await follow(null, (j) => seen.push(j.status))
    expect(job.status).toBe('done')
    expect(seen).toEqual(['queued', 'running', 'done'])
  })

  it('tolerates five network failures in a row, counted from zero after a successful reading', async () => {
    states = [...repeat(5, failure()), { status: 'running' }, ...repeat(5, failure()), { status: 'done' }]
    const job = await follow()
    expect(job.status).toBe('done')
    expect(count('Job')).toBe(12)
  })

  it('gives up after too many network failures in a row', async () => {
    states = repeat(10, failure())
    await expect(follow()).rejects.toMatchObject({ code: 'NETWORK' })
    expect(count('Job')).toBe(6)
  })

  it('does not retry an error answered by the server', async () => {
    states = [{ code: 'NOT_FOUND', message: 'No job.' }]
    await expect(follow()).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(count('Job')).toBe(1)
  })

  it('does not count the wait in the queue against the running limit', async () => {
    minutesPerReading = 10
    states = [...repeat(20, { status: 'queued' }), ...repeat(3, { status: 'running' }), { status: 'done' }]
    const job = await follow()
    expect(job.status).toBe('done')
    expect(count('JobCancel')).toBe(0)
  })

  it('counts the running time from zero again when the server puts the job back in the queue', async () => {
    minutesPerReading = 10
    states = [...repeat(4, { status: 'running' }), { status: 'queued' }, ...repeat(4, { status: 'running' }), { status: 'done' }]
    const job = await follow()
    expect(job.status).toBe('done')
  })

  it('cancels a job running for too long', async () => {
    minutesPerReading = 10
    await expect(follow()).rejects.toMatchObject({ code: 'TIMEOUT' })
    expect(count('JobCancel')).toBe(1)
  })

  it('stops following a job queued for too long, without cancelling it', async () => {
    minutesPerReading = 10
    states = repeat(100, { status: 'queued' })
    await expect(follow()).rejects.toMatchObject({ code: 'QUEUE_TIMEOUT' })
    expect(count('JobCancel')).toBe(0)
  })

  it('cancels the job on the server when the signal aborts, without waiting for the next reading', async () => {
    const controller = new AbortController()
    await expect(follow(controller.signal, () => setTimeout(() => controller.abort(), 5))).rejects.toMatchObject({ code: 'CANCELLED' })
    expect(count('JobCancel')).toBe(1)
    expect(count('Job')).toBe(0)
  })

  it('says so when the server does not confirm the cancellation', async () => {
    for (const answer of [failure(), { status: 'running' }]) {
      cancelAnswer = answer
      const controller = new AbortController()
      await expect(follow(controller.signal, () => controller.abort())).rejects.toMatchObject({ code: 'CANCEL_UNCONFIRMED' })
    }
  })

  it('delivers a job already done when its cancellation reaches the server', async () => {
    cancelAnswer = { status: 'done', pages: 2, labelsTotal: 30 }
    const controller = new AbortController()
    const job = await follow(controller.signal, () => controller.abort())
    expect(job).toMatchObject({ status: 'done', pages: 2 })
    expect(count('JobCancel')).toBe(1)
  })

  it('reports the failure of a job that failed before its cancellation reached the server', async () => {
    cancelAnswer = { status: 'error', error: { code: 'ENGINE_FAILED', message: 'Engine crashed.' } }
    const controller = new AbortController()
    await expect(follow(controller.signal, () => controller.abort())).rejects.toMatchObject({ code: 'ENGINE_FAILED' })
  })

  it('reports a job cancelled on the server as cancelled', async () => {
    states = [{ status: 'cancelled' }]
    await expect(follow()).rejects.toMatchObject({ code: 'CANCELLED' })
  })

  it('reports the error of a failed job', async () => {
    states = [{ status: 'error', error: { code: 'ENGINE_FAILED', message: 'Engine crashed.' } }]
    await expect(follow()).rejects.toMatchObject({ code: 'ENGINE_FAILED', message: 'Engine crashed.' })
  })
})

describe('lib/printing printLabels', () => {
  it('sends a template that is not in the library in its stored form, which the server validates', async () => {
    const { createDefaultTemplate, normalizeTemplate, toSchemaV2 } = await import('../src/lib/template.js')
    const template = normalizeTemplate({ ...createDefaultTemplate(), scope: 'file' })
    states = [{ status: 'done', downloadUrl: '/api/JobFile?id=j1', fileName: 'labels.pdf' }]
    const printed = printing.printLabels({ template, sheet: template.sheet, records: [{ _id: 1 }], table: 'ca_objects', context: 'file', download: true })
    await vi.advanceTimersByTimeAsync(2000)
    await printed
    const sent = JSON.parse(fetch.mock.calls.find(([url]) => actionOf(url) === 'Jobs')[1].body).template
    expect(sent).toEqual(JSON.parse(JSON.stringify(toSchemaV2(template))))
    expect(sent).not.toHaveProperty('id')
    expect(sent.scope).toBe('user')
  })

  it('passes its signal to the server job', async () => {
    const { createDefaultTemplate } = await import('../src/lib/template.js')
    const template = createDefaultTemplate()
    const controller = new AbortController()
    controller.abort()
    const o = { template, sheet: template.sheet, records: [{ _id: 1 }], table: 'ca_objects', context: 'set', download: true, signal: controller.signal }
    await expect(printing.printLabels(o)).rejects.toMatchObject({ code: 'CANCELLED' })
    expect(count('Jobs')).toBe(0)
  })
})
