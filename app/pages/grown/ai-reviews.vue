<script setup lang="ts">
import {
  acquireAnswers,
  appendixScores,
  globalScores,
  reviewerNames,
  reviewers
} from '~/data/aiReviews/scores'
import {
  combinedSections,
  fullReviews,
  reviewSections,
  synthesisDisagreements
} from '~/data/aiReviews/sections'
import {
  allChapterStats,
  disagreementChapters,
  formatScore,
  globalAverage,
  overallAverage,
  reviewerAverage,
  topChaptersByAverage
} from '~/utils/aiReviewStats'

definePageMeta({
  i18n: {
    locales: ['en']
  }
})

useSeoMeta({
  title: 'Grown — AI reviews (private)',
  robots: 'noindex, nofollow'
})

const chapters = allChapterStats()
const sortKey = ref<'number' | 'average' | 'range'>('number')
const sortDirection = ref<'asc' | 'desc'>('asc')

const topNumbers = new Set(topChaptersByAverage(5).map(chapter => chapter.number))
const disagreementNumbers = new Set(disagreementChapters(1.5).map(chapter => chapter.number))

function sortBy(key: 'average' | 'range') {
  if (sortKey.value === key) {
    sortDirection.value = sortDirection.value === 'desc' ? 'asc' : 'desc'
    return
  }

  sortKey.value = key
  sortDirection.value = 'desc'
}

function resetSort() {
  sortKey.value = 'number'
  sortDirection.value = 'asc'
}

const sortedChapters = computed(() => {
  const rows = [...chapters]
  const direction = sortDirection.value === 'asc' ? 1 : -1

  rows.sort((a, b) => {
    if (sortKey.value === 'number') {
      return (a.number - b.number) * direction
    }

    const left = a[sortKey.value] ?? -1
    const right = b[sortKey.value] ?? -1
    return (left - right) * direction || a.number - b.number
  })

  return rows
})

const missingScores = chapters.flatMap(chapter => chapter.missing.map(reviewer => ({
  chapter: chapter.number,
  reviewer
})))

function chapterScoreLine(chapter: (typeof chapters)[number]): string {
  return reviewers
    .map(reviewer => `${reviewerNames[reviewer]} ${formatScore(chapter[reviewer])}`)
    .join(', ')
}
</script>

<template>
  <div class="bg-default text-default">
    <main class="px-5 pt-16 pb-20 md:px-16">
      <div class="mx-auto max-w-5xl">
        <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
          Private · not linked from the site
        </p>
        <h1 class="mt-4 font-serif text-4xl text-highlighted md:text-5xl">
          Grown — AI editorial reviews
        </h1>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-highlighted/80">
          Muse, Gemini, Claude, and OpenAI. Scores and quotations are taken from the reviews. Averages are computed from the score file.
        </p>

        <section class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div
            v-for="reviewer in reviewers"
            :key="reviewer"
            class="border border-cream/15 px-4 py-4"
          >
            <p class="text-xs tracking-wide text-muted uppercase">
              {{ reviewerNames[reviewer] }}
            </p>
            <p class="mt-2 font-serif text-3xl text-highlighted">
              {{ formatScore(globalScores[reviewer]) }}
            </p>
            <p class="mt-1 text-xs text-highlighted/75">
              Chapter average {{ formatScore(reviewerAverage(reviewer)) }}
            </p>
            <p class="mt-1 text-xs text-highlighted/75">
              Acquire: {{ acquireAnswers[reviewer] }}
            </p>
          </div>
          <div class="border border-primary/50 px-4 py-4">
            <p class="text-xs tracking-wide text-muted uppercase">
              Overall
            </p>
            <p class="mt-2 font-serif text-3xl text-highlighted">
              {{ formatScore(overallAverage()) }}
            </p>
            <p class="mt-1 text-xs text-highlighted/75">
              Mean of the 32 chapter averages
            </p>
            <p class="mt-1 text-xs text-highlighted/75">
              Mean of the four global scores {{ formatScore(globalAverage()) }}
            </p>
          </div>
        </section>

        <p
          v-if="missingScores.length > 0"
          class="mt-4 text-sm text-primary"
        >
          Missing chapter scores:
          {{ missingScores.map(item => `${reviewerNames[item.reviewer]} chapter ${item.chapter}`).join(', ') }}
        </p>
        <p
          v-else
          class="mt-4 text-sm text-muted"
        >
          Every reviewer scored all 32 chapters.
        </p>
        <p class="mt-1 text-sm text-muted">
          Gemini also scored the Appendix {{ formatScore(appendixScores.gemini) }}. Muse, Claude, and OpenAI did not give the Appendix a score.
        </p>

        <section class="mt-14">
          <h2 class="font-serif text-3xl text-highlighted">
            Chapter scores
          </h2>
          <div class="mt-6">
            <ReviewScoreChart :chapters="chapters" />
          </div>
        </section>

        <section class="mt-14">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <h2 class="font-serif text-3xl text-highlighted">
              Chapter table
            </h2>
            <div class="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                class="border border-cream/25 px-3 py-1.5 hover:border-cream"
                @click="resetSort"
              >
                Chapter order
              </button>
              <button
                type="button"
                class="border border-cream/25 px-3 py-1.5 hover:border-cream"
                @click="sortBy('average')"
              >
                Sort by average
              </button>
              <button
                type="button"
                class="border border-cream/25 px-3 py-1.5 hover:border-cream"
                @click="sortBy('range')"
              >
                Sort by range
              </button>
            </div>
          </div>
          <p class="mt-3 text-xs text-muted">
            Red row: range 1.5 or more. Cream mark: top 5 by average.
          </p>
          <div class="mt-4 overflow-x-auto">
            <table class="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-cream/20 text-xs tracking-wide text-muted uppercase">
                  <th class="py-2 pr-3 font-medium">
                    Ch.
                  </th>
                  <th class="py-2 pr-3 font-medium">
                    Title
                  </th>
                  <th
                    v-for="reviewer in reviewers"
                    :key="reviewer"
                    class="py-2 pr-3 font-medium"
                  >
                    {{ reviewerNames[reviewer] }}
                  </th>
                  <th class="py-2 pr-3 font-medium">
                    Average
                  </th>
                  <th class="py-2 font-medium">
                    Range
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="chapter in sortedChapters"
                  :key="chapter.number"
                  class="border-b border-cream/10"
                  :class="disagreementNumbers.has(chapter.number) ? 'bg-primary/10' : ''"
                >
                  <td class="py-2 pr-3">
                    {{ chapter.number }}
                  </td>
                  <td class="py-2 pr-3">
                    <span
                      v-if="topNumbers.has(chapter.number)"
                      class="mr-2 text-[10px] tracking-wide text-cream uppercase"
                    >Top 5</span>
                    {{ chapter.title }}
                  </td>
                  <td
                    v-for="reviewer in reviewers"
                    :key="reviewer"
                    class="py-2 pr-3"
                  >
                    {{ formatScore(chapter[reviewer]) }}
                  </td>
                  <td class="py-2 pr-3">
                    {{ formatScore(chapter.average) }}
                  </td>
                  <td class="py-2">
                    {{ formatScore(chapter.range) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          v-for="section in reviewSections"
          :key="section.id"
          class="mt-14"
        >
          <h2 class="font-serif text-3xl text-highlighted">
            {{ section.title }}
          </h2>

          <div
            v-if="combinedSections[section.id]"
            class="mt-5 border-l border-primary pl-4"
          >
            <p class="text-xs tracking-wide text-muted uppercase">
              Combined · Muse, Gemini, Claude, and OpenAI
            </p>
            <p class="mt-3 whitespace-pre-line text-sm leading-relaxed text-highlighted">
              {{ combinedSections[section.id] }}
            </p>
          </div>
          <p
            v-else
            class="mt-3 text-sm text-muted"
          >
            Combined block omitted: the synthesis did not cover this section.
          </p>
        </section>

        <section class="mt-14">
          <h2 class="font-serif text-3xl text-highlighted">
            Where the reviewers disagree
          </h2>
          <div class="mt-5 border-l border-primary pl-4">
            <p class="text-xs tracking-wide text-muted uppercase">
              Combined · Muse, Gemini, Claude, and OpenAI
            </p>
            <p
              v-for="paragraph in synthesisDisagreements"
              :key="paragraph"
              class="mt-3 text-sm leading-relaxed text-highlighted"
            >
              {{ paragraph }}
            </p>
          </div>
          <p class="mt-6 text-sm text-highlighted/80">
            Chapters where the highest and lowest scores differ by 1.5 or more:
          </p>
          <ul class="mt-3 space-y-2 text-sm">
            <li
              v-for="chapter in disagreementChapters(1.5)"
              :key="chapter.number"
            >
              {{ chapter.number }}. {{ chapter.title }} —
              {{ chapterScoreLine(chapter) }},
              range {{ formatScore(chapter.range) }}
            </li>
          </ul>
        </section>

        <section class="mt-14">
          <h2 class="font-serif text-3xl text-highlighted">
            Full reviews
          </h2>
          <details
            v-for="reviewer in reviewers"
            :key="reviewer"
            class="mt-4 border border-cream/15 px-4 py-3"
          >
            <summary class="cursor-pointer font-serif text-xl text-highlighted">
              {{ reviewerNames[reviewer] }}
            </summary>
            <pre class="mt-4 overflow-x-auto whitespace-pre-wrap font-sans text-sm leading-relaxed text-highlighted/85">{{ fullReviews[reviewer] }}</pre>
          </details>
        </section>
      </div>
    </main>
  </div>
</template>
