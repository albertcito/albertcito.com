import { describe, expect, it } from 'vitest'
import { headerIsSolid } from '../app/utils/headerChrome'

describe('header chrome', () => {
  it('stays clear while the hero is still behind the bar', () => {
    expect(headerIsSolid(800, 72)).toBe(false)
    expect(headerIsSolid(73, 72)).toBe(false)
  })

  it('turns solid once the hero has scrolled above the bar', () => {
    expect(headerIsSolid(72, 72)).toBe(true)
    expect(headerIsSolid(0, 72)).toBe(true)
  })

  it('stays solid on pages that have no hero', () => {
    expect(headerIsSolid(null, 72)).toBe(true)
  })
})
