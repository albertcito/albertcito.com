<script setup lang="ts">
import { authorBioFor } from '~/data/authorBio'

const { t, locale } = useI18n()

type TextPart = {
  book: boolean
  text: string
}

function bookTitleParts(text: string): TextPart[] {
  return text.split(/(Grown)/).filter(part => part.length > 0).map(part => ({
    book: part === 'Grown',
    text: part
  }))
}

const idea = computed(() => bookTitleParts(t('about.body')))
const author = computed(() => bookTitleParts(authorBioFor(locale.value)))
</script>

<template>
  <section
    id="about"
    class="border-t border-cream/15 px-5 py-12 md:px-16"
  >
    <div class="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-2 md:gap-16">
      <div>
        <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
          {{ t('about.title') }}
        </h2>
        <p class="mt-4 text-sm leading-relaxed text-muted md:text-base">
          <template
            v-for="(part, index) in idea"
            :key="index"
          >
            <em v-if="part.book">{{ part.text }}</em>
            <template v-else>
              {{ part.text }}
            </template>
          </template>
        </p>
      </div>
      <div>
        <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
          {{ t('about.authorTitle') }}
        </h2>
        <p class="mt-4 text-sm leading-relaxed text-muted md:text-base">
          <template
            v-for="(part, index) in author"
            :key="index"
          >
            <em v-if="part.book">{{ part.text }}</em>
            <template v-else>
              {{ part.text }}
            </template>
          </template>
        </p>
      </div>
    </div>
  </section>
</template>
