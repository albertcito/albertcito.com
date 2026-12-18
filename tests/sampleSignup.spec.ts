import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'
import { computeSampleDownloadsVersion } from '../build-utils/sampleDownloadsVersion'
import {
  brevoFormAction,
  brevoSignupFields,
  isValidEmail,
  postBrevoSignup,
  sampleDownloadLink,
  sampleEpubs,
  samplePdfs,
  withBrevoAjax
} from '../app/utils/sampleSignup'

const action = 'https://example.test/serve/form'

describe('sample signup', () => {
  it('keeps both Brevo URLs in env config', () => {
    const example = readFileSync(resolve(process.cwd(), '.env.example'), 'utf8')
    const form = readFileSync(resolve(process.cwd(), 'app/components/subscribe/SubscribeSection.vue'), 'utf8')
    const helper = readFileSync(resolve(process.cwd(), 'app/utils/sampleSignup.ts'), 'utf8')

    expect(example).toContain('NUXT_PUBLIC_BREVO_FORM_URL_EN=https://83e8af1a.sibforms.com/serve/MUIFAM0TuXt6uL1r3pi6P9aWxdRp9PKH6xzyvaakbFXE1Cnoksk32m2rQGVkCThXgltgbFQRBMVt6t27t7rCvaAWKxnrmHYs6zB4ijx_yMM91jKnc0THg11v3BqipB9lmifai98HVRUU-MWPsh90ktaiC89oEvJIxjXcRWF9pcdeF-Z7Zrj1IRr28WLuXzvh6Olf1jlNhCh0wuXGKw==')
    expect(example).toContain('NUXT_PUBLIC_BREVO_FORM_URL_ES=https://83e8af1a.sibforms.com/serve/MUIFAH7VhFOVBKx9lmerLni__jl3K5I8AAcwSrTbMQccv5sWVEc1jhNLAvjXoSbGuMYRKDDU53CEHkQIgcX4neH4vl54bJ1YuShlCrYj9Uh7buSniPG9X35iQDujUjhEnyp82FbR95YZr4DGq0m8Yid3gWBSDR7ChZmqQ7OX1UPiGRn91Eliho_roTbLKdydT36nxLLPkZQ2DRjozw==')
    expect(form).not.toContain('sibforms.com')
    expect(helper).not.toContain('sibforms.com')
  })

  it('posts the English form and ignores an empty Spanish URL', () => {
    expect(brevoFormAction('en', { en: ` ${action} `, es: '' })).toBe(action)
    expect(brevoFormAction('es', { en: action, es: '' })).toBeNull()
    expect(brevoFormAction('es', { en: action, es: ' https://example.test/es ' })).toBe('https://example.test/es')
    expect(withBrevoAjax(action)).toBe(`${action}?isAjax=1`)
  })

  it('sends the Brevo fields and builds the sample download links', async () => {
    expect(isValidEmail('reader@example.com')).toBe(true)
    expect(isValidEmail(' reader@example.com ')).toBe(true)
    expect(isValidEmail('not-an-email')).toBe(false)
    expect(isValidEmail('cdasdasdsd@asdasd')).toBe(false)
    expect(brevoSignupFields('reader@example.com', 'en').toString())
      .toBe('EMAIL=reader%40example.com&OPT_IN=1&locale=en&email_address_check=')
    expect(brevoSignupFields('reader@example.com', 'es').toString())
      .toBe('EMAIL=reader%40example.com&OPT_IN=1&locale=es&email_address_check=')
    expect(sampleDownloadLink('en'))
      .toBe('/grown/download?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_en')
    expect(sampleDownloadLink('es'))
      .toBe('/es/grown/download?utm_source=website&utm_medium=signup&utm_campaign=grown_sample_es')

    const fetchImpl = vi.fn(async () => Response.json({ success: true }))
    await expect(postBrevoSignup({
      action,
      email: ' reader@example.com ',
      locale: 'en',
      fetchImpl
    })).resolves.toBe(true)

    expect(fetchImpl).toHaveBeenCalledWith(`${action}?isAjax=1`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'EMAIL=reader%40example.com&OPT_IN=1&locale=en&email_address_check='
    })

    const assetVersion = computeSampleDownloadsVersion()
    const englishPdf = {
      href: `/downloads/grown-chapters-1-3-en.pdf?v=${assetVersion}`,
      filename: 'Grown-Chapters-1-3.pdf',
      available: true
    }
    const spanishPdf = {
      href: `/downloads/grown-chapters-1-3-es.pdf?v=${assetVersion}`,
      filename: 'Grown-Capitulos-1-3.pdf',
      available: true
    }
    const englishEpub = {
      href: `/downloads/grown-chapters-1-3-en.epub?v=${assetVersion}`,
      filename: 'Grown-Chapters-1-3.epub',
      available: true
    }
    const spanishEpub = {
      href: `/downloads/grown-chapters-1-3-es.epub?v=${assetVersion}`,
      filename: 'Grown-Capitulos-1-3.epub',
      available: true
    }
    expect(samplePdfs.en).toEqual(englishPdf)
    expect(samplePdfs.es).toEqual(spanishPdf)
    expect(sampleEpubs.en).toEqual(englishEpub)
    expect(sampleEpubs.es).toEqual(spanishEpub)
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-en.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-es.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-en.epub')).subarray(0, 2).toString()).toBe('PK')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-es.epub')).subarray(0, 2).toString()).toBe('PK')
    expect(existsSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-es.pdf'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'public/downloads/grown-chapters-1-3-es.epub'))).toBe(true)
  })

  it('keeps a failed signup from counting as accepted', async () => {
    const fetchImpl = vi.fn()
    await expect(postBrevoSignup({
      action,
      email: 'not-an-email',
      locale: 'en',
      fetchImpl
    })).resolves.toBe(false)
    await expect(postBrevoSignup({
      action,
      email: 'reader@example.com',
      locale: 'en',
      honeypot: 'bot',
      fetchImpl
    })).resolves.toBe(false)
    expect(fetchImpl).not.toHaveBeenCalled()

    fetchImpl.mockResolvedValueOnce(Response.json({ success: false }))
    await expect(postBrevoSignup({
      action,
      email: 'reader@example.com',
      locale: 'en',
      fetchImpl
    })).resolves.toBe(false)

    fetchImpl.mockRejectedValueOnce(new Error('offline'))
    await expect(postBrevoSignup({
      action,
      email: 'reader@example.com',
      locale: 'en',
      fetchImpl
    })).resolves.toBe(false)

    fetchImpl.mockResolvedValueOnce(new Response('nope', { status: 200 }))
    await expect(postBrevoSignup({
      action,
      email: 'reader@example.com',
      locale: 'en',
      fetchImpl
    })).resolves.toBe(false)
  })
})
