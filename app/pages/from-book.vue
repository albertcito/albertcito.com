<script setup lang="ts">
const { t, locale } = useI18n()
const destination = computed(() => fromBookDestinationFor(locale.value))

useSeoMeta({
  title: 'Grown',
  robots: 'noindex, nofollow'
})

useHead(() => ({
  script: [
    {
      key: 'from-book-redirect',
      innerHTML: fromBookRedirectScript(destination.value),
      tagPosition: 'bodyClose'
    }
  ],
  noscript: [
    {
      key: 'from-book-refresh',
      innerHTML: `<meta http-equiv="refresh" content="0;url=${destination.value}">`
    }
  ]
}))
</script>

<template>
  <div class="bg-default">
    <main class="flex min-h-dvh items-center justify-center px-5 text-center">
      <a
        :href="destination"
        class="max-w-[90vw] text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        {{ t('continue.link') }}
      </a>
    </main>
    <SiteFooter />
  </div>
</template>
