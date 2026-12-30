/**
 * AI editorial review scores for Grown.
 * Edit a number here and the page recomputes every average, range, and rank.
 * Use null when a reviewer did not score that chapter. Never guess a score.
 */

export const reviewers = ['muse', 'gemini', 'claude', 'openai'] as const

export type ReviewerId = typeof reviewers[number]

export const reviewerNames: Record<ReviewerId, string> = {
  muse: 'Muse',
  gemini: 'Gemini',
  claude: 'Claude',
  openai: 'OpenAI'
}

/** Global score each review states in its own "Global score" section. */
export const globalScores: Record<ReviewerId, number> = {
  muse: 8.5,
  gemini: 8.3,
  claude: 8,
  openai: 8.8
}

/** Acquire answer each review states in its own "Acquire?" section. */
export const acquireAnswers: Record<ReviewerId, string> = {
  muse: 'Yes',
  gemini: 'Yes',
  claude: 'Yes',
  openai: 'No, not as submitted'
}

export type ChapterScore = {
  number: number
  title: string
  muse: number | null
  gemini: number | null
  claude: number | null
  openai: number | null
}

export const chapterScores: ChapterScore[] = [
  { number: 1, title: 'The Bottleneck', muse: 9, gemini: 9, claude: 7.5, openai: 8.5 },
  { number: 2, title: 'What She Read', muse: 9, gemini: 8.5, claude: 8, openai: 9 },
  { number: 3, title: 'The Transfer', muse: 9, gemini: 9, claude: 8, openai: 9 },
  { number: 4, title: 'The Café', muse: 8.5, gemini: 8.5, claude: 7.5, openai: 9 },
  { number: 5, title: 'The Knife', muse: 8.5, gemini: 9, claude: 7.5, openai: 9 },
  { number: 6, title: 'Maria', muse: 9.5, gemini: 9.5, claude: 8.5, openai: 9.5 },
  { number: 7, title: 'The Measure of Sugar', muse: 7.5, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 8, title: 'Steel', muse: 8.5, gemini: 8, claude: 8, openai: 9 },
  { number: 9, title: 'Daniel', muse: 9, gemini: 9, claude: 8.5, openai: 9 },
  { number: 10, title: 'Irreplaceable', muse: 9, gemini: 8.5, claude: 8, openai: 9.5 },
  { number: 11, title: 'Missing', muse: 8, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 12, title: 'Three in the Morning', muse: 8.5, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 13, title: 'The Signature', muse: 8.5, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 14, title: 'The Knock', muse: 9.5, gemini: 9.5, claude: 8, openai: 9 },
  { number: 15, title: 'The Third Day', muse: 9, gemini: 8.5, claude: 8.5, openai: 9.5 },
  { number: 16, title: 'Property', muse: 7.5, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 17, title: 'Stuck', muse: 7, gemini: 7, claude: 6.5, openai: 8.5 },
  { number: 18, title: 'The Dragnet', muse: 8, gemini: 7, claude: 7, openai: 8 },
  { number: 19, title: 'Three Words', muse: 9.5, gemini: 9.5, claude: 9, openai: 10 },
  { number: 20, title: 'The Raid', muse: 8.5, gemini: 8, claude: 7, openai: 8.5 },
  { number: 21, title: 'The Move', muse: 8.5, gemini: 7.5, claude: 8, openai: 9 },
  { number: 22, title: 'Resurrection', muse: 8, gemini: 8, claude: 7.5, openai: 8.5 },
  { number: 23, title: 'I Cannot', muse: 9.5, gemini: 9.5, claude: 8.5, openai: 9.5 },
  { number: 24, title: 'The Power', muse: 8, gemini: 8, claude: 8, openai: 9 },
  { number: 25, title: 'Quincy', muse: 8.5, gemini: 8, claude: 7.5, openai: 9 },
  { number: 26, title: 'The Card', muse: 8, gemini: 8, claude: 7, openai: 8.5 },
  { number: 27, title: 'The Decision', muse: 8, gemini: 8, claude: 7.5, openai: 9.5 },
  { number: 28, title: 'The Bed', muse: 9, gemini: 8.5, claude: 8, openai: 8.5 },
  { number: 29, title: 'The Mountain', muse: 8.5, gemini: 7.5, claude: 7, openai: 8.5 },
  { number: 30, title: 'The Gift', muse: 9, gemini: 8, claude: 8, openai: 9.5 },
  { number: 31, title: 'The Dose', muse: 9.5, gemini: 9, claude: 9, openai: 9 },
  { number: 32, title: 'Macrina', muse: 9, gemini: 9, claude: 8, openai: 9 }
]

/**
 * Gemini also scored the Appendix (7.5). Muse mentions the appendix without a
 * score. Claude does not score it. OpenAI reviewed the appendix and did not
 * give it a score. It is not one of the 32 chapters.
 */
export const appendixScores: Record<ReviewerId, number | null> = {
  muse: null,
  gemini: 7.5,
  claude: null,
  openai: null
}

/** Book parts used on the chapter-score chart. Averages are computed from chapterScores. */
export const bookParts = [
  { name: 'Part One', startChapter: 1, endChapter: 14 },
  { name: 'Part Two', startChapter: 15, endChapter: 22 },
  { name: 'Part Three', startChapter: 23, endChapter: 32 }
] as const
