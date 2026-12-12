import {describe, expect, it, vi} from 'vitest'
import {name} from '@/package.json'

describe('CONTACT_KEY_PREFIX', () => {
  it('is the package name, so keys in shared-redis show which site wrote them', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test')
    const {CONTACT_KEY_PREFIX} = await import('./contact-mailer')
    expect(CONTACT_KEY_PREFIX).toBe(`${name}:`)
  })
})
