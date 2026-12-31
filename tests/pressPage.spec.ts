import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  pressCoverage,
  pressEmail,
  pressKitHref,
  pressPage,
  pressPath,
  pressSeo,
  pressVisibleCopy
} from '../app/data/pressPage'
import { book } from '../app/data/book'
import { discussionPages } from '../app/data/discussionPage'
import { pressTextParts } from '../app/utils/pressText'

describe('press page', () => {
  it('keeps the requested copy, download path, and empty coverage list', () => {
    expect(pressPath).toBe('/grown/press/')
    expect(pressSeo.title).toBe('Press & Media Kit — Grown by Albert Tjornehoj')
    expect(pressSeo.description).toBe('Press and media kit for Grown, a literary techno-thriller by Albert Tjornehoj: book description, facts, author bio, interview topics and questions, and a downloadable press kit.')
    expect(pressPage.title).toBe('Press & Media Kit')
    expect(pressPage.intro).toBe('Everything a journalist, podcaster, or reviewer needs about *Grown* — in one place, ready to copy.')
    expect(pressPage.downloadLabel).toBe('Download the press kit (ZIP)')
    expect(pressKitHref).toBe('/downloads/grown-press-kit.zip')
    expect(pressPage.facts.find(fact => fact.label === 'English paperback')?.value).toContain(`${book.english.pages} pages`)
    expect(pressPage.authorBio).toContain('He is available for interviews in either language.')
    expect(pressPage.questions).toEqual([
      'Most AI stories ask whether the machine will rebel, or whether it can become human. Yours asks something else. What?',
      'Macrina can out-think every machine, and what she wants is to feel the rain. Why something so small?',
      'Maria teaches her that care cannot be forced. Can a society be built on that — or does it only work in one kitchen?',
      'How did a fourth-century hospital end up inside a novel about artificial intelligence?',
      'Why publish in English and Spanish at the same time, and why self-publish instead of looking for a publisher?'
    ])
    expect(pressCoverage).toEqual([])
    expect(pressEmail).toBe('albert@albertcito.com')
    expect(pressVisibleCopy()).not.toMatch(/\bState\b/)
    expect(pressSeo.title).not.toMatch(/\bState\b/)
    expect(pressSeo.description).not.toMatch(/\bState\b/)
  })

  it('renders italics and bold from the press markers', () => {
    expect(pressTextParts(pressPage.intro)).toEqual([
      { italic: false, bold: false, text: 'Everything a journalist, podcaster, or reviewer needs about ' },
      { italic: true, bold: false, text: 'Grown' },
      { italic: false, bold: false, text: ' — in one place, ready to copy.' }
    ])
    expect(pressTextParts('**Is she a person?** — What personhood means')).toEqual([
      { italic: false, bold: true, text: 'Is she a person?' },
      { italic: false, bold: false, text: ' — What personhood means' }
    ])
  })

  it('lists the English press URL in the sitemap and keeps a Spanish press URL out', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
    expect(sitemap).toContain('https://albertcito.com/grown/press/')
    expect(sitemap).not.toContain('/es/grown/press')
  })

  it('reuses the discussion summary instead of storing a second copy', () => {
    const pressVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/press.vue'), 'utf8')
    const discussionVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/discussion.vue'), 'utf8')
    const pressData = readFileSync(resolve(process.cwd(), 'app/data/pressPage.ts'), 'utf8')
    expect(pressVue).toContain('<GrownDifferenceSection />')
    expect(discussionVue).toContain('<GrownDifferenceSection />')
    expect(pressData).not.toContain('What makes Grown different')
    expect(pressData).not.toContain(discussionPages.en.summaryParagraphs[0])
    expect(discussionPages.en.summaryHeading).toBe('What makes Grown different')
    expect(discussionPages.en.summaryParagraphs).toHaveLength(7)
  })
})
