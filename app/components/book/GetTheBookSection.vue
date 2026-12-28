<script setup lang="ts">
import { retailerFormats, retailerIsLive, retailers } from '~/utils/retailers'
import type { Retailer, RetailerFormat } from '~/utils/retailers'

const { t, locale } = useI18n()
const directHref = computed(() => directSalesHref(locale.value))

const visibleFormats = computed(() => retailerFormats.filter(format => retailersFor(format).length > 0))

function retailersFor(format: RetailerFormat): readonly Retailer[] {
  return retailers.filter(item => item.format === format && item.status !== 'hidden')
}

function onClick(event: MouseEvent, retailer: Retailer) {
  if (!retailerIsLive(retailer)) {
    event.preventDefault()
  }
}
</script>

<template>
  <section
    :id="launchListId"
    class="border-t border-cream/15 px-5 py-12 md:px-16"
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
        <div
          v-if="format === 'paperback' && directHref"
          class="mt-3 flex flex-col items-center pb-3"
        >
          <a
            :href="directHref"
            target="_blank"
            rel="noopener"
            class="inline-flex max-w-full items-center justify-center rounded-sm bg-primary px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.16em] text-cream uppercase hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream"
          >
            {{ t('book.buyDirect') }}
          </a>
          <p class="mt-1 text-center text-xs leading-relaxed text-muted">
            {{ t('book.buyDirectNote') }}
          </p>
        </div>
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
