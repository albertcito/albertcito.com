<script setup lang="ts">
import { discussionCopyFor } from '~/data/discussionPage'

const { locale } = useI18n()
const copy = computed(() => discussionCopyFor(locale.value))

const detailsEl = ref<HTMLDetailsElement | null>(null)
let detailsWasOpen = false

function parts(text: string) {
  return discussionTextParts(text)
}

function openDetailsForPrint(): void {
  if (!detailsEl.value) {
    return
  }

  detailsWasOpen = detailsEl.value.open
  detailsEl.value.open = true
}

function restoreDetailsAfterPrint(): void {
  if (!detailsEl.value) {
    return
  }

  detailsEl.value.open = detailsWasOpen
}

onMounted(() => {
  window.addEventListener('beforeprint', openDetailsForPrint)
  window.addEventListener('afterprint', restoreDetailsAfterPrint)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeprint', openDetailsForPrint)
  window.removeEventListener('afterprint', restoreDetailsAfterPrint)
})
</script>

<template>
  <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
  <section class="border-t border-cream/15 px-5 py-16 md:px-16 md:py-20 print:border-gray-300 print:py-6 md:print:py-6">
    <div class="mx-auto max-w-3xl">
      <h2 class="font-serif text-3xl text-highlighted md:text-4xl print:text-2xl print:text-black md:print:text-2xl">
        {{ copy.summaryHeading }}
      </h2>
      <details
        ref="detailsEl"
        class="mt-4 print:mt-2"
      >
        <summary class="cursor-pointer font-serif text-lg leading-relaxed text-highlighted/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-xl print:leading-normal print:text-black">
          {{ copy.afterFinishSubtitle }}
        </summary>
        <div class="mt-6 space-y-6 print:mt-3 print:space-y-3">
          <p
            v-for="paragraph in copy.summaryParagraphs"
            :key="paragraph"
            class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl print:leading-normal print:text-black"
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
      </details>
    </div>
  </section>
</template>

<style scoped>
@media print {
  details > :not(summary) {
    display: block !important;
  }
}
</style>
