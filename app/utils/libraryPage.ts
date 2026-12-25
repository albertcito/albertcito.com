import { isValidEmail } from './sampleSignup'

export const libraryEmail = 'albert@albertcito.com'
export const libraryRequestSubject = 'Library copy request — Grown'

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
  { label: 'Categories', value: 'Christian Science Fiction · [CATEGORY 2] · [CATEGORY 3]' },
  { label: 'Also available', value: 'ebook in English and Spanish.' }
] as const

export const libraryDownloads = [
  { label: 'Discussion questions (PDF)', href: '/downloads/grown-discussion-questions.pdf' },
  { label: 'Library flyer (PDF)', href: '/downloads/grown-library-info-sheet.pdf' },
  { label: 'Free Chapters 1–3', href: '/grown/' }
] as const

export function libraryRequestIsComplete(request: LibraryRequest): boolean {
  return request.name.trim() !== ''
    && request.library.trim() !== ''
    && request.town.trim() !== ''
    && isValidEmail(request.email)
    && (libraryPurposes as readonly string[]).includes(request.purpose)
}

/** Opens the visitor's mail app. The static site has no server to send the request itself. */
export function libraryRequestMailto(request: LibraryRequest): string {
  const lines = [
    `Name: ${request.name.trim()}`,
    `Library: ${request.library.trim()}`,
    `Town and state: ${request.town.trim()}`,
    `Email: ${request.email.trim()}`,
    `What is it for?: ${request.purpose}`
  ]
  const message = request.message.trim()
  if (message !== '') {
    lines.push('', message)
  }

  const query = new URLSearchParams({
    subject: libraryRequestSubject,
    body: lines.join('\n')
  })
  return `mailto:${libraryEmail}?${query.toString()}`
}
