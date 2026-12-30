import type { ReviewerId } from './scores'

export type ReviewSectionId = 'originality' | 'argument' | 'strongestLines' | 'keyPassage' | 'acquire'

const headings: Record<ReviewerId, Record<ReviewSectionId, string>> = {
  muse: {
    originality: '3. ORIGINALITY',
    argument: '4. THE ARGUMENT',
    strongestLines: '5. FIVE STRONGEST LINES',
    keyPassage: '6. THE KEY PASSAGE',
    acquire: '7. ACQUIRE?'
  },
  gemini: {
    originality: '3. ORIGINALITY',
    argument: '4. THE ARGUMENT',
    strongestLines: '5. FIVE STRONGEST LINES',
    keyPassage: '6. THE KEY PASSAGE',
    acquire: '7. ACQUIRE?'
  },
  claude: {
    originality: '## 3. Originality',
    argument: '## 4. The argument',
    strongestLines: '## 5. Five strongest lines',
    keyPassage: '## 6. The key passage',
    acquire: '## 7. Acquire?'
  },
  openai: {
    originality: '# **3. Originality**',
    argument: '# **4. The argument**',
    strongestLines: '# **5. Five strongest lines**',
    keyPassage: '# **6. The key passage**',
    acquire: '# **7. Acquire?**'
  }
}

const sectionOrder: ReviewSectionId[] = ['originality', 'argument', 'strongestLines', 'keyPassage', 'acquire']

/** Text between one review heading and the next. Claude's Acquire section stops before the later notes. */
export function sectionFromReview(reviewer: ReviewerId, review: string, section: ReviewSectionId): string {
  const startHeading = headings[reviewer][section]
  const start = review.indexOf(startHeading)
  if (start === -1) {
    throw new Error(`${reviewer} review is missing the heading "${startHeading}"`)
  }

  const bodyStart = start + startHeading.length
  const index = sectionOrder.indexOf(section)
  const nextSection = sectionOrder[index + 1]
  let end = review.length

  if (nextSection) {
    const nextHeading = headings[reviewer][nextSection]
    const next = review.indexOf(nextHeading, bodyStart)
    if (next === -1) {
      throw new Error(`${reviewer} review is missing the heading "${nextHeading}"`)
    }
    end = next
  } else if (reviewer === 'claude') {
    const notes = review.indexOf('## New since my last read', bodyStart)
    if (notes !== -1) {
      end = notes
    }
  } else if (reviewer === 'openai') {
    const notes = review.indexOf('# **Final editorial assessment**', bodyStart)
    if (notes !== -1) {
      end = notes
    }
  }

  return review.slice(bodyStart, end).trim()
}

export type StrongestLine = {
  chapter: number
  quote: string
  reviewer: ReviewerId
}

export function strongestLinesFromSection(reviewer: ReviewerId, section: string): StrongestLine[] {
  if (reviewer === 'openai') {
    return openaiStrongestLines(section)
  }

  const lines = section.split('\n').map(line => line.trim()).filter(Boolean)

  return lines.map((line) => {
    if (reviewer === 'gemini') {
      const match = line.match(/^\*\s+(.+)\s+\(Chapter (\d+)\)$/)
      if (!match?.[1] || !match[2]) {
        throw new Error(`Could not read a Gemini strongest line: ${line}`)
      }
      return { chapter: Number(match[2]), quote: match[1], reviewer }
    }

    const match = line.match(/^(?:\d+\.\s+)?Chapter (\d+):\s+(.+)$/)
    if (!match?.[1] || !match[2]) {
      throw new Error(`Could not read a ${reviewer} strongest line: ${line}`)
    }
    return { chapter: Number(match[1]), quote: match[2], reviewer }
  })
}

function openaiStrongestLines(section: string): StrongestLine[] {
  const matches = [...section.matchAll(/\*\*\d+\.\s+Chapter (\d+) — [^*]+\*\*\n+>\s+(.+)/g)]
  if (matches.length !== 5) {
    throw new Error(`Could not read five OpenAI strongest lines, found ${matches.length}`)
  }

  return matches.map((match) => {
    if (!match[1] || !match[2]) {
      throw new Error('Could not read an OpenAI strongest line')
    }
    return { chapter: Number(match[1]), quote: match[2].trim(), reviewer: 'openai' }
  })
}

function normalizeQuote(quote: string): string {
  return quote
    .replace(/[“”"]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function sameLine(left: StrongestLine, right: StrongestLine): boolean {
  if (left.chapter !== right.chapter) {
    return false
  }

  const a = normalizeQuote(left.quote)
  const b = normalizeQuote(right.quote)
  return a.includes(b) || b.includes(a)
}

export type StrongestLineGroup = {
  chapter: number
  lines: StrongestLine[]
  reviewers: ReviewerId[]
}

/** Lines chosen by more than one reviewer share a group. Gemini’s longer Chapter 6 quote still matches Muse’s shorter one. */
export function groupStrongestLines(lines: StrongestLine[]): StrongestLineGroup[] {
  const groups: StrongestLineGroup[] = []

  for (const line of lines) {
    const group = groups.find(candidate => candidate.lines.some(existing => sameLine(existing, line)))
    if (group) {
      group.lines.push(line)
      if (!group.reviewers.includes(line.reviewer)) {
        group.reviewers.push(line.reviewer)
      }
      continue
    }

    groups.push({
      chapter: line.chapter,
      lines: [line],
      reviewers: [line.reviewer]
    })
  }

  return groups
}

export function keyPassageChapter(section: string): number {
  const match = section.match(/Chapter (\d+)/)
  if (!match?.[1]) {
    throw new Error('Key passage section does not name a chapter')
  }
  return Number(match[1])
}
