<script setup lang="ts">
import { discussionCopyFor } from '~/data/discussionPage'

const { locale } = useI18n()
const copy = computed(() => discussionCopyFor(locale.value))

function parts(text: string) {
  return discussionTextParts(text)
}
</script>

<template>
  <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
    <div class="mx-auto max-w-3xl">
      <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
        {{ copy.summaryHeading }}
      </h2>
      <details class="mt-4">
        <summary class="cursor-pointer font-serif text-lg leading-relaxed text-highlighted/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-xl">
          {{ copy.afterFinishSubtitle }}
        </summary>
        <div class="mt-6 space-y-6">
          <p
            v-for="paragraph in copy.summaryParagraphs"
            :key="paragraph"
            class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
          >
            <template
              v-for="(part, index) in parts(paragraph)"
              :key="`${paragraph.slice(0, 24)}-${index}`"
            >
              <em v-if="part.italic">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
          <p
            class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
            data-nosnippet
          >
            <template
              v-for="(part, index) in parts(copy.afterFinishParagraph)"
              :key="`after-finish-${index}`"
            >
              <em v-if="part.italic">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
        </div>
      </details>
    </div>
  </section>
</template>
