<script setup lang="ts">
const head = useLocaleHead({
  dir: true,
  seo: true
})

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs?.lang,
    dir: head.value.htmlAttrs?.dir
  },
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ...(head.value.link ?? [])
  ],
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ...(head.value.meta ?? [])
  ]
}))
</script>

<template>
  <UApp>
    <NuxtPage />
    <AnalyticsNotice />
  </UApp>
</template>
