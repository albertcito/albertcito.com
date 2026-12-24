import { describe, expect, it } from 'vitest'
import {
  hashForSection,
  historyStateForHash,
  languageSwitchHref,
  pinnedSectionStillVisible,
  replaceSectionHash,
  searchFromQuery,
  sectionIdFromHash,
  sectionInView
} from '../app/utils/sectionHash'
import type { SectionBox } from '../app/utils/sectionHash'

const sections: SectionBox[] = [
  { id: 'overview', top: 0, bottom: 800 },
  { id: 'trailer', top: 800, bottom: 1200 },
  { id: 'story', top: 1200, bottom: 1700 },
  { id: 'voices', top: 1700, bottom: 2000 },
  { id: 'sample', top: 2000, bottom: 2600 },
  { id: 'get-the-book', top: 2600, bottom: 3200 },
  { id: 'about', top: 3200, bottom: 3800 }
]

describe('section hash', () => {
  it('drops the hash at the top and while the hero fills the page', () => {
    expect(sectionInView(sections, 800, 0, 4000)).toBeNull()
    const scrolled = sections.map(section => ({ ...section, top: section.top - 120, bottom: section.bottom - 120 }))
    expect(sectionInView(scrolled, 800, 120, 4000)).toBeNull()
  })

  it('uses the section that fills the viewport', () => {
    const voices = sections.map(section => ({ ...section, top: section.top - 1700, bottom: section.bottom - 1700 }))
    expect(sectionInView(voices, 800, 1700, 4000)).toBe('voices')
    const story = sections.map(section => ({ ...section, top: section.top - 1200, bottom: section.bottom - 1200 }))
    expect(sectionInView(story, 800, 1200, 4000)).toBe('story')
  })

  it('keeps a short section parked under the header', () => {
    const parked = [
      { id: 'voices', top: -400, bottom: 80 },
      { id: 'sample', top: 96, bottom: 420 },
      { id: 'get-the-book', top: 420, bottom: 1100 }
    ]
    expect(sectionInView(parked, 900, 1600, 4000, 69)).toBe('sample')
  })

  it('keeps the last section when the page cannot scroll it to the header', () => {
    const parked = [
      { id: 'get-the-book', top: 80, bottom: 480 },
      { id: 'about', top: 480, bottom: 760 }
    ]
    expect(sectionInView(parked, 800, 3000, 3800)).toBe('about')
  })

  it('reads only real section hashes', () => {
    expect(sectionIdFromHash('#about')).toBe('about')
    expect(sectionIdFromHash('#story')).toBe('story')
    expect(hashForSection('story')).toBe('#story')
    expect(sectionIdFromHash('#overview')).toBeNull()
    expect(sectionIdFromHash('')).toBeNull()
    expect(sectionIdFromHash('#nope')).toBeNull()
    expect(hashForSection('about')).toBe('#about')
    expect(hashForSection('overview')).toBe('')
    expect(hashForSection(null)).toBe('')
  })

  it('keeps a pinned section only while it remains on screen', () => {
    expect(pinnedSectionStillVisible({ top: 420, bottom: 760, height: 340 }, 800, 72)).toBe(true)
    expect(pinnedSectionStillVisible({ top: 790, bottom: 1100, height: 340 }, 800, 72)).toBe(false)
  })

  it('preserves the query string and removes the hash at the top', () => {
    const search = '?utm_source=sample-pdf&utm_medium=email'
    expect(replaceSectionHash({ pathname: '/grown/', search, hash: '#about' }, null)).toBe(`/grown/${search}`)
    expect(replaceSectionHash({ pathname: '/grown/', search, hash: '#about' }, 'about')).toBeNull()
    expect(replaceSectionHash({ pathname: '/es/grown/', search, hash: '' }, 'voices')).toBe(`/es/grown/${search}#voices`)
  })

  it('keeps UTM on the language switch and the hash only when a section is in view', () => {
    const search = searchFromQuery({ utm_source: 'sample-pdf', utm_medium: 'email' })
    expect(search).toBe('?utm_source=sample-pdf&utm_medium=email')
    expect(languageSwitchHref('/es/grown/?utm_source=old#about', search, null)).toBe('/es/grown/?utm_source=sample-pdf&utm_medium=email')
    expect(languageSwitchHref('/grown/#voices', search, 'about')).toBe('/grown/?utm_source=sample-pdf&utm_medium=email#about')
    expect(languageSwitchHref('', search, 'about')).toBe('')
  })

  it('updates the router history current path without dropping the rest of the state', () => {
    expect(historyStateForHash({ current: '/grown/#about', position: 2 }, '/grown/')).toEqual({
      current: '/grown/',
      position: 2
    })
    expect(historyStateForHash(null, '/grown/')).toBeNull()
  })
})
