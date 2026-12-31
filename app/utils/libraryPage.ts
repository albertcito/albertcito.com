import { book, bookPublisherLine } from '../data/book'
import { isValidEmail } from './sampleSignup'

export const libraryEmail = 'albert@albertcito.com'
export const libraryFormAction = 'https://docs.google.com/forms/d/e/1FAIpQLScL2Vt1USYRuXbbGmo8fuBP9q3WhEqCeD9LOKOyCpCMWWUJ9w/formResponse'

export const libraryFormEntries = {
  name: 'entry.1957972857',
  library: 'entry.202498195',
  town: 'entry.1056058722',
  email: 'entry.2030377232',
  purpose: 'entry.1356019344',
  message: 'entry.268712051'
} as const

export const libraryPurposes = [
  'Collection',
  'Book club',
  'Spanish collection',
  'Other'
] as const

export type LibraryPurpose = typeof libraryPurposes[number]

export type LibraryRequest = {
  name: string
  library: string
  town: string
  email: string
  purpose: string
  message: string
}

export const libraryBibliography = [
  { label: 'Publisher', value: bookPublisherLine },
  { label: 'Publication date', value: book.publicationDate },
  { label: 'English paperback', value: `ISBN ${book.english.isbn} · ${book.english.pages} pages · ${book.english.trim} · ${book.english.price}` },
  { label: 'Spanish paperback', value: `ISBN ${book.spanish.isbn} · ${book.spanish.pages} pages · ${book.spanish.trim} · ${book.spanish.price}` },
  { label: 'English paperback LCCN', value: book.english.lccn },
  { label: 'Spanish paperback LCCN', value: book.spanish.lccn },
  { label: 'Categories', value: book.category },
  { label: 'Also available', value: 'Ebook in English and Spanish' }
] as const

export const libraryDownloads = [
  { label: 'Library flyer (PDF)', href: '/downloads/grown-library-info-sheet.pdf', newTab: true },
  { label: 'Free Chapters 1–3', href: '/grown/' }
] as const

export const libraryDiscussionNote = {
  before: 'Running a discussion group? The ',
  link: 'discussion page',
  href: '/grown/discussion/',
  after: ' has a one-page kit for the leader and notes on using the questions.'
} as const

export const libraryDifference = {
  before: 'Most AI fiction asks whether the machine will rebel or become human. ',
  title: 'Grown',
  after: ' asks something else: whether care can be forced, and what kind of person Macrina will choose to be if she is one. Its deepest questions led it to the fourth century — to Macrina the Younger and Basil the Great.',
  link: 'More for book clubs →',
  href: '/grown/discussion/'
} as const

export const libraryRequestFieldsInOrder = [
  'name',
  'library',
  'town',
  'email',
  'purpose'
] as const

export type LibraryRequestField = typeof libraryRequestFieldsInOrder[number]

export type LibraryRequestErrors = Partial<Record<LibraryRequestField, string>>

export function libraryRequestErrors(request: LibraryRequest): LibraryRequestErrors {
  const errors: LibraryRequestErrors = {}

  if (request.name.trim() === '') {
    errors.name = 'Enter your name.'
  }
  if (request.library.trim() === '') {
    errors.library = 'Enter the library.'
  }
  if (request.town.trim() === '') {
    errors.town = 'Enter the town and state.'
  }
  if (request.email.trim() === '') {
    errors.email = 'Enter your email.'
  } else if (!isValidEmail(request.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!(libraryPurposes as readonly string[]).includes(request.purpose)) {
    errors.purpose = 'Choose what the copy is for.'
  }

  return errors
}

export function libraryRequestFirstInvalidField(errors: LibraryRequestErrors): LibraryRequestField | null {
  return libraryRequestFieldsInOrder.find(field => errors[field]) ?? null
}

export function libraryRequestIsComplete(request: LibraryRequest): boolean {
  return libraryRequestFirstInvalidField(libraryRequestErrors(request)) === null
}

export function libraryRequestFields(request: LibraryRequest): URLSearchParams {
  return new URLSearchParams({
    [libraryFormEntries.name]: request.name.trim(),
    [libraryFormEntries.library]: request.library.trim(),
    [libraryFormEntries.town]: request.town.trim(),
    [libraryFormEntries.email]: request.email.trim(),
    [libraryFormEntries.purpose]: request.purpose,
    [libraryFormEntries.message]: request.message.trim(),
    fvv: '1',
    pageHistory: '0'
  })
}

/** Posts the request to the Google Form. The browser cannot read Google's reply. */
export async function postLibraryRequest(options: {
  request: LibraryRequest
  fetchImpl?: typeof fetch
}): Promise<boolean> {
  if (!libraryRequestIsComplete(options.request)) {
    return false
  }

  const fetchImpl = options.fetchImpl ?? fetch
  try {
    await fetchImpl(libraryFormAction, {
      method: 'POST',
      mode: 'no-cors',
      body: libraryRequestFields(options.request)
    })
  } catch {
    return false
  }

  return true
}
