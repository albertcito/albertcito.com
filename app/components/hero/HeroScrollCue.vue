<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <a
    href="#trailer"
    class="flex flex-col items-center gap-2 text-[10px] tracking-[0.32em] text-highlighted/70 uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
  >
    {{ t('hero.scroll') }}
    <span
      class="block h-8 w-px bg-cream/70 motion-safe:animate-bounce"
      aria-hidden="true"
    />
  </a>
</template>
