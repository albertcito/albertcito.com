import {
  chapterScores,
  globalScores,
  reviewers,
  type ChapterScore,
  type ReviewerId
} from '../data/aiReviews/scores'

export type ChapterStats = ChapterScore & {
  average: number | null
  highest: number | null
  lowest: number | null
  range: number | null
  missing: ReviewerId[]
}

export function presentScores(chapter: ChapterScore): number[] {
  return reviewers
    .map(reviewer => chapter[reviewer])
    .filter((score): score is number => score !== null)
}

export function mean(values: number[]): number | null {
  if (values.length === 0) {
    return null
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length
}

export function chapterStats(chapter: ChapterScore): ChapterStats {
  const scores = presentScores(chapter)
  const highest = scores.length > 0 ? Math.max(...scores) : null
  const lowest = scores.length > 0 ? Math.min(...scores) : null

  return {
    ...chapter,
    average: mean(scores),
    highest,
    lowest,
    range: highest !== null && lowest !== null ? highest - lowest : null,
    missing: reviewers.filter(reviewer => chapter[reviewer] === null)
  }
}

export function allChapterStats(chapters: ChapterScore[] = chapterScores): ChapterStats[] {
  return chapters.map(chapterStats)
}

/** Mean of one reviewer's chapter scores, skipping chapters that reviewer did not score. */
export function reviewerAverage(reviewer: ReviewerId, chapters: ChapterScore[] = chapterScores): number | null {
  return mean(chapters
    .map(chapter => chapter[reviewer])
    .filter((score): score is number => score !== null))
}

/** Mean of every chapter average. */
export function overallAverage(chapters: ChapterScore[] = chapterScores): number | null {
  return mean(allChapterStats(chapters)
    .map(chapter => chapter.average)
    .filter((average): average is number => average !== null))
}

export function globalAverage(): number | null {
  return mean(reviewers.map(reviewer => globalScores[reviewer]))
}

/** Mean of the chapter averages in an inclusive chapter range. */
export function partAverage(
  startChapter: number,
  endChapter: number,
  chapters: ChapterScore[] = chapterScores
): number | null {
  return mean(allChapterStats(chapters)
    .filter(chapter => chapter.number >= startChapter && chapter.number <= endChapter)
    .map(chapter => chapter.average)
    .filter((average): average is number => average !== null))
}

export function disagreementChapters(threshold = 1.5, chapters: ChapterScore[] = chapterScores): ChapterStats[] {
  return allChapterStats(chapters)
    .filter(chapter => chapter.range !== null && chapter.range >= threshold)
    .sort((a, b) => (b.range ?? 0) - (a.range ?? 0) || a.number - b.number)
}

export function topChaptersByAverage(count = 5, chapters: ChapterScore[] = chapterScores): ChapterStats[] {
  const ranked = allChapterStats(chapters)
    .filter(chapter => chapter.average !== null)
    .sort((a, b) => (b.average ?? 0) - (a.average ?? 0) || a.number - b.number)

  if (ranked.length <= count) {
    return ranked
  }

  const cutoff = ranked[count - 1]?.average ?? null
  return ranked.filter((chapter, index) => index < count || chapter.average === cutoff)
}

export function formatScore(value: number | null): string {
  if (value === null) {
    return '—'
  }

  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}
