<script setup lang="ts">
const { t, tm, rt } = useI18n()
const paragraphs = computed(() => (tm('premise.paragraphs') as string[]).map(paragraph => rt(paragraph)))
</script>

<template>
  <section
    id="story"
    class="border-b border-cream/15 px-5 py-16 md:px-16 md:py-20"
  >
    <div class="mx-auto max-w-6xl min-[900px]:grid min-[900px]:grid-cols-[1fr_2fr] min-[900px]:grid-rows-[1fr_auto_auto_1fr] min-[900px]:gap-x-16">
      <p class="text-center text-[11px] tracking-[0.28em] text-highlighted/70 uppercase min-[900px]:col-start-1 min-[900px]:row-start-2">
        {{ t('premise.eyebrow') }}
      </p>
      <p class="mt-7 border-l border-primary pl-4 font-serif text-[15px] leading-[1.55] text-highlighted/65 italic min-[900px]:col-start-1 min-[900px]:row-start-3 min-[900px]:border-l-0 min-[900px]:pl-0 min-[900px]:text-center min-[900px]:text-base">
        {{ t('premise.positioning') }}
      </p>
      <div class="mt-6 space-y-6 min-[900px]:col-start-2 min-[900px]:row-span-4 min-[900px]:row-start-1 min-[900px]:mt-0 min-[900px]:max-w-[62ch] min-[900px]:self-center">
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
