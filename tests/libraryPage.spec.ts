import { describe, expect, it } from 'vitest'
import {
  libraryAbout,
  libraryBibliography,
  libraryDownloads,
  libraryReasons,
  libraryRequestIsComplete,
  libraryRequestMailto,
  libraryRequestSubject
} from '../app/utils/libraryPage'

const complete = {
  name: 'Ada',
  library: 'Hamilton Public Library',
  town: 'Hamilton, MA',
  email: 'ada@example.com',
  purpose: 'Book club',
  message: ''
}

describe('library page', () => {
  it('keeps the requested copy', () => {
    expect(libraryAbout).toHaveLength(3)
    expect(libraryAbout[1]).toContain('A retired nurse named Maria')
    expect(libraryReasons).toHaveLength(4)
    expect(libraryBibliography.map(row => row.label)).toContain('Library of Congress Control Number')
    expect(libraryDownloads.map(item => item.href)).toEqual([
      '/downloads/grown-discussion-questions.pdf',
      '/downloads/grown-library-info-sheet.pdf',
      '/grown/'
    ])
  })

  it('requires the request fields and a real purpose', () => {
    expect(libraryRequestIsComplete(complete)).toBe(true)
    expect(libraryRequestIsComplete({ ...complete, email: 'not-an-email' })).toBe(false)
    expect(libraryRequestIsComplete({ ...complete, purpose: 'Something else' })).toBe(false)
    expect(libraryRequestIsComplete({ ...complete, name: '  ' })).toBe(false)
  })

  it('builds a mailto with the library subject and no analytics payload', () => {
    const href = libraryRequestMailto({ ...complete, message: 'Please send two copies.' })
    expect(href.startsWith('mailto:albert@albertcito.com?')).toBe(true)
    const query = new URLSearchParams(href.slice(href.indexOf('?') + 1))
    expect(query.get('subject')).toBe(libraryRequestSubject)
    expect(query.get('body')).toContain('Library: Hamilton Public Library')
    expect(query.get('body')).toContain('Please send two copies.')
    expect(href).not.toContain('utm_')
  })
})
