import { describe, expect, it } from 'vitest'
import {
  fromBookDelayMs,
  fromBookDestinationFor,
  fromBookMaxWaitMs,
  fromBookRedirectScript
} from '../app/utils/fromBook'

describe('from-book redirect', () => {
  it('sends English readers to /grown/ and Spanish readers to /es/grown/', () => {
    expect(fromBookDestinationFor('en')).toBe('/grown/')
    expect(fromBookDestinationFor('es')).toBe('/es/grown/')
    expect(fromBookDestinationFor('fr')).toBe('/grown/')
  })

  it('replaces the history entry and waits for the page to load first', () => {
    const script = fromBookRedirectScript('/es/grown/')

    expect(script).toContain('location.replace("/es/grown/")')
    expect(script).not.toContain('location.assign')
    expect(script).not.toContain('location.href=')
    expect(script).toContain('addEventListener(\'load\'')
    expect(script).toContain(`setTimeout(go,${fromBookDelayMs})`)
    expect(script).toContain(`setTimeout(go,${fromBookMaxWaitMs})`)
    expect(fromBookDelayMs).toBeLessThan(fromBookMaxWaitMs)
  })

  it('redirects only once and carries no query string or personal data', () => {
    const script = fromBookRedirectScript('/grown/')

    expect(script).toContain('if(done)return;done=true')
    expect(script).not.toContain('location.search')
  })
})
