<script setup lang="ts">
const { t, locale } = useI18n()
const destination = computed(() => continueDestinationFor(locale.value))

useSeoMeta({
  title: 'Grown',
  robots: 'noindex'
})

useHead(() => ({
  script: [
    {
      key: 'continue-redirect',
      innerHTML: continueRedirectScript(destination.value),
      tagPosition: 'bodyClose'
    }
  ]
}))
</script>

<template>
  <div class="bg-default">
    <main class="flex min-h-dvh items-center justify-center px-5 text-center">
      <a
        data-continue
        :href="destination"
        class="max-w-[90vw] text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        {{ t('continue.link') }}
      </a>
    </main>
    <SiteFooter />
  </div>
</template>
