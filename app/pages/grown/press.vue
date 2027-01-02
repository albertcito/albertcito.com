<script setup lang="ts">
import {
  pressCopyFor,
  pressCoverage,
  pressEmail,
  pressKitFileName,
  pressKitHref
} from '~/data/pressPage'
import { pressTextParts } from '~/utils/pressText'

const { locale } = useI18n()
const copy = computed(() => pressCopyFor(locale.value))

usePressSeo()

useHead({
  htmlAttrs: {
    class: 'print:bg-white print:text-black'
  },
  bodyAttrs: {
    class: 'print:bg-white print:text-black'
  }
})

function parts(text: string) {
  return pressTextParts(text)
}

function grownTitleParts(text: string) {
  return text.split(/(Grown)/).filter(part => part.length > 0).map(part => ({
    book: part === 'Grown',
    text: part
  }))
}
</script>

<template>
  <div class="bg-default text-default print:bg-white print:text-black print:shadow-none">
    <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
    <header class="border-b border-cream/10 px-5 py-4 md:px-16 print:hidden print:border-gray-300">
      <div class="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <a
          :href="copy.home"
          class="text-[11px] tracking-[0.18em] text-highlighted uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream print:text-black"
        >
          albertcito.com
        </a>
        <SiteLangSwitch />
      </div>
    </header>

    <main>
      <section class="px-5 py-16 md:px-16 md:py-20 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h1 class="font-serif text-5xl leading-none text-highlighted md:text-7xl print:text-4xl print:text-black md:print:text-4xl">
            {{ copy.title }}
          </h1>
          <p class="mt-4 max-w-2xl font-serif text-xl text-highlighted/90 italic md:text-2xl print:mt-2 print:text-lg print:leading-normal print:text-black md:print:text-lg">
            <template
              v-for="(part, index) in parts(copy.intro)"
              :key="`intro-${index}`"
            >
              <em v-if="part.italic">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
          <div class="mt-8 print:hidden">
            <SiteRedButton
              :href="pressKitHref"
              :download="pressKitFileName"
              :label="copy.downloadLabel"
            />
            <p class="mt-4 max-w-2xl text-sm leading-relaxed text-highlighted/80 md:text-base print:text-black">
              {{ copy.downloadNote }}
            </p>
          </div>
        </div>
      </section>

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12 print:grid-cols-1">
          <!-- eslint-disable better-tailwindcss/no-restricted-classes -->
          <img
            :src="copy.coverSrc"
            :alt="copy.coverAlt"
            :width="copy.coverWidth"
            :height="copy.coverHeight"
            class="h-auto w-full max-w-[14rem] border border-cream/15 md:sticky md:top-8 md:max-w-none print:hidden print:border-gray-300 print:shadow-none"
          >
          <!-- eslint-enable better-tailwindcss/no-restricted-classes -->
          <div>
            <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
              {{ copy.bookHeading }}
            </h2>
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 italic md:text-xl print:mt-3 print:leading-normal print:text-black">
              <template
                v-for="(part, index) in parts(copy.bookTagline)"
                :key="`tagline-${index}`"
              >
                <em v-if="part.italic">{{ part.text }}</em>
                <template v-else>
                  {{ part.text }}
                </template>
              </template>
            </p>
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:leading-normal print:text-black">
              {{ copy.bookDescription }}
            </p>
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 italic md:text-xl print:mt-3 print:leading-normal print:text-black">
              <template
                v-for="(part, index) in parts(copy.bookOrigin)"
                :key="`origin-${index}`"
              >
                <em v-if="part.italic">{{ part.text }}</em>
                <template v-else>
                  {{ part.text }}
                </template>
              </template>
            </p>
            <table class="mt-8 w-full text-left text-sm leading-relaxed md:text-base print:mt-4 print:leading-normal">
              <tbody>
                <!-- eslint-disable better-tailwindcss/no-restricted-classes -->
                <tr
                  v-for="fact in copy.facts"
                  :key="fact.label"
                  class="border-t border-cream/15 align-top print:border-gray-300"
                >
                  <th
                    v-if="fact.value"
                    scope="row"
                    class="w-[38%] py-3 pr-4 font-medium text-highlighted/70 print:py-1.5 print:text-black"
                  >
                    {{ fact.label }}
                  </th>
                  <td
                    v-if="fact.value"
                    class="py-3 text-highlighted print:py-1.5 print:text-black"
                  >
                    <a
                      v-if="fact.href"
                      :href="fact.href"
                      class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
                    >{{ fact.value }}</a>
                    <template v-else>
                      <template
                        v-for="(part, index) in parts(fact.value)"
                        :key="`${fact.label}-${index}`"
                      >
                        <em v-if="part.italic">{{ part.text }}</em>
                        <template v-else>
                          {{ part.text }}
                        </template>
                      </template>
                    </template>
                  </td>
                  <td
                    v-else
                    colspan="2"
                    class="py-3 text-highlighted print:py-1.5 print:text-black"
                  >
                    {{ fact.label }}
                  </td>
                </tr>
                <!-- eslint-enable better-tailwindcss/no-restricted-classes -->
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <GrownDifferenceSection />

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.authorHeading }}
          </h2>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:leading-normal print:text-black">
            <template
              v-for="(part, index) in grownTitleParts(copy.authorBio)"
              :key="`author-${index}`"
            >
              <em v-if="part.book">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
        </div>
      </section>

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.topicsHeading }}
          </h2>
          <ul class="mt-6 space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base print:mt-3 print:space-y-2 print:leading-normal print:text-black">
            <li
              v-for="topic in copy.topics"
              :key="topic.title"
            >
              <strong class="font-medium text-highlighted print:text-black">{{ topic.title }}</strong>
              {{ ' — ' }}
              {{ topic.text }}
            </li>
          </ul>
        </div>
      </section>

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.questionsHeading }}
          </h2>
          <ol class="mt-6 list-decimal space-y-4 pl-5 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:space-y-2 print:leading-normal print:text-black">
            <li
              v-for="question in copy.questions"
              :key="question"
            >
              {{ question }}
            </li>
          </ol>
        </div>
      </section>

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.finishedBookHeading }}
          </h2>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:leading-normal print:text-black">
            {{ copy.finishedBookBefore }}<a
              :href="copy.finishedBookHref"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
            >{{ copy.finishedBookLabel }}</a>
          </p>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:leading-normal print:text-black">
            {{ copy.sampleBefore }}<a
              :href="copy.sampleHref"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
            >{{ copy.sampleLabel }}</a>
          </p>
        </div>
      </section>

      <!-- eslint-disable better-tailwindcss/no-restricted-classes -->
      <section
        v-if="pressCoverage.length > 0"
        class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6"
      >
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.coverageHeading }}
          </h2>
          <ul class="mt-6 space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base print:mt-3 print:space-y-2 print:leading-normal print:text-black">
            <li
              v-for="item in pressCoverage"
              :key="item.link"
            >
              <a
                :href="item.link"
                class="text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
              >
                {{ item.title }}
              </a>
              {{ ' · ' }}
              {{ item.outlet }}
              {{ ' · ' }}
              {{ item.date }}
            </li>
          </ul>
        </div>
      </section>
      <!-- eslint-enable better-tailwindcss/no-restricted-classes -->

      <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
            {{ copy.contactHeading }}
          </h2>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:mt-3 print:leading-normal print:text-black">
            {{ copy.contactBefore }}<a
              :href="`mailto:${pressEmail}`"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
            >{{ pressEmail }}</a>
          </p>
        </div>
      </section>
    </main>
    <SiteFooter class="print:hidden" />
  </div>
</template>
