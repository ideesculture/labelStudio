// lib/printing.js in plugin mode: following of a server print job (cancellation, limits, network
// failures), the API answered by a stubbed fetch. The limits are measured on a test clock that every
// reading of the job moves forward by 10 ms.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

// The test DOM does not run <script> elements: the shared engine is evaluated here (see engine.test.js)
new Function(fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')).call(window)

let printing
let calls
let states // answers of GET Job, in order; an Error is thrown by fetch (network failure)
let cancelAnswer // answer of POST JobCancel; an Error is thrown by fetch
let clock

const reply = (body) => ({ status: 200, headers: new Headers({ 'Content-Type': 'application/json' }), json: async () => body })

function fakeApi(url) {
  const action = String(url).split('?')[0].split('/').pop()
  calls.push(action)
  if (action === 'Jobs') return reply({ ok: true, data: { id: 'j1', status: 'queued' } })
  if (action === 'Job') {
    clock += 10
    const next = states.length ? states.shift() : { status: 'running' }
    if (next instanceof Error) throw next
    return reply({ ok: true, data: { id: 'j1', ...next } })
  }
  if (action === 'JobCancel') {
    if (cancelAnswer instanceof Error) throw cancelAnswer
    return reply({ ok: true, data: { id: 'j1', ...cancelAnswer } })
  }
  return reply({ ok: true, data: {} })
}

beforeEach(async () => {
  window.LABELSTUDIO_BOOT = { apiBase: '/api', csrfToken: 'x', context: {} }
  vi.resetModules()
  printing = await import('../src/lib/printing.js')
  calls = []
  states = []
  cancelAnswer = { status: 'cancelled' }
  clock = 0
  vi.stubGlobal('fetch', vi.fn(async (url) => fakeApi(url)))
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
  vi.unstubAllGlobals()
})

const count = (action) => calls.filter((a) => a === action).length
const repeat = (n, state) => Array.from({ length: n }, () => ({ ...state }))
const OPTS = { intervalMs: 1, now: () => clock }
const follow = (options = {}, signal = null, onProgress = () => {}) => printing.serverJob({}, onProgress, signal, { ...OPTS, ...options })

describe('lib/printing serverJob', () => {
  it('follows the job until it is done', async () => {
    states = [{ status: 'running', progress: 40 }, { status: 'done', pages: 2 }]
    const seen = []
    const job = await follow({}, null, (j) => seen.push(j.status))
    expect(job.status).toBe('done')
    expect(seen).toEqual(['queued', 'running', 'done'])
  })

  it('tolerates a network failure while following the job', async () => {
    states = [new TypeError('Failed to fetch'), { status: 'running' }, new TypeError('Failed to fetch'), { status: 'done' }]
    const job = await follow()
    expect(job.status).toBe('done')
    expect(count('Job')).toBe(4)
  })

  it('counts the network failures in a row only, from zero after a successful reading', async () => {
    const fail = () => new TypeError('Failed to fetch')
    states = [fail(), { status: 'running' }, fail(), { status: 'running' }, fail(), { status: 'done' }]
    const job = await follow({ maxNetworkErrors: 1 })
    expect(job.status).toBe('done')
  })

  it('gives up after too many network failures in a row', async () => {
    states = Array.from({ length: 10 }, () => new TypeError('Failed to fetch'))
    await expect(follow({ maxNetworkErrors: 2 })).rejects.toMatchObject({ code: 'NETWORK' })
    expect(count('Job')).toBe(3)
  })

  it('does not retry an error answered by the server', async () => {
    vi.stubGlobal('fetch', vi.fn(async (url) => {
      const action = String(url).split('?')[0].split('/').pop()
      calls.push(action)
      if (action === 'Job') return reply({ ok: false, error: { code: 'NOT_FOUND', message: 'No job.' } })
      return fakeApi(url)
    }))
    await expect(follow()).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(count('Job')).toBe(1)
  })

  it('does not count the wait in the queue against the running limit', async () => {
    states = [...repeat(20, { status: 'queued' }), ...repeat(3, { status: 'running' }), { status: 'done' }]
    const job = await follow({ maxRunMs: 50 })
    expect(job.status).toBe('done')
    expect(count('JobCancel')).toBe(0)
  })

  it('counts the running time from zero again when the server puts the job back in the queue', async () => {
    states = [...repeat(4, { status: 'running' }), { status: 'queued' }, ...repeat(4, { status: 'running' }), { status: 'done' }]
    const job = await follow({ maxRunMs: 50 })
    expect(job.status).toBe('done')
  })

  it('cancels a job running for too long', async () => {
    await expect(follow({ maxRunMs: 50 })).rejects.toMatchObject({ code: 'TIMEOUT' })
    expect(count('JobCancel')).toBe(1)
  })

  it('stops following a job queued for too long, without cancelling it', async () => {
    states = repeat(100, { status: 'queued' })
    await expect(follow({ maxQueuedMs: 200 })).rejects.toMatchObject({ code: 'QUEUE_TIMEOUT' })
    expect(count('JobCancel')).toBe(0)
  })

  it('never cancels a queued job for its duration', async () => {
    states = [...repeat(50, { status: 'queued' }), { status: 'done' }]
    const job = await follow({ maxRunMs: 20 })
    expect(job.status).toBe('done')
    expect(count('JobCancel')).toBe(0)
  })

  it('cancels the job on the server when the signal aborts, without waiting for the next reading', async () => {
    const controller = new AbortController()
    const started = Date.now()
    const p = follow({ intervalMs: 60000 }, controller.signal, (j) => { if (j.status === 'queued') setTimeout(() => controller.abort(), 5) })
    await expect(p).rejects.toMatchObject({ code: 'CANCELLED' })
    expect(Date.now() - started).toBeLessThan(2000)
    expect(count('JobCancel')).toBe(1)
    expect(count('Job')).toBe(0)
  })

  it('says so when the server does not confirm the cancellation', async () => {
    for (const answer of [new TypeError('Failed to fetch'), { status: 'running' }]) {
      cancelAnswer = answer
      const controller = new AbortController()
      const p = follow({}, controller.signal, () => controller.abort())
      await expect(p).rejects.toMatchObject({ code: 'CANCEL_UNCONFIRMED' })
    }
  })

  it('delivers a job already done when its cancellation reaches the server', async () => {
    cancelAnswer = { status: 'done', pages: 2, labelsTotal: 30 }
    const controller = new AbortController()
    const job = await follow({}, controller.signal, () => controller.abort())
    expect(job).toMatchObject({ status: 'done', pages: 2 })
    expect(count('JobCancel')).toBe(1)
  })

  it('reports the failure of a job that failed before its cancellation reached the server', async () => {
    cancelAnswer = { status: 'error', error: { code: 'ENGINE_FAILED', message: 'Engine crashed.' } }
    const controller = new AbortController()
    await expect(follow({}, controller.signal, () => controller.abort())).rejects.toMatchObject({ code: 'ENGINE_FAILED' })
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
