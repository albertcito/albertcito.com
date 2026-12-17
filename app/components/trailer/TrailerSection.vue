<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section
    id="trailer"
    class="scroll-mt-24"
  >
    <img
      src="/images/trailer.webp"
      :alt="t('trailer.imageAlt')"
      width="2400"
      height="800"
      loading="lazy"
      decoding="async"
      class="aspect-[2.2/1] w-full object-cover object-center md:aspect-[2.6/1] lg:aspect-3/1"
    >
  </section>
</template>
