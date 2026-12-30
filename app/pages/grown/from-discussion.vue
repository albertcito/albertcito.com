<script setup lang="ts">
import { discussionDestinationFor } from '~/data/discussionPage'

const { locale } = useI18n()
const destination = computed(() => discussionDestinationFor(locale.value))

useSeoMeta({
  title: 'Grown',
  robots: 'noindex, nofollow'
})

useHead(() => ({
  script: [
    {
      key: 'from-discussion-redirect',
      innerHTML: fromBookRedirectScript(destination.value),
      tagPosition: 'bodyClose'
    }
  ],
  noscript: [
    {
      key: 'from-discussion-refresh',
      innerHTML: `<meta http-equiv="refresh" content="0;url=${destination.value}">`
    }
  ]
}))
</script>

<template>
  <div class="bg-default" />
</template>
