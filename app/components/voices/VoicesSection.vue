<script setup lang="ts">
const { t } = useI18n()

const voiceIds = ['owen', 'macrina', 'maria'] as const
type VoiceId = typeof voiceIds[number]

const active = ref<VoiceId>('owen')
const quoteBlock = ref<HTMLElement | null>(null)

const voices = computed(() => voiceIds.map(id => ({
  id,
  index: t(`voices.items.${id}.index`),
  name: t(`voices.items.${id}.name`)
})))

const quote = computed(() => t(`voices.items.${active.value}.quote`))
const name = computed(() => t(`voices.items.${active.value}.name`))

function select(id: string): void {
  if (!voiceIds.includes(id as VoiceId)) {
    return
  }

  active.value = id as VoiceId
  nextTick(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    quoteBlock.value?.scrollIntoView({ behavior, block: 'center' })
  })
}
</script>

<template>
  <section
    id="voices"
    class="scroll-mt-24 px-5 pt-20 pb-8 md:px-16 md:pt-24 md:pb-10"
  >
    <div class="mx-auto max-w-4xl text-center">
      <p class="text-[11px] tracking-[0.28em] text-highlighted/70 uppercase">
        {{ t('voices.kicker') }}
      </p>
      <p class="mt-2 text-[11px] tracking-[0.22em] text-highlighted/45 uppercase">
        {{ t('voices.label') }}
      </p>
      <div
        ref="quoteBlock"
        class="scroll-mt-24"
      >
        <blockquote class="mt-10">
          <p class="mx-auto max-w-3xl font-serif text-[1.7rem] leading-tight whitespace-pre-line text-highlighted md:text-5xl lg:text-6xl">
            “{{ quote }}”
          </p>
        </blockquote>
        <p class="mt-8 text-[12px] tracking-[0.22em] text-highlighted/70 uppercase">
          — {{ name }}
        </p>
      </div>
      <VoiceSelector
        class="mt-8"
        :voices="voices"
        :active="active"
        @select="select"
      />
    </div>
  </section>
</template>
