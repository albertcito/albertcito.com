<script setup lang="ts">
import type { NuxtError } from '#app'
import enRaw from '../i18n/locales/en.json?raw'
import esRaw from '../i18n/locales/es.json?raw'

defineProps<{
  error: NuxtError
}>()

type MissingCopy = {
  eyebrow: string
  heading: string
  body: string
  home: string
  chapters: string
}

const en = JSON.parse(enRaw) as { missing: MissingCopy, footer: { privacy: string } }
const es = JSON.parse(esRaw) as { missing: MissingCopy, footer: { privacy: string } }

const english = missingPageLinks('/missing')
const spanish = missingPageLinks('/es/missing')
const requestPath = useRequestURL().pathname
const title = computed(() => {
  const path = import.meta.client ? window.location.pathname : requestPath
  return isSpanishPath(path) ? es.missing.heading : en.missing.heading
})

const missScript = `(function(){var path=location.pathname;var spanish=path==='/es'||path.indexOf('/es/')===0;document.documentElement.dataset.grownMiss=spanish?'es':'en';document.documentElement.lang=spanish?'es-ES':'en';document.title=spanish?${JSON.stringify(es.missing.heading)}:${JSON.stringify(en.missing.heading)}})()`

useHead({
  title,
  script: [
    {
      key: 'grown-miss',
      innerHTML: missScript,
      tagPosition: 'head'
    }
  ]
})
</script>

<template>
  <RainScreen>
    <div
      data-miss="en"
      class="flex w-full flex-col items-center"
    >
      <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
        {{ en.missing.eyebrow }}
      </p>
      <h1 class="mt-4 font-serif text-5xl leading-tight text-highlighted md:text-6xl">
        {{ en.missing.heading }}
      </h1>
      <p class="mt-4 max-w-md text-sm leading-relaxed text-highlighted/90 md:text-base">
        {{ en.missing.body }}
      </p>
      <SiteRedButton
        class="mt-8"
        :label="en.missing.home"
        :href="english.home"
      />
      <a
        :href="english.chapters"
        class="mt-5 max-w-[90vw] text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        {{ en.missing.chapters }}
      </a>
    </div>
    <div
      data-miss="es"
      class="flex w-full flex-col items-center"
    >
      <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
        {{ es.missing.eyebrow }}
      </p>
      <h1 class="mt-4 font-serif text-5xl leading-tight text-highlighted md:text-6xl">
        {{ es.missing.heading }}
      </h1>
      <p class="mt-4 max-w-md text-sm leading-relaxed text-highlighted/90 md:text-base">
        {{ es.missing.body }}
      </p>
      <SiteRedButton
        class="mt-8"
        :label="es.missing.home"
        :href="spanish.home"
      />
      <a
        :href="spanish.chapters"
        class="mt-5 max-w-[90vw] text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        {{ es.missing.chapters }}
      </a>
    </div>
  </RainScreen>
  <footer class="border-t border-cream/15 px-5 py-8 text-center text-[12px] tracking-wide text-highlighted/65">
    <a
      data-miss="en"
      href="/privacy/"
      class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream"
    >{{ en.footer.privacy }}</a>
    <a
      data-miss="es"
      href="/es/privacy/"
      class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream"
    >{{ es.footer.privacy }}</a>
  </footer>
  <AnalyticsNotice />
</template>

<style>
html:not([data-grown-miss="es"]) [data-miss="es"] {
  display: none;
}

html[data-grown-miss="es"] [data-miss="en"] {
  display: none;
}
</style>
