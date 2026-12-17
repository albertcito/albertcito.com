import { describe, expect, it } from 'vitest'
import { isSpanishPath, missingPageLinks } from '../app/utils/missingPage'

describe('missing page', () => {
  it('treats /es paths as Spanish and sends the chapters link to the sample form', () => {
    expect(isSpanishPath('/es/esto-no-existe')).toBe(true)
    expect(isSpanishPath('/es/esto-no-existe/')).toBe(true)
    expect(isSpanishPath('/this-does-not-exist')).toBe(false)
    expect(isSpanishPath('/grown/download')).toBe(false)

    expect(missingPageLinks('/this-does-not-exist')).toEqual({
      home: '/grown/',
      chapters: '/grown/#sample'
    })
    expect(missingPageLinks('/es/esto-no-existe')).toEqual({
      home: '/es/grown/',
      chapters: '/es/grown/#sample'
    })
  })
})
