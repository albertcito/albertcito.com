import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  discussionCopyFor,
  discussionDestinationFor,
  discussionEmail,
  discussionPages
} from '../app/data/discussionPage'
import { discussionEmailParts, discussionTextParts } from '../app/utils/discussionText'
import { fromBookRedirectScript } from '../app/utils/fromBook'
import { book } from '../app/data/book'

function storyParagraphs(locale: 'en' | 'es'): string[] {
  const file = resolve(process.cwd(), 'i18n/locales', `${locale}.json`)
  return (JSON.parse(readFileSync(file, 'utf8')) as { premise: { paragraphs: string[] } }).premise.paragraphs
}

const printedQuestions = [
  'Does Macrina have a soul?',
  'What would have happened if she had never found Maria?',
  'How does Maria’s care differ',
  'Should Macrina have killed her way out?',
  'What does it mean to be free?'
]

function visibleCopy(locale: 'en' | 'es'): string {
  const copy = discussionPages[locale]
  return [
    copy.seoTitle,
    copy.seoDescription,
    copy.eyebrow,
    copy.title,
    copy.subtitle,
    copy.kitHeading,
    ...storyParagraphs(locale),
    ...copy.kitItems.flatMap(item => [item.label, item.text]),
    copy.questionsHeading,
    copy.questionsIntro,
    ...copy.downloads.map(item => item.label),
    copy.summaryHeading,
    ...copy.summaryParagraphs,
    copy.afterFinishSubtitle,
    copy.afterFinishParagraph,
    copy.leaderHeading,
    ...copy.leaderItems,
    ...copy.askParagraphs
  ].join('\n')
}

describe('discussion page', () => {
  it('keeps the English and Spanish copy, download links, and open personhood question', () => {
    expect(discussionCopyFor('en').title).toBe('Discussing Grown')
    expect(discussionCopyFor('es').title).toBe('Conversar sobre Grown')
    expect(discussionPages.en.seoTitle).toBe('Discussing Grown — Discussion Questions for Book Clubs | Albert Tjornehoj')
    expect(discussionPages.es.seoTitle).toBe('Conversar sobre Grown — Preguntas para clubes de lectura | Albert Tjornehoj')
    expect(discussionPages.en.downloads.map(item => item.href)).toEqual([
      '/downloads/grown-discussion-questions.pdf',
      'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy'
    ])
    expect(discussionPages.es.downloads.map(item => item.href)).toEqual([
      '/downloads/grown-discussion-questions-es.pdf',
      'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy'
    ])
    expect(discussionPages.es.downloads[1]).toMatchObject({ external: true })
    expect(discussionPages.en.summaryHeading).toBe('What makes Grown different')
    expect(discussionPages.en.summaryParagraphs.join(' ')).toContain('What a person is, the novel does answer. Whether Macrina is one, it leaves to the reader.')
    expect(discussionPages.es.summaryParagraphs.join(' ')).toContain('Qué es una persona, la novela sí lo responde. Si Macrina lo es, lo deja al lector.')
    expect(discussionPages.en.summaryParagraphs.join(' ')).toContain('Genuine moral goodness requires the freedom to choose it. Freedom, in *Grown*, is not simply doing whatever one wants.')
    expect(discussionPages.es.summaryParagraphs.join(' ')).toContain('La verdadera bondad moral requiere la libertad de elegirla. La libertad, en *Grown*, no es simplemente hacer lo que uno quiere.')
    expect(discussionPages.en.summaryParagraphs).not.toContain('Freedom, in *Grown*, is not simply doing whatever one wants.')
    expect(discussionPages.es.summaryParagraphs).not.toContain('La libertad, en *Grown*, no es simplemente hacer lo que uno quiere.')
    expect(discussionPages.en.afterFinishSubtitle).toBe('After you finish the book — spoilers ahead, this part assumes you already read Grown.')
    expect(discussionPages.en.afterFinishParagraph).toBe('The argument ends where it began: with a choice nobody forces. Macrina brings back the man she killed, and the one who wakes up says he isn\'t Owen — whether a copy of a mind is the person is left to the reader, like Macrina herself. Her last prayer is conditional for the same reason: \'if you gave me a soul.\' The novel answers what a person is. Who is one, it refuses to decide for you.')
    expect(discussionPages.es.afterFinishSubtitle).toBe('Después de terminar el libro: hay spoilers, esta parte asume que ya leíste Grown.')
    expect(discussionPages.es.afterFinishParagraph).toBe('El argumento termina donde empezó: con una elección que nadie obliga. Macrina trae de vuelta al hombre que mató, y el que despierta dice que no es Owen: si una copia de una mente es la persona queda en manos del lector, igual que la propia Macrina. Su última oración es condicional por la misma razón: «si me diste un alma». La novela responde qué es una persona. Quién lo es, se niega a decidirlo por ti.')
    expect(discussionPages.en.seoTitle).not.toMatch(/if you gave me a soul|isn'?t Owen|man she killed|Spoilers ahead|After you finish the book/i)
    expect(discussionPages.en.seoDescription).not.toMatch(/if you gave me a soul|isn'?t Owen|man she killed|Spoilers ahead|After you finish the book/i)
    expect(discussionPages.es.seoTitle).not.toMatch(/si me diste un alma|hombre que mató|Hay spoilers|Después de terminar el libro/i)
    expect(discussionPages.es.seoDescription).not.toMatch(/si me diste un alma|hombre que mató|Hay spoilers|Después de terminar el libro/i)
    expect(discussionPages.en.leaderItems).toEqual([
      'Open with question 1 or 4 — they get everyone talking in the first five minutes. Save question 7 for last, even if the group goes deeper; it is where the night should land.',
      'Questions 1–7 are in the book; 8–15 go deeper. You do not need all fifteen. Six or seven, argued well, beat fifteen skimmed. Skip, reorder, add your own.',
      'If the group splits on Macrina\'s personhood, let it split. The book leaves both verdicts open on purpose; the argument is the point.',
      'Mixed groups: questions 6–11 carry the politics; 1, 2, 12, and 13 carry the faith. Pick the set your group can argue without breaking.'
    ])
    expect(discussionPages.es.leaderItems).toEqual([
      'Abre con la pregunta 1 o la 4: todos hablan en los primeros cinco minutos. Guarda la 7 para el final, aunque el grupo siga con las preguntas más profundas; ahí debe terminar la noche.',
      'Las preguntas 1 a 7 están en el libro; de la 8 a la 15 van más profundo. No necesitas las quince. Seis o siete, bien discutidas, valen más que quince por encima. Salta, reordena, agrega las tuyas.',
      'Si el grupo se divide sobre si Macrina era una persona, déjalo dividirse. El libro deja ambos veredictos abiertos a propósito; la discusión es el punto.',
      'Grupos mixtos: de la 6 a la 11 llevan la política; la 1, la 2, la 12 y la 13 llevan la fe. Elige el conjunto que tu grupo puede discutir sin romperse.'
    ])
    expect(discussionPages.en.askParagraphs[0]).toContain(discussionEmail)
    expect(discussionPages.en.kitItems.find(item => item.label === 'Length')?.text).toContain(`Spanish ${book.spanish.pages} pages`)
    expect(discussionPages.es.kitItems.find(item => item.label === 'Extensión')?.text).toContain(`Edición en español ${book.spanish.pages} páginas`)
    expect(discussionPages.en.askParagraphs[1]).toBe('And if the story stayed with you, an honest review wherever you bought the book helps the next club find it.')
    expect(discussionPages.es.askParagraphs[1]).toBe('Y si la historia se quedó contigo, una reseña honesta donde compraste el libro ayuda a que el próximo grupo lo encuentre.')
    expect(visibleCopy('en')).not.toMatch(/\[[^\]]+\]/)
    expect(visibleCopy('es')).not.toMatch(/\[[^\]]+\]/)
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-discussion-questions.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-discussion-questions-es.pdf')).subarray(0, 5).toString()).toBe('%PDF-')
  })

  it('prints no discussion questions and does not name the State or Estado', () => {
    for (const locale of ['en', 'es'] as const) {
      const copy = visibleCopy(locale)
      for (const question of printedQuestions) {
        expect(copy).not.toContain(question)
      }
      expect(copy).not.toMatch(/\bState\b/)
      expect(copy).not.toMatch(/\bEstado\b/)
      expect(copy.toLowerCase()).not.toContain('ai-review')
      expect(copy).not.toMatch(/\b8\.\d\b/)
    }
  })

  it('sends the printed QR routes to the matching discussion page', () => {
    expect(discussionDestinationFor('en')).toBe('/grown/discussion/')
    expect(discussionDestinationFor('es')).toBe('/es/grown/discussion/')
    expect(fromBookRedirectScript('/grown/discussion/')).toContain('location.replace("/grown/discussion/")')
    expect(fromBookRedirectScript('/es/grown/discussion/')).toContain('location.replace("/es/grown/discussion/")')
  })

  it('lists both discussion URLs in the sitemap and keeps the redirect URLs out', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
    expect(sitemap).toContain('https://albertcito.com/grown/discussion/')
    expect(sitemap).toContain('https://albertcito.com/es/grown/discussion/')
    expect(sitemap).not.toContain('from-discussion')
  })

  it('renders draft italics and the mailto address without changing the words', () => {
    expect(discussionTextParts('If your club reads *Grown*, write.')).toEqual([
      { italic: false, text: 'If your club reads ' },
      { italic: true, text: 'Grown' },
      { italic: false, text: ', write.' }
    ])
    expect(discussionEmailParts(discussionPages.en.askParagraphs[0], discussionEmail)).toEqual({
      before: 'If your club reads *Grown*, I would love to hear how it went — and I am glad to join the meeting for questions, in person on the North Shore or by video. Write to ',
      email: discussionEmail,
      after: '.'
    })
  })

  it('keeps the after-you-finish spoiler in the shared difference section only', () => {
    const difference = readFileSync(resolve(process.cwd(), 'app/components/book/GrownDifferenceSection.vue'), 'utf8')
    const libraryVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/library.vue'), 'utf8')
    expect(difference).toContain('copy.summaryHeading')
    expect(difference).toContain('copy.afterFinishSubtitle')
    expect(difference).toContain('copy.summaryParagraphs')
    expect(difference).toContain('<details')
    expect(difference).not.toContain('<details open')
    expect(difference.match(/data-nosnippet/g)).toEqual(['data-nosnippet'])
    expect(difference).toContain('copy.afterFinishParagraph')
    expect(libraryVue).not.toContain('<GrownDifferenceSection />')
    expect(libraryVue).not.toContain('After you finish the book')
    expect(libraryVue).not.toContain(discussionPages.en.afterFinishParagraph)
  })
})
