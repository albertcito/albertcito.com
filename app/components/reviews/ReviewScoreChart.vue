<script setup lang="ts">
import { bookParts, reviewerNames, reviewers, type ReviewerId } from '~/data/aiReviews/scores'
import { formatScore, mean, type ChapterStats } from '~/utils/aiReviewStats'

const props = defineProps<{
  chapters: ChapterStats[]
}>()

const selected = ref<number | null>(null)

const width = 960
const height = 436
const pad = { top: 44, right: 24, bottom: 72, left: 40 }
const plotWidth = width - pad.left - pad.right
const plotHeight = height - pad.top - pad.bottom
const minScore = 6
const maxScore = 10

const colors: Record<ReviewerId | 'average', string> = {
  muse: '#f4efe6',
  gemini: '#8fb3d9',
  claude: '#d9b36a',
  openai: '#9dcea8',
  average: '#e23b32'
}

function x(chapter: number): number {
  const count = props.chapters.length
  return pad.left + ((chapter - 0.5) / count) * plotWidth
}

function y(score: number): number {
  const clamped = Math.min(maxScore, Math.max(minScore, score))
  return pad.top + (1 - (clamped - minScore) / (maxScore - minScore)) * plotHeight
}

function linePath(key: ReviewerId | 'average'): string {
  let path = ''
  let drawing = false

  for (const chapter of props.chapters) {
    const value = key === 'average' ? chapter.average : chapter[key]
    if (value === null) {
      drawing = false
      continue
    }

    path += `${drawing ? 'L' : 'M'}${x(chapter.number).toFixed(1)},${y(value).toFixed(1)}`
    drawing = true
  }

  return path
}

const yTicks = [6, 7, 8, 9, 10]

const labeledParts = computed(() => bookParts.map(part => ({
  ...part,
  average: mean(props.chapters
    .filter(chapter => chapter.number >= part.startChapter && chapter.number <= part.endChapter)
    .map(chapter => chapter.average)
    .filter((average): average is number => average !== null))
})))

const partDividers = computed(() => bookParts.slice(0, -1).map(part => part.endChapter))

const selectedChapter = computed(() => props.chapters.find(chapter => chapter.number === selected.value) ?? null)

function select(chapter: number) {
  selected.value = chapter
}

const bandWidth = computed(() => plotWidth / props.chapters.length)

function partCenter(startChapter: number, endChapter: number): number {
  return (x(startChapter) + x(endChapter)) / 2
}
</script>

<template>
  <div>
    <ul class="flex flex-wrap gap-x-5 gap-y-2 text-xs text-highlighted/80">
      <li
        v-for="reviewer in reviewers"
        :key="reviewer"
        class="flex items-center gap-2"
      >
        <span
          class="inline-block h-0.5 w-5"
          :style="{ background: colors[reviewer] }"
        />
        {{ reviewerNames[reviewer] }}
      </li>
      <li class="flex items-center gap-2">
        <span
          class="inline-block h-1 w-5"
          :style="{ background: colors.average }"
        />
        Average
      </li>
    </ul>

    <div class="mt-4 overflow-x-auto">
      <svg
        :viewBox="`0 0 ${width} ${height}`"
        class="block h-auto w-full min-w-[720px]"
        role="img"
        aria-label="Chapter scores from 6 to 10 for Muse, Gemini, Claude, OpenAI, and the average"
      >
        <g
          v-for="part in labeledParts"
          :key="part.name"
        >
          <text
            :x="partCenter(part.startChapter, part.endChapter)"
            :y="16"
            text-anchor="middle"
            fill="#f4efe6"
            font-size="12"
          >{{ part.name }} ({{ part.startChapter }}–{{ part.endChapter }})</text>
          <text
            :x="partCenter(part.startChapter, part.endChapter)"
            :y="32"
            text-anchor="middle"
            fill="#8e8578"
            font-size="11"
          >{{ formatScore(part.average) }}</text>
        </g>

        <g
          v-for="tick in yTicks"
          :key="tick"
        >
          <line
            :x1="pad.left"
            :x2="width - pad.right"
            :y1="y(tick)"
            :y2="y(tick)"
            stroke="rgb(244 239 230 / 12%)"
          />
          <text
            :x="pad.left - 8"
            :y="y(tick) + 4"
            text-anchor="end"
            fill="#8e8578"
            font-size="11"
          >{{ tick }}</text>
        </g>

        <line
          v-for="afterChapter in partDividers"
          :key="afterChapter"
          :x1="x(afterChapter) + bandWidth / 2"
          :x2="x(afterChapter) + bandWidth / 2"
          :y1="pad.top - 8"
          :y2="height - pad.bottom"
          stroke="rgb(244 239 230 / 35%)"
          stroke-dasharray="3 4"
        />

        <rect
          v-if="selectedChapter"
          :x="x(selectedChapter.number) - bandWidth / 2"
          :y="pad.top"
          :width="bandWidth"
          :height="plotHeight"
          fill="rgb(244 239 230 / 6%)"
        />

        <path
          v-for="reviewer in reviewers"
          :key="reviewer"
          :d="linePath(reviewer)"
          fill="none"
          :stroke="colors[reviewer]"
          stroke-width="1.5"
        />
        <path
          :d="linePath('average')"
          fill="none"
          :stroke="colors.average"
          stroke-width="3"
        />

        <g
          v-for="chapter in chapters"
          :key="chapter.number"
        >
          <template
            v-for="reviewer in reviewers"
            :key="reviewer"
          >
            <circle
              v-if="chapter[reviewer] !== null"
              :cx="x(chapter.number)"
              :cy="y(chapter[reviewer] ?? minScore)"
              r="2.5"
              :fill="colors[reviewer]"
            />
          </template>
          <text
            :x="x(chapter.number)"
            :y="height - pad.bottom + 16"
            text-anchor="end"
            fill="#8e8578"
            font-size="9"
            :transform="`rotate(-55 ${x(chapter.number)} ${height - pad.bottom + 16})`"
          >{{ chapter.number }}</text>
          <rect
            :x="x(chapter.number) - bandWidth / 2"
            :y="pad.top"
            :width="bandWidth"
            :height="plotHeight"
            fill="transparent"
            class="cursor-pointer"
            tabindex="0"
            role="button"
            :aria-label="`Chapter ${chapter.number}, ${chapter.title}`"
            @mouseenter="selected = chapter.number"
            @focus="selected = chapter.number"
            @click="select(chapter.number)"
            @keydown.enter.prevent="select(chapter.number)"
            @keydown.space.prevent="select(chapter.number)"
          />
        </g>
      </svg>
    </div>

    <div
      class="mt-4 min-h-24 border border-cream/15 px-4 py-3 text-sm"
      aria-live="polite"
    >
      <template v-if="selectedChapter">
        <p class="font-serif text-lg text-highlighted">
          {{ selectedChapter.number }}. {{ selectedChapter.title }}
        </p>
        <dl class="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-5">
          <div
            v-for="reviewer in reviewers"
            :key="reviewer"
          >
            <dt class="text-xs text-muted">
              {{ reviewerNames[reviewer] }}
            </dt>
            <dd>{{ formatScore(selectedChapter[reviewer]) }}</dd>
          </div>
          <div>
            <dt class="text-xs text-muted">
              Average
            </dt>
            <dd>{{ formatScore(selectedChapter.average) }}</dd>
          </div>
        </dl>
      </template>
      <p
        v-else
        class="text-muted"
      >
        Hover, focus, or tap a chapter to see its four scores, the average, and the title.
      </p>
    </div>
  </div>
</template>
