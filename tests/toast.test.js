// Messages (toast.js): closed after their display time, longer with a link; the timer of a message never
// closes a newer one.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { activeToast, toast } from '../src/toast.js'

beforeEach(() => {
  vi.useFakeTimers()
  activeToast.value = null
})
afterEach(() => vi.useRealTimers())

describe('toast', () => {
  it('closes a message after its display time', () => {
    toast('Saved')
    expect(activeToast.value).toMatchObject({ msg: 'Saved', kind: 'info' })
    vi.advanceTimersByTime(3100)
    expect(activeToast.value).not.toBeNull()
    vi.advanceTimersByTime(200)
    expect(activeToast.value).toBeNull()
  })

  it('keeps a message with a link longer', () => {
    toast('Blocked', 'error', { href: '/x.pdf', label: 'Open' })
    vi.advanceTimersByTime(3300)
    expect(activeToast.value).toMatchObject({ msg: 'Blocked' })
    vi.advanceTimersByTime(12000 - 3300)
    expect(activeToast.value).toBeNull()
  })

  it('does not close a newer message with the timer of the previous one', () => {
    toast('First')
    vi.advanceTimersByTime(2000)
    toast('Second')
    vi.advanceTimersByTime(1500) // end of the first one's time
    expect(activeToast.value).toMatchObject({ msg: 'Second' })
    vi.advanceTimersByTime(1800)
    expect(activeToast.value).toBeNull()
  })
})
