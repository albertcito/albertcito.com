<script setup lang="ts">
import { book } from '~/data/book'

const { t, locale } = useI18n()
const genre = computed(() => (locale.value === 'es' ? t('hero.genre') : book.genre))
</script>

<template>
  <section
    id="overview"
    class="relative min-h-dvh"
  >
    <img
      src="/images/hero.webp"
      :alt="t('hero.imageAlt')"
      width="2048"
      height="1152"
      fetchpriority="high"
      class="absolute inset-0 size-full object-cover object-[center_22%] -scale-x-100"
    >
    <div
      class="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgb(7_11_20/0.08)_42%,rgb(7_11_20/0.94)_100%)] md:bg-[linear-gradient(90deg,rgb(7_11_20/0.9)_0%,rgb(7_11_20/0.45)_36%,transparent_70%)]"
      aria-hidden="true"
    />
    <div class="relative flex min-h-dvh flex-col justify-end px-5 pt-32 pb-24 md:justify-center md:px-16 md:pt-28 md:pb-20">
      <div class="max-w-xl">
        <p class="text-[11px] tracking-[0.32em] text-highlighted/80 uppercase">
          {{ t('hero.kicker') }}
        </p>
        <h1 class="mt-3 font-serif text-7xl leading-none font-medium tracking-wide text-highlighted uppercase md:text-9xl">
          {{ t('hero.title') }}
        </h1>
        <p class="mt-4 max-w-md font-serif text-xl text-highlighted/90 italic md:text-2xl">
          {{ t('hero.tagline') }}
        </p>
        <p class="mt-4 max-w-md text-[11px] tracking-[0.22em] text-highlighted/75 uppercase">
          {{ genre }}
        </p>
        <HeroActions class="mt-8" />
      </div>
    </div>
    <HeroScrollCue class="absolute inset-x-0 bottom-5" />
  </section>
</template>
