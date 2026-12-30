<script setup lang="ts">
import { discussionCopyFor, discussionEmail } from '~/data/discussionPage'

const { locale } = useI18n()
const copy = computed(() => discussionCopyFor(locale.value))

useDiscussionSeo()

function parts(text: string) {
  return discussionTextParts(text)
}

function askParts(text: string) {
  return discussionEmailParts(text, discussionEmail)
}
</script>

<template>
  <div class="bg-default text-default">
    <header class="border-b border-cream/10 px-5 py-4 md:px-16">
      <div class="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <a
          :href="copy.home"
          class="text-[11px] tracking-[0.18em] text-highlighted uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        >
          albertcito.com
        </a>
        <SiteLangSwitch />
      </div>
    </header>

    <main>
      <section class="px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
            {{ copy.eyebrow }}
          </p>
          <h1 class="mt-4 font-serif text-5xl leading-none text-highlighted md:text-7xl">
            {{ copy.title }}
          </h1>
          <p class="mt-4 max-w-2xl font-serif text-xl text-highlighted/90 italic md:text-2xl">
            {{ copy.subtitle }}
          </p>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.kitHeading }}
          </h2>
          <div class="mt-6 space-y-6">
            <p
              v-for="paragraph in copy.kitParagraphs"
              :key="paragraph"
              class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
            >
              {{ paragraph }}
            </p>
          </div>
          <ul class="mt-8 space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base">
            <li
              v-for="item in copy.kitItems"
              :key="item.label"
            >
              <span class="font-medium text-highlighted">{{ item.label }}:</span>
              {{ ' ' }}
              <template
                v-for="(part, index) in parts(item.text)"
                :key="`${item.label}-${index}`"
              >
                <em v-if="part.italic">{{ part.text }}</em>
                <template v-else>
                  {{ part.text }}
                </template>
              </template>
            </li>
          </ul>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.questionsHeading }}
          </h2>
          <p class="mt-4 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
            {{ copy.questionsIntro }}
          </p>
          <ul class="mt-6 space-y-3">
            <li
              v-for="item in copy.downloads"
              :key="item.href"
            >
              <a
                :href="item.href"
                :target="item.external ? '_blank' : undefined"
                :rel="item.external ? 'noopener' : undefined"
                class="text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream md:text-base"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.summaryHeading }}
          </h2>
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
          </div>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl border-l border-primary py-1 pl-5">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.leaderHeading }}
          </h2>
          <ul class="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-highlighted/90 md:text-base">
            <li
              v-for="item in copy.leaderItems"
              :key="item"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl space-y-6">
          <p
            v-for="paragraph in copy.askParagraphs"
            :key="paragraph"
            class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
          >
            <template
              v-for="(part, index) in parts(askParts(paragraph).before)"
              :key="`before-${index}`"
            >
              <em v-if="part.italic">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
            <a
              v-if="askParts(paragraph).email"
              :href="`mailto:${discussionEmail}`"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
            >{{ discussionEmail }}</a>{{ askParts(paragraph).after }}
          </p>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
