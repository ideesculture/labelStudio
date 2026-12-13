import { describe, it, expect, vi, beforeEach } from 'vitest'

// The plugin log is replaced by a spy (in the demo, logClientError does nothing)
vi.mock('../src/lib/api.js', async (importOriginal) => ({ ...(await importOriginal()), logClientError: vi.fn() }))

let errors
let api

beforeEach(async () => {
  vi.resetModules() // the list of errors already logged is per module instance
  errors = await import('../src/errors.js')
  api = await import('../src/lib/api.js')
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('errors.js', () => {
  it('logs the same error only once', () => {
    const err = new TypeError('x is undefined')
    errors.reportError(err, 'fallback', 'here')
    errors.reportError(err, 'fallback', 'here')
    expect(api.logClientError).toHaveBeenCalledTimes(1)
    expect(api.logClientError.mock.calls[0][0]).toMatch(/^TypeError: x is undefined/)
    expect(api.logClientError.mock.calls[0][1]).toEqual({ where: 'here' })
  })

  it('logs at most ten different errors per page', () => {
    for (let i = 0; i < 15; i++) errors.logError(new Error('error ' + i), 'loop')
    expect(api.logClientError).toHaveBeenCalledTimes(10)
  })

  it('does not send back errors answered by the server, nor failed print jobs', () => {
    errors.logError(new api.ApiError('INTERNAL', 'Server error.', 500), 'api')
    errors.logError(Object.assign(new Error('The PDF could not be produced.'), { code: 'ENGINE_FAILED', job: { id: 1 } }), 'job')
    expect(api.logClientError).not.toHaveBeenCalled()
  })

  it('logs the end of the following of a job by the browser, which the server does not know', () => {
    errors.logError(Object.assign(new Error('The PDF took too long to produce: the job was stopped.'), { code: 'TIMEOUT', job: { id: 'j1', ids: [1, 2] } }), 'print')
    errors.logError(Object.assign(new Error('Still queued.'), { code: 'QUEUE_TIMEOUT', job: { id: 'j2' } }), 'print')
    expect(api.logClientError).toHaveBeenCalledTimes(2)
    expect(api.logClientError.mock.calls[0][0]).toMatch(/^Error: The PDF took too long to produce/)
    expect(JSON.stringify(api.logClientError.mock.calls)).not.toContain('ids')
  })

  it('withholds the message of a syntax error, which quotes the parsed text', () => {
    let err
    try {
      JSON.parse('{"secret value')
    } catch (e) {
      err = e
    }
    errors.logError(err, 'json')
    const sent = api.logClientError.mock.calls[0][0]
    expect(sent).toMatch(/^SyntaxError: \(message withheld\)/)
    expect(sent).not.toContain('secret')
  })

  it('shows its own message for application errors, the fallback for technical ones', () => {
    expect(errors.userMessage(new Error('File too large.'), 'fallback')).toBe('File too large.')
    expect(errors.userMessage(new api.ApiError('X', 'Denied.'), 'fallback')).toBe('Denied.')
    expect(errors.userMessage(new TypeError('a is undefined'), 'fallback')).toBe('fallback')
    expect(errors.userMessage(undefined, 'fallback')).toBe('fallback')
  })

  it('keeps the first frames of Chromium, Firefox and Safari stacks', () => {
    const chromium = Object.assign(new Error('m'), {
      stack: 'Error: m\n    at save (app.js:1:2)\n    at run (app.js:3:4)\n    at x (app.js:5:6)',
    })
    const firefox = Object.assign(new Error('m'), { stack: 'save@https://h/app.js:1:2\nrun@https://h/app.js:3:4\n' })
    expect(errors.stackFrames(chromium)).toBe('at save (app.js:1:2) | at run (app.js:3:4)')
    // addresses reduced to the file name (no host, path or query)
    expect(errors.stackFrames(firefox)).toBe('save@app.js:1:2 | run@app.js:3:4')
  })

  it('sends no address: the file name only, in the frames and in the message', () => {
    const err = Object.assign(new TypeError('Failed to load https://h/ca/index.php/labelStudio/LsHost/Index?sel=0123abcd&id=42'), {
      stack: 'TypeError: m\n    at f (https://h/ca/index.php/labelStudio/LsAssets/Get/assets/index-AbC.js?v=3:1:2)\n    at g (blob:https://h/0f3e:4:5)',
    })
    errors.logError(err, 'net')
    const sent = api.logClientError.mock.calls[0][0]
    expect(sent).toBe('TypeError: Failed to load Index @ at f (index-AbC.js:1:2) | at g (0f3e:4:5)')
    expect(sent).not.toMatch(/https?:|sel=|id=42|index\.php/)
  })
})
