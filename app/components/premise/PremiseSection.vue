<script setup lang="ts">
const { t, tm, rt } = useI18n()
const paragraphs = computed(() => (tm('premise.paragraphs') as string[]).map(paragraph => rt(paragraph)))
</script>

<template>
  <section
    id="story"
    class="border-b border-cream/15 px-5 py-16 md:px-16 md:py-20"
  >
    <div class="mx-auto max-w-6xl min-[900px]:grid min-[900px]:grid-cols-[1fr_2fr] min-[900px]:items-center min-[900px]:gap-16">
      <div>
        <p class="text-center text-[11px] tracking-[0.28em] text-highlighted/70 uppercase">
          {{ t('premise.eyebrow') }}
        </p>
      </div>
      <div class="mt-6 space-y-6 min-[900px]:mt-0 min-[900px]:max-w-[62ch]">
        <p
          v-for="paragraph in paragraphs"
          :key="paragraph"
          class="font-serif text-lg leading-relaxed text-highlighted/90 md:text-xl"
        >
          {{ paragraph }}
        </p>
      </div>
    </div>
  </section>
</template>
