import { describe, expect, it } from 'vitest'
import { continueDestinationFor, continueDestinations, continueRedirectScript, continueTarget, getTheBookTargetId, launchListId } from '../app/utils/continueDestination'
import { retailerIsLive, retailers } from '../app/utils/retailers'

describe('continue redirect', () => {
  it('sends Get the Book to the sample signup until store links are live', () => {
    expect(getTheBookTargetId).toBe('sample')
    expect(launchListId).toBe('get-the-book')
  })

  it('points at the launch-list section until the store exists', () => {
    expect(continueDestinations.en).toBe('/grown/#get-the-book')
    expect(continueDestinations.es).toBe('/es/grown/#get-the-book')
    expect(continueDestinationFor('en')).toBe(continueDestinations.en)
    expect(continueDestinationFor('es')).toBe(continueDestinations.es)
    expect(continueDestinationFor('fr')).toBe(continueDestinations.en)
  })

  it('keeps the sample PDF query on the destination', () => {
    expect(continueTarget(continueDestinations.en, '?utm_source=sample-pdf'))
      .toBe('https://albertcito.com/grown/?utm_source=sample-pdf#get-the-book')
    expect(continueTarget(continueDestinations.es, '?utm_source=sample-pdf'))
      .toBe('https://albertcito.com/es/grown/?utm_source=sample-pdf#get-the-book')
  })

  it('keeps the query when the destination later becomes a store URL', () => {
    expect(continueTarget('https://store.example/grown', '?utm_source=sample-pdf'))
      .toBe('https://store.example/grown?utm_source=sample-pdf')
  })

  it('keeps ebook and paperback planned, and leaves audiobook off the page', () => {
    expect(retailers.map(item => [item.name, item.format, item.icon, item.url, item.status])).toEqual([
      ['Amazon Kindle', 'ebook', 'simple-icons:amazon', '', 'planned'],
      ['Apple Books', 'ebook', 'simple-icons:apple', '', 'planned'],
      ['Google Play', 'ebook', 'simple-icons:googleplay', '', 'planned'],
      ['Amazon', 'paperback', 'simple-icons:amazon', '', 'planned'],
      ['Spotify', 'audiobook', 'simple-icons:spotify', '', 'hidden'],
      ['Google Play', 'audiobook', 'simple-icons:googleplay', '', 'hidden'],
      ['Apple Books', 'audiobook', 'simple-icons:apple', '', 'hidden'],
      ['Kobo', 'audiobook', 'simple-icons:rakutenkobo', '', 'hidden'],
      ['Libro.fm', 'audiobook', '', '', 'hidden'],
      ['Chirp', 'audiobook', '', '', 'hidden'],
      ['Barnes & Noble', 'audiobook', '', '', 'hidden'],
      ['Everand', 'audiobook', '', '', 'hidden']
    ])
    expect(retailers.every(item => !retailerIsLive(item))).toBe(true)
    expect(retailerIsLive({ ...retailers[0], status: 'live', url: 'https://example.com/book' })).toBe(true)
    expect(retailerIsLive({ ...retailers[0], status: 'live', url: '' })).toBe(false)
  })

  it('builds a redirect script from that same destination', () => {
    const script = continueRedirectScript(continueDestinations.en)

    expect(script).toContain(JSON.stringify(continueDestinations.en))
    expect(script).toContain('location.search')
    expect(script).toContain('location.replace')
    expect(script).toContain('data-continue')
  })
})
