<script setup lang="ts">
defineProps<{
  voices: {
    id: string
    index: string
    name: string
  }[]
  active: string
}>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <div
    role="group"
    class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[12px] tracking-[0.18em] uppercase"
  >
    <template
      v-for="(voice, index) in voices"
      :key="voice.id"
    >
      <button
        type="button"
        class="text-[12px] tracking-[0.2em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        :class="active === voice.id ? 'text-highlighted' : 'text-highlighted/45 hover:text-highlighted'"
        :aria-pressed="active === voice.id"
        @click="emit('select', voice.id)"
      >
        <template v-if="active === voice.id">
          [{{ voice.index }}]
        </template>
        <template v-else>
          {{ voice.index }}
        </template>
        {{ voice.name }}
      </button>
      <span
        v-if="index < voices.length - 1"
        aria-hidden="true"
        class="text-highlighted/30"
      >·</span>
    </template>
  </div>
</template>
