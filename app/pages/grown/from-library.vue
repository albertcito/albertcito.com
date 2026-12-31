<script setup lang="ts">
definePageMeta({
  i18n: {
    locales: ['en']
  }
})

const destination = '/grown/'

useSeoMeta({
  title: 'Grown',
  robots: 'noindex, nofollow'
})

useHead(() => ({
  script: [
    {
      key: 'from-library-redirect',
      innerHTML: fromBookRedirectScript(destination),
      tagPosition: 'bodyClose'
    }
  ],
  noscript: [
    {
      key: 'from-library-refresh',
      innerHTML: `<meta http-equiv="refresh" content="0;url=${destination}">`
    }
  ]
}))
</script>

<template>
  <div class="bg-default" />
</template>
