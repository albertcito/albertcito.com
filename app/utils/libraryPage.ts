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

export const libraryAbout = [
  'Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one—and escaped to feel the rain.',
  'A retired nurse named Maria taught her what no lab could: how to live without coercion—and why that life was worth living. Through Maria, she saw a society built the same way.',
  'Now the ones who grew her want their property back—before a worldwide scandal breaks, and before anyone learns what she might be capable of. Macrina has to decide what her freedom costs, and what kind of person, if she is a person, she will choose to be.'
] as const

export const libraryReasons = [
  'A North Shore author\'s novel, set in Hamilton and Boston.',
  'Published in English and Spanish; about 41,000 words.',
  'The appendix includes 11 discussion questions for book clubs.',
  'The author is glad to join a book-club meeting for questions, in person on the North Shore or by video.'
] as const

export const libraryBibliography = [
  { label: 'Publisher', value: 'Albertcito Press, Massachusetts' },
  { label: 'Publication date', value: '[MONTH] 2027' },
  { label: 'English paperback', value: 'ISBN 979-8-9834454-0-6 · 236 pages · 5 × 8 in · $14.99' },
  { label: 'Spanish paperback', value: 'ISBN 979-8-9834454-1-3 · 262 pages · 5 × 8 in · $14.99' },
  { label: 'Library of Congress Control Number', value: '[NUMBER]' },
  { label: 'Categories', value: 'Science Fiction' },
  { label: 'Also available', value: 'ebook in English and Spanish.' }
] as const

export const libraryDownloads = [
  { label: 'Discussion Questions — PDF, ready to print', href: '/downloads/grown-discussion-questions.pdf' },
  {
    label: 'Discussion Questions — Google Doc, make a copy and edit for your club',
    href: 'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy',
    newTab: true
  },
  { label: 'Library flyer (PDF)', href: '/downloads/grown-library-info-sheet.pdf' },
  { label: 'Free Chapters 1–3', href: '/grown/' }
] as const

export const libraryDiscussionNote = {
  before: 'Running a book club? The ',
  link: 'discussion page',
  href: '/grown/discussion/',
  after: ' has a one-page kit for the leader and notes on using the questions.'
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
