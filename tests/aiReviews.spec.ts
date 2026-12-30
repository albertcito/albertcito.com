import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  groupStrongestLines,
  keyPassageChapter,
  sectionFromReview,
  strongestLinesFromSection
} from '../app/data/aiReviews/extract'
import { combinedSections, whatAllThreeMissed } from '../app/data/aiReviews/synthesis'
import {
  appendixScores,
  bookParts,
  chapterScores,
  globalScores,
  reviewers
} from '../app/data/aiReviews/scores'
import {
  allChapterStats,
  disagreementChapters,
  overallAverage,
  partAverage,
  reviewerAverage,
  topChaptersByAverage
} from '../app/utils/aiReviewStats'

function reviewText(name: 'muse' | 'gemini' | 'claude' | 'openai'): string {
  return readFileSync(resolve(process.cwd(), 'app/data/aiReviews/texts', `${name}.txt`), 'utf8')
}

function parsedChapterScores(reviewer: 'muse' | 'gemini' | 'claude' | 'openai'): Map<number, number> {
  const text = reviewText(reviewer)
  const scores = new Map<number, number>()

  if (reviewer === 'claude') {
    for (const match of text.matchAll(/^\*\*(\d+) · .+ · ([0-9.]+)\.\*\*/gm)) {
      scores.set(Number(match[1]), Number(match[2]))
    }
    return scores
  }

  if (reviewer === 'openai') {
    for (const match of text.matchAll(/### \*\*Chapter (\d+) — [^*]+\*\*\n+# \*\*([0-9.]+)\/10\*\*/g)) {
      scores.set(Number(match[1]), Number(match[2]))
    }
    return scores
  }

  for (const match of text.matchAll(/^Chapter (\d+) — .+: ([0-9.]+)\/10$/gm)) {
    scores.set(Number(match[1]), Number(match[2]))
  }
  return scores
}

describe('AI review scores', () => {
  it('matches every chapter score written in the four reviews', () => {
    for (const reviewer of reviewers) {
      const parsed = parsedChapterScores(reviewer)
      expect(parsed.size).toBe(32)

      for (const chapter of chapterScores) {
        expect(chapter[reviewer]).toBe(parsed.get(chapter.number))
      }
    }
  })

  it('records the global scores and the one appendix score the reviews give', () => {
    expect(reviewText('muse')).toContain('2. GLOBAL SCORE: 8.5/10')
    expect(reviewText('gemini')).toContain('2. GLOBAL SCORE: 8.3/10')
    expect(reviewText('claude')).toContain('## 2. Global score: 8')
    expect(reviewText('openai')).toContain('# **8.8/10**')
    expect(globalScores).toEqual({ muse: 8.5, gemini: 8.3, claude: 8, openai: 8.8 })

    expect(reviewText('gemini')).toContain('Appendix: 7.5/10')
    expect(appendixScores).toEqual({ muse: null, gemini: 7.5, claude: null, openai: null })
  })

  it('computes chapter averages, ranges, and reviewer averages from the score file', () => {
    const chapters = allChapterStats()
    const first = chapters[0]
    expect(first?.average).toBe((9 + 9 + 7.5 + 8.5) / 4)
    expect(first?.highest).toBe(9)
    expect(first?.lowest).toBe(7.5)
    expect(first?.range).toBe(1.5)

    const museScores = chapterScores.map(chapter => chapter.muse).filter((score): score is number => score !== null)
    expect(reviewerAverage('muse')).toBe(museScores.reduce((sum, score) => sum + score, 0) / museScores.length)

    const chapterAverages = chapters.map(chapter => chapter.average).filter((score): score is number => score !== null)
    expect(overallAverage()).toBe(chapterAverages.reduce((sum, score) => sum + score, 0) / chapterAverages.length)

    expect(chapters.every(chapter => chapter.missing.length === 0)).toBe(true)
    expect(disagreementChapters(1.5).every(chapter => (chapter.range ?? 0) >= 1.5)).toBe(true)
    expect(topChaptersByAverage(5)).toHaveLength(5)
  })

  it('computes each part average from the chapter averages in that range', () => {
    expect(bookParts.map(part => [part.startChapter, part.endChapter])).toEqual([
      [1, 14],
      [15, 22],
      [23, 32]
    ])

    const averages = bookParts.map(part => partAverage(part.startChapter, part.endChapter))
    expect(averages.every(average => average !== null)).toBe(true)

    for (const part of bookParts) {
      const chapterAverages = allChapterStats()
        .filter(chapter => chapter.number >= part.startChapter && chapter.number <= part.endChapter)
        .map(chapter => chapter.average)
        .filter((average): average is number => average !== null)
      expect(partAverage(part.startChapter, part.endChapter)).toBe(
        chapterAverages.reduce((sum, average) => sum + average, 0) / chapterAverages.length
      )
    }
  })
})

describe('AI review sections', () => {
  it('copies originality, argument, key passage, and acquire text from each review', () => {
    for (const reviewer of reviewers) {
      const text = reviewText(reviewer)
      expect(text).toContain(sectionFromReview(reviewer, text, 'originality').slice(0, 40))
      const acquire = sectionFromReview(reviewer, text, 'acquire')
      if (reviewer === 'openai') {
        expect(acquire).toContain('No, not as submitted')
      } else {
        expect(acquire.startsWith('Yes') || acquire.startsWith('**Yes**')).toBe(true)
      }
    }

    expect(keyPassageChapter(sectionFromReview('muse', reviewText('muse'), 'keyPassage'))).toBe(19)
    expect(keyPassageChapter(sectionFromReview('gemini', reviewText('gemini'), 'keyPassage'))).toBe(19)
    expect(keyPassageChapter(sectionFromReview('claude', reviewText('claude'), 'keyPassage'))).toBe(31)
    expect(keyPassageChapter(sectionFromReview('openai', reviewText('openai'), 'keyPassage'))).toBe(19)
  })

  it('marks lines chosen by more than one reviewer as consensus picks', () => {
    const lines = reviewers.flatMap(reviewer =>
      strongestLinesFromSection(reviewer, sectionFromReview(reviewer, reviewText(reviewer), 'strongestLines'))
    )
    expect(lines).toHaveLength(20)

    const consensus = groupStrongestLines(lines).filter(group => group.reviewers.length > 1)
    expect(consensus.map(group => group.chapter).sort((a, b) => a - b)).toEqual([2, 5, 6, 6, 19, 23, 31])
  })

  it('keeps the combined synthesis on the four sections it covered', () => {
    expect(combinedSections.originality).toContain('She had not wanted to become something else.')
    expect(combinedSections.argument).toContain('That question stays open.')
    expect(combinedSections.strongestLines).toContain('Knowing the word for the ocean was nothing like drowning.')
    expect(combinedSections.acquire).toContain('Muse, Gemini, and Claude would acquire it. OpenAI’s decision is no, not as submitted.')
    expect(combinedSections.acquire).not.toContain('Yes. All three would acquire it.')
    expect(combinedSections.strongestLines).toContain('Chapter 5. Muse, Gemini, and OpenAI.')
    expect(combinedSections.keyPassage).toBeUndefined()
    expect(whatAllThreeMissed).toContain('stay inside what the four reviews said')
  })
})
