<script setup lang="ts">
import { retailerFormats, retailerIsLive, retailers } from '~/utils/retailers'
import type { Retailer, RetailerFormat } from '~/utils/retailers'

const { t, locale } = useI18n()
const analytics = useAnalytics()
const language = computed<SampleLocale>(() => locale.value === 'es' ? 'es' : 'en')

const visibleFormats = computed(() => retailerFormats.filter(format => retailersFor(format).length > 0))

function retailersFor(format: RetailerFormat): readonly Retailer[] {
  return retailers.filter(item => item.format === format && item.status !== 'hidden')
}

function onClick(event: MouseEvent, retailer: Retailer) {
  if (!retailerIsLive(retailer)) {
    event.preventDefault()
    return
  }

  const click = getBookClickEvent(language.value, retailer)
  if (!click) {
    return
  }

  analytics.event(click.name, click.params)
}
</script>

<template>
  <section
    :id="launchListId"
    class="scroll-mt-24 border-t border-cream/15 px-5 py-12 md:px-16"
  >
    <div class="mx-auto max-w-3xl text-center">
      <h2 class="font-serif text-3xl text-highlighted md:text-4xl">
        {{ t('book.title') }}
      </h2>
      <p class="mt-3 text-xs text-muted">
        {{ t('book.availability') }}
      </p>
      <p class="mt-2 text-xs text-muted">
        {{ t('book.launch') }}
      </p>
      <div
        v-for="format in visibleFormats"
        :key="format"
        class="mt-8"
      >
        <h3 class="text-[11px] tracking-[0.22em] text-highlighted/55 uppercase">
          {{ t(`book.${format}`) }}
        </h3>
        <ul class="mt-3 flex flex-wrap items-center justify-center gap-3">
          <li
            v-for="retailer in retailersFor(format)"
            :key="`${format}-${retailer.name}`"
          >
            <component
              :is="retailerIsLive(retailer) ? 'a' : 'button'"
              :href="retailerIsLive(retailer) ? retailer.url : undefined"
              :type="retailerIsLive(retailer) ? undefined : 'button'"
              :aria-disabled="retailerIsLive(retailer) ? undefined : true"
              class="inline-flex h-11 w-40 items-center justify-center gap-2 border bg-transparent px-3 text-[13px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream"
              :class="retailerIsLive(retailer)
                ? 'border-cream/70 text-cream hover:bg-cream/10'
                : 'cursor-default border-cream/35 text-cream/55 hover:border-cream/35 hover:bg-transparent hover:text-cream/55'"
              @click="onClick($event, retailer)"
            >
              <UIcon
                v-if="retailer.icon"
                :name="retailer.icon"
                mode="svg"
                class="size-4 shrink-0"
              />
              {{ retailer.name }}
            </component>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
