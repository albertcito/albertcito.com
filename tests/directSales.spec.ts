import { describe, expect, it } from 'vitest'
import { directSalesEnabled, directSalesHref, payhipUrlEn, payhipUrlEs } from '../app/utils/directSales'

describe('direct sales', () => {
  it('stays hidden until the flag is on and the Payhip URLs are set', () => {
    expect(directSalesEnabled).toBe(false)
    expect(payhipUrlEn).toBe('')
    expect(payhipUrlEs).toBe('')
    expect(directSalesHref('en')).toBe('')
    expect(directSalesHref('es')).toBe('')
  })
})
