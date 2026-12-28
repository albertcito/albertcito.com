import { describe, expect, it } from 'vitest'
import { directSalesEnabled, directSalesHref, payhipUrlEn, payhipUrlEs } from '../app/utils/directSales'

describe('direct sales', () => {
  it('shows the preview button with placeholder Payhip URLs', () => {
    expect(directSalesEnabled).toBe(true)
    expect(payhipUrlEn).toBe('#')
    expect(payhipUrlEs).toBe('#')
    expect(directSalesHref('en')).toBe('#')
    expect(directSalesHref('es')).toBe('#')
  })
})
