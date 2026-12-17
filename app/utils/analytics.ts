import type { SampleLocale } from './sampleSignup'
import { retailerIsLive, type Retailer } from './retailers'

export type AnalyticsConsent = 'granted' | 'denied'

export const ANALYTICS_CONSENT_KEY = 'grown-analytics-consent'
export const ANALYTICS_LANDING_KEY = 'grown-landing-href'
export const ANALYTICS_REFERRER_KEY = 'grown-landing-referrer'
export const ANALYTICS_ATTRIBUTED_KEY = 'grown-analytics-attributed'

const personalData = /[^\s@]+@[^\s@]+\.[^\s@]+/

const eventKeys: Record<string, readonly string[]> = {
  page_view: [
    'page_location',
    'page_path',
    'page_title',
    'page_referrer',
    'campaign_source',
    'campaign_medium',
    'campaign_name',
    'campaign_term',
    'campaign_content',
    'campaign_id'
  ],
  sample_signup_success: ['language', 'source_location'],
  sample_download_click: ['language', 'file_type', 'source_location'],
  get_book_click: ['language', 'store', 'format']
}

const campaignFields: Record<string, string> = {
  utm_source: 'campaign_source',
  utm_medium: 'campaign_medium',
  utm_campaign: 'campaign_name',
  utm_term: 'campaign_term',
  utm_content: 'campaign_content',
  utm_id: 'campaign_id'
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export function containsPersonalData(value: string): boolean {
  return personalData.test(value)
}

export function isDebugFlag(value: unknown): boolean {
  return value === true || value === 'true'
}

/** Production always loads GA after consent. Dev loads it only when the debug flag is on. */
export function analyticsShouldLoad(isDev: boolean, debug: boolean): boolean {
  return !isDev || debug
}

export function readAnalyticsConsent(storage: Pick<Storage, 'getItem'> | null): AnalyticsConsent | null {
  if (!storage) {
    return null
  }

  try {
    const value = storage.getItem(ANALYTICS_CONSENT_KEY)
    if (value === 'granted' || value === 'denied') {
      return value
    }
  } catch {
    return null
  }

  return null
}

export function writeAnalyticsConsent(storage: StorageLike, consent: AnalyticsConsent): void {
  storage.setItem(ANALYTICS_CONSENT_KEY, consent)
}

export function scrubUrl(href: string): string {
  const url = new URL(href)
  for (const key of [...url.searchParams.keys()]) {
    const values = url.searchParams.getAll(key)
    url.searchParams.delete(key)
    for (const value of values) {
      if (!containsPersonalData(key) && !containsPersonalData(value)) {
        url.searchParams.append(key, value)
      }
    }
  }

  return url.toString()
}

export function allowAnalyticsParams(name: string, params: Record<string, string>): Record<string, string> {
  const allowed = eventKeys[name]
  if (!allowed) {
    return {}
  }

  const clean: Record<string, string> = {}
  for (const key of allowed) {
    const value = params[key]
    if (!value || containsPersonalData(value)) {
      continue
    }
    clean[key] = value
  }

  return clean
}

export function campaignParams(href: string): Record<string, string> {
  const url = new URL(scrubUrl(href))
  const params: Record<string, string> = {}
  for (const [query, field] of Object.entries(campaignFields)) {
    const value = url.searchParams.get(query)
    if (value && !containsPersonalData(value)) {
      params[field] = value
    }
  }

  return params
}

export function rememberLanding(storage: StorageLike, href: string, referrer: string): { href: string, referrer: string } {
  const existing = storage.getItem(ANALYTICS_LANDING_KEY)
  if (existing) {
    return {
      href: existing,
      referrer: storage.getItem(ANALYTICS_REFERRER_KEY) ?? ''
    }
  }

  const cleanHref = scrubUrl(href)
  const cleanReferrer = referrer && !containsPersonalData(referrer) ? referrer : ''
  storage.setItem(ANALYTICS_LANDING_KEY, cleanHref)
  storage.setItem(ANALYTICS_REFERRER_KEY, cleanReferrer)
  return { href: cleanHref, referrer: cleanReferrer }
}

export function buildPageView(options: {
  href: string
  title: string
  landingHref: string
  referrer: string
  first: boolean
}): Record<string, string> {
  const url = new URL(scrubUrl(options.href))
  const params: Record<string, string> = {
    page_location: url.toString(),
    page_path: `${url.pathname}${url.search}`,
    page_title: options.title
  }

  if (options.first) {
    if (options.referrer && !containsPersonalData(options.referrer)) {
      params.page_referrer = options.referrer
    }
    Object.assign(params, campaignParams(options.landingHref))
  }

  return allowAnalyticsParams('page_view', params)
}

export function pageViewKey(href: string): string {
  const url = new URL(scrubUrl(href))
  return `${url.origin}${url.pathname}${url.search}`
}

let trackedPageKey = ''

export function claimPageView(key: string): boolean {
  if (key === trackedPageKey) {
    return false
  }

  trackedPageKey = key
  return true
}

export function resetPageViews(): void {
  trackedPageKey = ''
}

export type GetBookClickEvent = {
  name: 'get_book_click'
  params: {
    language: SampleLocale
    store: string
    format: string
  }
}

/** Live retailer links only. Placeholder and inert buttons do not produce an event. */
export function getBookClickEvent(language: SampleLocale, retailer: Retailer): GetBookClickEvent | null {
  if (!retailerIsLive(retailer)) {
    return null
  }

  const params = allowAnalyticsParams('get_book_click', {
    language,
    store: retailer.name,
    format: retailer.format
  })

  if ((params.language !== 'en' && params.language !== 'es') || !params.store || !params.format) {
    return null
  }

  return {
    name: 'get_book_click',
    params: {
      language: params.language,
      store: params.store,
      format: params.format
    }
  }
}
