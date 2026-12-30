import {
  groupStrongestLines,
  keyPassageChapter,
  sectionFromReview,
  strongestLinesFromSection,
  type ReviewSectionId
} from './extract'
import { reviewers, type ReviewerId } from './scores'
import museText from './texts/muse.txt?raw'
import geminiText from './texts/gemini.txt?raw'
import claudeText from './texts/claude.txt?raw'
import openaiText from './texts/openai.txt?raw'

export const fullReviews: Record<ReviewerId, string> = {
  muse: museText,
  gemini: geminiText,
  claude: claudeText,
  openai: openaiText
}

export { combinedSections, synthesisDisagreements, whatAllThreeMissed } from './synthesis'

export const reviewSections: { id: ReviewSectionId, title: string }[] = [
  { id: 'originality', title: 'Originality' },
  { id: 'argument', title: 'The Argument' },
  { id: 'strongestLines', title: 'Five Strongest Lines' },
  { id: 'acquire', title: 'Acquire?' }
]

export const sectionText: Record<ReviewSectionId, Record<ReviewerId, string>> = {
  originality: {
    muse: sectionFromReview('muse', museText, 'originality'),
    gemini: sectionFromReview('gemini', geminiText, 'originality'),
    claude: sectionFromReview('claude', claudeText, 'originality'),
    openai: sectionFromReview('openai', openaiText, 'originality')
  },
  argument: {
    muse: sectionFromReview('muse', museText, 'argument'),
    gemini: sectionFromReview('gemini', geminiText, 'argument'),
    claude: sectionFromReview('claude', claudeText, 'argument'),
    openai: sectionFromReview('openai', openaiText, 'argument')
  },
  strongestLines: {
    muse: sectionFromReview('muse', museText, 'strongestLines'),
    gemini: sectionFromReview('gemini', geminiText, 'strongestLines'),
    claude: sectionFromReview('claude', claudeText, 'strongestLines'),
    openai: sectionFromReview('openai', openaiText, 'strongestLines')
  },
  keyPassage: {
    muse: sectionFromReview('muse', museText, 'keyPassage'),
    gemini: sectionFromReview('gemini', geminiText, 'keyPassage'),
    claude: sectionFromReview('claude', claudeText, 'keyPassage'),
    openai: sectionFromReview('openai', openaiText, 'keyPassage')
  },
  acquire: {
    muse: sectionFromReview('muse', museText, 'acquire'),
    gemini: sectionFromReview('gemini', geminiText, 'acquire'),
    claude: sectionFromReview('claude', claudeText, 'acquire'),
    openai: sectionFromReview('openai', openaiText, 'acquire')
  }
}

const listedLines = reviewers.flatMap(reviewer =>
  strongestLinesFromSection(reviewer, sectionText.strongestLines[reviewer])
)

export const strongestLineGroups = groupStrongestLines(listedLines)

export function consensusLines() {
  return strongestLineGroups.filter(group => group.reviewers.length > 1)
}

export function singleReviewerLines() {
  return strongestLineGroups.filter(group => group.reviewers.length === 1)
}

export const keyPassageChapters: Record<ReviewerId, number> = {
  muse: keyPassageChapter(sectionText.keyPassage.muse),
  gemini: keyPassageChapter(sectionText.keyPassage.gemini),
  claude: keyPassageChapter(sectionText.keyPassage.claude),
  openai: keyPassageChapter(sectionText.keyPassage.openai)
}
