<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="border-b border-cream/15 px-5 py-16 md:px-16 md:py-20">
    <p class="mx-auto max-w-lg text-center font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl">
      {{ t('premise.text') }}
    </p>
  </section>
</template>
