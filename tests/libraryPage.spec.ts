import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  libraryBibliography,
  libraryDifference,
  libraryDiscussionNote,
  libraryDownloads,
  libraryFormAction,
  libraryFormEntries,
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
    expect(libraryBibliography.map(row => row.label)).toEqual([
      'Publisher',
      'Publication date',
      'English paperback',
      'Spanish paperback',
      'English paperback LCCN',
      'Spanish paperback LCCN',
      'Categories',
      'Also available'
    ])
    expect(libraryBibliography.find(row => row.label === 'English paperback')?.value).toContain('238 pages')
    expect(libraryBibliography.find(row => row.label === 'English paperback LCCN')?.value).toBe('2026974664')
    expect(libraryBibliography.find(row => row.label === 'Spanish paperback LCCN')?.value).toBe('2026974676')
    expect(libraryBibliography.find(row => row.label === 'Also available')?.value).toBe('Ebook in English and Spanish')
    expect(libraryDownloads.map(item => ({ label: item.label, href: item.href }))).toEqual([
      { label: 'Library flyer (PDF)', href: '/downloads/grown-library-info-sheet.pdf' },
      { label: 'Free Chapters 1–3', href: '/grown/' }
    ])
    expect(libraryDownloads[0]).toMatchObject({ newTab: true })
    expect(`${libraryDiscussionNote.before}${libraryDiscussionNote.link}${libraryDiscussionNote.after}`).toBe(
      'Running a discussion group? The discussion page has a one-page kit for the leader and notes on using the questions.'
    )
    expect(libraryDiscussionNote.href).toBe('/grown/discussion/')
    expect(`${libraryDifference.before}${libraryDifference.title}${libraryDifference.after}`).toBe(
      'Most AI fiction asks whether the machine will rebel or become human. Grown asks something else: whether care can be forced, and what kind of person Macrina will choose to be if she is one. Its deepest questions led it to the fourth century — to Macrina the Younger and Basil the Great.'
    )
    expect(libraryDifference.link).toBe('More for book clubs →')
    expect(libraryDifference.href).toBe('/grown/discussion/')
  })

  it('places the difference paragraph between About the book and Bibliographic information', () => {
    const page = readFileSync(resolve(process.cwd(), 'app/pages/grown/library.vue'), 'utf8')
    const about = page.indexOf('About the book')
    const difference = page.indexOf('libraryDifference.before')
    const bibliographic = page.indexOf('Bibliographic information')

    expect(about).toBeGreaterThan(-1)
    expect(difference).toBeGreaterThan(about)
    expect(bibliographic).toBeGreaterThan(difference)
    expect(page).toContain('<em>{{ libraryDifference.title }}</em>')
    expect(page).not.toMatch(/What makes (Grown|it) different/)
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
