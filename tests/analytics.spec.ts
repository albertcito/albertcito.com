import { describe, expect, it, beforeEach } from 'vitest'
import {
  allowAnalyticsParams,
  analyticsShouldLoad,
  ANALYTICS_CONSENT_KEY,
  buildPageView,
  campaignParams,
  claimPageView,
  getBookClickEvent,
  pageViewKey,
  readAnalyticsConsent,
  rememberLanding,
  resetPageViews,
  scrubUrl,
  writeAnalyticsConsent
} from '../app/utils/analytics'
import type { Retailer } from '../app/utils/retailers'

function memory() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    }
  }
}

const landing = 'https://albertcito.com/grown/?utm_source=instagram&utm_medium=social&utm_campaign=qr&email=reader@example.com'

describe('analytics', () => {
  beforeEach(() => {
    resetPageViews()
  })

  it('loads GA in production and in dev only when debug is on', () => {
    expect(analyticsShouldLoad(false, false)).toBe(true)
    expect(analyticsShouldLoad(true, false)).toBe(false)
    expect(analyticsShouldLoad(true, true)).toBe(true)
  })

  it('remembers accept or decline and ignores anything else', () => {
    const storage = memory()
    expect(readAnalyticsConsent(storage)).toBeNull()
    writeAnalyticsConsent(storage, 'granted')
    expect(readAnalyticsConsent(storage)).toBe('granted')
    expect(storage.getItem(ANALYTICS_CONSENT_KEY)).toBe('granted')
    writeAnalyticsConsent(storage, 'denied')
    expect(readAnalyticsConsent(storage)).toBe('denied')
    storage.setItem(ANALYTICS_CONSENT_KEY, 'maybe')
    expect(readAnalyticsConsent(storage)).toBeNull()
  })

  it('keeps campaign parameters and drops personal data from the landing URL', () => {
    const storage = memory()
    const visit = rememberLanding(storage, landing, 'https://instagram.com/')
    expect(visit.href).not.toContain('reader@example.com')
    expect(visit.href).toContain('utm_source=instagram')
    expect(visit.referrer).toBe('https://instagram.com/')
    expect(rememberLanding(storage, 'https://albertcito.com/es/grown/', 'https://example.com')).toEqual(visit)

    expect(campaignParams(visit.href)).toEqual({
      campaign_source: 'instagram',
      campaign_medium: 'social',
      campaign_name: 'qr'
    })
    expect(JSON.stringify(campaignParams(visit.href))).not.toContain('@')

    const first = buildPageView({
      href: 'https://albertcito.com/grown/download/?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_en',
      title: 'Your Chapters 1–3 of Grown',
      landingHref: visit.href,
      referrer: visit.referrer,
      first: true
    })
    expect(first.page_path).toBe('/grown/download/?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_en')
    expect(first.page_location).toContain('/grown/download/')
    expect(first.campaign_source).toBe('instagram')
    expect(first.page_referrer).toBe('https://instagram.com/')
    expect(JSON.stringify(first)).not.toContain('@')

    const later = buildPageView({
      href: 'https://albertcito.com/es/grown/',
      title: 'Grown',
      landingHref: visit.href,
      referrer: visit.referrer,
      first: false
    })
    expect(later.page_path).toBe('/es/grown/')
    expect(later.campaign_source).toBeUndefined()
    expect(later.page_referrer).toBeUndefined()
  })

  it('sends one page view per address', () => {
    const download = pageViewKey('https://albertcito.com/grown/download/?utm_source=website')
    const book = pageViewKey('https://albertcito.com/grown/')
    expect(pageViewKey('https://albertcito.com/grown/download/?utm_source=website#chapter')).toBe(download)
    expect(claimPageView(download)).toBe(true)
    expect(claimPageView(download)).toBe(false)
    expect(claimPageView(book)).toBe(true)
  })

  it('fires get_book_click only for a real retailer link', () => {
    const planned: Retailer = {
      name: 'Amazon Kindle',
      format: 'ebook',
      icon: '',
      url: '',
      status: 'planned'
    }
    const live: Retailer = {
      name: 'Amazon Kindle',
      format: 'ebook',
      icon: '',
      url: 'https://www.amazon.com/grown',
      status: 'live'
    }

    expect(getBookClickEvent('en', planned)).toBeNull()
    expect(getBookClickEvent('es', live)).toEqual({
      name: 'get_book_click',
      params: {
        language: 'es',
        store: 'Amazon Kindle',
        format: 'ebook'
      }
    })
    expect(allowAnalyticsParams('sample_signup_success', {
      language: 'en',
      source_location: 'download_form',
      email: 'reader@example.com'
    })).toEqual({
      language: 'en',
      source_location: 'download_form'
    })
    expect(allowAnalyticsParams('sample_download_click', {
      language: 'en',
      file_type: 'pdf',
      source_location: 'download_page'
    })).toEqual({
      language: 'en',
      file_type: 'pdf',
      source_location: 'download_page'
    })
    expect(allowAnalyticsParams('sample_download_click', {
      language: 'en',
      file_type: 'epub',
      source_location: 'download_page',
      email: 'reader@example.com'
    })).toEqual({
      language: 'en',
      file_type: 'epub',
      source_location: 'download_page'
    })
  })

  it('removes an email query from a page address', () => {
    expect(scrubUrl(landing)).not.toContain('reader@example.com')
    expect(scrubUrl(landing)).toContain('utm_campaign=qr')
  })
})
