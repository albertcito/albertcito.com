import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  libraryAbout,
  libraryBibliography,
  libraryDiscussionNote,
  libraryDownloads,
  libraryFormAction,
  libraryFormEntries,
  libraryReasons,
  libraryRequestErrors,
  libraryRequestFields,
  libraryRequestFirstInvalidField,
  libraryRequestIsComplete,
  postLibraryRequest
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
    expect(libraryDownloads.map(item => ({ label: item.label, href: item.href }))).toEqual([
      { label: 'Discussion Questions — PDF, ready to print', href: '/downloads/grown-discussion-questions.pdf' },
      {
        label: 'Discussion Questions — Google Doc, make a copy and edit for your club',
        href: 'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy'
      },
      { label: 'Library flyer (PDF)', href: '/downloads/grown-library-info-sheet.pdf' },
      { label: 'Free Chapters 1–3', href: '/grown/' }
    ])
    expect(libraryDownloads[1]).toMatchObject({ newTab: true })
    expect(`${libraryDiscussionNote.before}${libraryDiscussionNote.link}${libraryDiscussionNote.after}`).toBe(
      'Running a book club? The discussion page has a one-page kit for the leader and notes on using the questions.'
    )
    expect(libraryDiscussionNote.href).toBe('/grown/discussion/')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-discussion-questions.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
  })

  it('requires the request fields and a real purpose', () => {
    expect(libraryRequestIsComplete(complete)).toBe(true)
    expect(libraryRequestIsComplete({ ...complete, email: 'not-an-email' })).toBe(false)
    expect(libraryRequestIsComplete({ ...complete, purpose: 'Something else' })).toBe(false)
    expect(libraryRequestIsComplete({ ...complete, name: '  ' })).toBe(false)
  })

  it('names each invalid field and points to the first one', () => {
    expect(libraryRequestErrors(complete)).toEqual({})
    expect(libraryRequestErrors({
      ...complete,
      name: '  ',
      library: '',
      town: '',
      email: '',
      purpose: ''
    })).toEqual({
      name: 'Enter your name.',
      library: 'Enter the library.',
      town: 'Enter the town and state.',
      email: 'Enter your email.',
      purpose: 'Choose what the copy is for.'
    })
    expect(libraryRequestErrors({ ...complete, email: 'not-an-email' })).toEqual({
      email: 'Enter a valid email address.'
    })
    expect(libraryRequestFirstInvalidField(libraryRequestErrors({
      ...complete,
      name: '',
      email: 'not-an-email'
    }))).toBe('name')
    expect(libraryRequestFirstInvalidField(libraryRequestErrors({
      ...complete,
      email: 'not-an-email',
      purpose: ''
    }))).toBe('email')
  })

  it('posts the request fields to the Google Form and sends no analytics payload', async () => {
    const request = { ...complete, message: 'Please send two copies.' }
    const fields = libraryRequestFields(request)
    expect(libraryFormAction).toBe('https://docs.google.com/forms/d/e/1FAIpQLScL2Vt1USYRuXbbGmo8fuBP9q3WhEqCeD9LOKOyCpCMWWUJ9w/formResponse')
    expect(fields.get(libraryFormEntries.name)).toBe('Ada')
    expect(fields.get(libraryFormEntries.library)).toBe('Hamilton Public Library')
    expect(fields.get(libraryFormEntries.town)).toBe('Hamilton, MA')
    expect(fields.get(libraryFormEntries.email)).toBe('ada@example.com')
    expect(fields.get(libraryFormEntries.purpose)).toBe('Book club')
    expect(fields.get(libraryFormEntries.message)).toBe('Please send two copies.')
    expect(fields.toString()).not.toContain('utm_')

    const posts: { url: string, body: string }[] = []
    const ok = await postLibraryRequest({
      request,
      fetchImpl: async (url, init) => {
        posts.push({
          url: String(url),
          body: String(init?.body ?? '')
        })
        return new Response(null, { status: 200 })
      }
    })
    expect(ok).toBe(true)
    expect(posts).toEqual([{
      url: libraryFormAction,
      body: fields.toString()
    }])
  })

  it('does not post an incomplete request, and reports a network failure', async () => {
    let called = false
    const skipped = await postLibraryRequest({
      request: { ...complete, email: 'not-an-email' },
      fetchImpl: async () => {
        called = true
        return new Response(null, { status: 200 })
      }
    })
    expect(skipped).toBe(false)
    expect(called).toBe(false)

    const failed = await postLibraryRequest({
      request: complete,
      fetchImpl: async () => {
        throw new Error('offline')
      }
    })
    expect(failed).toBe(false)
  })
})
