import { afterEach, describe, expect, it, vi } from 'vitest'
import { chatAvailable } from '@/lib/widget-status'

describe('chatAvailable', () => {
  afterEach(() => { vi.unstubAllGlobals() })

  it('hides only on a refusal, remembers it for five minutes, then asks again', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ status: 403 }).mockResolvedValueOnce({ status: 200 }).mockRejectedValueOnce(new Error('offline'))
    vi.stubGlobal('fetch', fetchMock)
    const t = 1_000_000
    expect(await chatAvailable('w', t)).toBe(false)
    expect(await chatAvailable('w', t + 60_000)).toBe(false)
    expect(await chatAvailable('w', t + 301_000)).toBe(true)
    // A failed check keeps the last real answer and is retried at once.
    expect(await chatAvailable('w', t + 602_000)).toBe(true)
    fetchMock.mockResolvedValueOnce({ status: 403 })
    expect(await chatAvailable('w', t + 602_001)).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(4)
  })
})
