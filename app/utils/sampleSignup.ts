export type SampleLocale = 'en' | 'es'

export type BrevoFormUrls = {
  en: string
  es: string
}

export type SampleFile = {
  href: string
  filename: string
  available: boolean
}

/** Injected at build / test time from the sample file content hash. */
declare const __SAMPLE_DOWNLOADS_VERSION__: string

function sampleFileHref(path: string): string {
  return `${path}?v=${__SAMPLE_DOWNLOADS_VERSION__}`
}

const englishPdf: SampleFile = {
  href: sampleFileHref('/downloads/grown-chapters-1-3-en.pdf'),
  filename: 'Grown-Chapters-1-3.pdf',
  available: true
}

const spanishPdf: SampleFile = {
  href: sampleFileHref('/downloads/grown-chapters-1-3-es.pdf'),
  filename: 'Grown-Capitulos-1-3.pdf',
  available: true
}

const englishEpub: SampleFile = {
  href: sampleFileHref('/downloads/grown-chapters-1-3-en.epub'),
  filename: 'Grown-Chapters-1-3.epub',
  available: true
}

const spanishEpub: SampleFile = {
  href: sampleFileHref('/downloads/grown-chapters-1-3-es.epub'),
  filename: 'Grown-Capitulos-1-3.epub',
  available: true
}

export const samplePdfs: Record<SampleLocale, SampleFile> = {
  en: englishPdf,
  es: spanishPdf
}

export const sampleEpubs: Record<SampleLocale, SampleFile> = {
  en: englishEpub,
  es: spanishEpub
}

const sampleDownloadLinks: Record<SampleLocale, string | null> = {
  en: '/grown/download?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_en',
  es: '/es/grown/download?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_es'
}

/**
 * Brevo form action for the chapter form.
 * Values come from NUXT_PUBLIC_BREVO_FORM_URL_EN and NUXT_PUBLIC_BREVO_FORM_URL_ES.
 */
export function brevoFormAction(locale: string, urls: BrevoFormUrls): string | null {
  let raw = ''
  if (locale === 'en') {
    raw = urls.en
  } else if (locale === 'es') {
    raw = urls.es
  }

  const url = raw.trim()
  return url.length > 0 ? url : null
}

export function sampleDownloadLink(locale: string): string | null {
  if (locale !== 'en' && locale !== 'es') {
    return null
  }

  return sampleDownloadLinks[locale]
}

export function withBrevoAjax(action: string): string {
  const url = new URL(action)
  url.searchParams.set('isAjax', '1')
  return url.toString()
}

/** A domain needs a dot. The browser's email field allows one without it. */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function brevoSignupFields(email: string, locale: SampleLocale, honeypot = ''): URLSearchParams {
  return new URLSearchParams({
    EMAIL: email,
    OPT_IN: '1',
    locale,
    email_address_check: honeypot
  })
}

export async function postBrevoSignup(options: {
  action: string
  email: string
  locale: SampleLocale
  honeypot?: string
  fetchImpl?: typeof fetch
}): Promise<boolean> {
  const email = options.email.trim()
  const honeypot = options.honeypot ?? ''
  if (!isValidEmail(email) || honeypot !== '') {
    return false
  }

  const fetchImpl = options.fetchImpl ?? fetch
  let response: Response
  try {
    response = await fetchImpl(withBrevoAjax(options.action), {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: brevoSignupFields(email, options.locale).toString()
    })
  } catch {
    return false
  }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    return false
  }

  return response.ok && isRecord(body) && body.success === true
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object'
}
