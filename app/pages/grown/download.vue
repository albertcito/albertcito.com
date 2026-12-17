<script setup lang="ts">
const { t, locale } = useI18n()

const analytics = useAnalytics()
const language = computed<SampleLocale>(() => locale.value === 'es' ? 'es' : 'en')
const pdf = computed(() => samplePdfs[language.value])
const epub = computed(() => sampleEpubs[language.value])
const home = computed(() => missingPageLinks(locale.value === 'es' ? '/es/grown/' : '/grown/').home)

useSeoMeta({
  title: () => t('download.metaTitle'),
  robots: 'noindex, nofollow'
})

function onDownloadClick(fileType: SampleFileType) {
  const download = sampleDownloadEvent(language.value, fileType)
  analytics.event(download.name, download.params)
}
</script>

<template>
  <div>
    <RainScreen>
      <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
        {{ t('download.eyebrow') }}
      </p>
      <h1 class="mt-4 font-serif text-5xl leading-tight text-highlighted md:text-6xl">
        {{ t('download.heading') }}
      </h1>
      <p class="mt-4 max-w-md text-sm leading-relaxed text-highlighted/90 md:text-base">
        {{ t('download.body') }}
      </p>
      <div class="mt-8 grid w-full max-w-[90vw] grid-cols-1 gap-3 sm:w-fit">
        <SiteRedButton
          fill
          :label="t('download.button')"
          :href="pdf.available ? pdf.href : undefined"
          :download="pdf.available ? pdf.filename : undefined"
          @click="onDownloadClick('pdf')"
        />
        <SiteRedButton
          fill
          appearance="ghost"
          :label="t('download.epub')"
          :href="epub.available ? epub.href : undefined"
          :download="epub.available ? epub.filename : undefined"
          @click="onDownloadClick('epub')"
        />
      </div>
      <a
        :href="home"
        class="mt-5 max-w-[90vw] text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        {{ t('download.back') }}
      </a>
      <p class="mt-8 max-w-sm text-xs leading-relaxed text-highlighted/65">
        {{ t('download.note') }}
      </p>
    </RainScreen>
    <SiteFooter />
  </div>
</template>
