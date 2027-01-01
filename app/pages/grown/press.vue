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

function parts(text: string) {
  return pressTextParts(text)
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
          <h1 class="font-serif text-5xl leading-none text-highlighted md:text-7xl">
            {{ copy.title }}
          </h1>
          <p class="mt-4 max-w-2xl font-serif text-xl text-highlighted/90 italic md:text-2xl">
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
          <div class="mt-8">
            <SiteRedButton
              :href="pressKitHref"
              :download="pressKitFileName"
              :label="copy.downloadLabel"
            />
            <p class="mt-4 max-w-2xl text-sm leading-relaxed text-highlighted/80 md:text-base">
              {{ copy.downloadNote }}
            </p>
          </div>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-12">
          <img
            :src="copy.coverSrc"
            :alt="copy.coverAlt"
            :width="copy.coverWidth"
            :height="copy.coverHeight"
            class="h-auto w-full max-w-[14rem] border border-cream/15 md:sticky md:top-8 md:max-w-none"
          >
          <div>
            <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
              {{ copy.bookHeading }}
            </h2>
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 italic md:text-xl">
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
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
              {{ copy.bookDescription }}
            </p>
            <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 italic md:text-xl">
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
            <table class="mt-8 w-full text-left text-sm leading-relaxed md:text-base">
              <tbody>
                <tr
                  v-for="fact in copy.facts"
                  :key="fact.label"
                  class="border-t border-cream/15 align-top"
                >
                  <th
                    v-if="fact.value"
                    scope="row"
                    class="w-[38%] py-3 pr-4 font-medium text-highlighted/70"
                  >
                    {{ fact.label }}
                  </th>
                  <td
                    v-if="fact.value"
                    class="py-3 text-highlighted"
                  >
                    <a
                      v-if="fact.href"
                      :href="fact.href"
                      class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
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
                    class="py-3 text-highlighted"
                  >
                    {{ fact.label }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <GrownDifferenceSection />

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.authorHeading }}
          </h2>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
            <template
              v-for="(part, index) in parts(copy.authorBio)"
              :key="`author-${index}`"
            >
              <em v-if="part.italic">{{ part.text }}</em>
              <template v-else>
                {{ part.text }}
              </template>
            </template>
          </p>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.topicsHeading }}
          </h2>
          <ul class="mt-6 space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base">
            <li
              v-for="topic in copy.topics"
              :key="topic.title"
            >
              <strong class="font-medium text-highlighted">{{ topic.title }}</strong>
              {{ ' — ' }}
              {{ topic.text }}
            </li>
          </ul>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.questionsHeading }}
          </h2>
          <ol class="mt-6 list-decimal space-y-4 pl-5 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
            <li
              v-for="question in copy.questions"
              :key="question"
            >
              {{ question }}
            </li>
          </ol>
        </div>
      </section>

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.spoilerHeading }}
          </h2>
          <details class="mt-4">
            <summary class="cursor-pointer font-serif text-lg leading-relaxed text-highlighted/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-xl">
              {{ copy.spoilerSubtitle }}
            </summary>
            <div
              class="mt-6"
              data-nosnippet
            >
              <ul class="space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base">
                <li
                  v-for="topic in copy.spoilerTopics"
                  :key="topic.title"
                >
                  <strong class="font-medium text-highlighted">{{ topic.title }}</strong>
                  {{ ' — ' }}
                  {{ topic.text }}
                </li>
              </ul>
              <ol class="mt-6 list-decimal space-y-4 pl-5 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
                <li
                  v-for="question in copy.spoilerQuestions"
                  :key="question"
                >
                  {{ question }}
                </li>
              </ol>
            </div>
          </details>
        </div>
      </section>

      <section
        v-if="pressCoverage.length > 0"
        class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20"
      >
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.coverageHeading }}
          </h2>
          <ul class="mt-6 space-y-4 text-sm leading-relaxed text-highlighted/90 md:text-base">
            <li
              v-for="item in pressCoverage"
              :key="item.link"
            >
              <a
                :href="item.link"
                class="text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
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

      <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20">
        <div class="mx-auto max-w-3xl">
          <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
            {{ copy.contactHeading }}
          </h2>
          <p class="mt-6 font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
            {{ copy.contactBefore }}<a
              :href="`mailto:${pressEmail}`"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
            >{{ pressEmail }}</a>
          </p>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
