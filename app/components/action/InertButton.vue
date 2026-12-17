<script setup lang="ts">
const props = withDefaults(defineProps<{
  label: string
  href?: string
  appearance?: 'solid' | 'ghost' | 'play'
  arrow?: boolean
}>(), {
  appearance: 'solid',
  arrow: false
})

// A control with no href stays inert. Linked controls go to their href.
function onClick(event: MouseEvent) {
  if (!props.href) {
    event.preventDefault()
  }
}

const classes = computed(() => {
  if (props.appearance === 'play') {
    return 'relative inline-flex aspect-square w-[clamp(3.25rem,14vw,5rem)] items-center justify-center rounded-full border border-cream/80 bg-[#070b14]/60 text-cream backdrop-blur-md transition-colors hover:bg-[#070b14]/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream'
  }

  const shared = 'inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream'

  if (props.appearance === 'ghost') {
    return `${shared} border border-cream/70 bg-transparent text-highlighted hover:bg-cream/10`
  }

  return `${shared} bg-primary text-cream hover:bg-primary/90`
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :class="classes"
    :aria-label="appearance === 'play' ? label : undefined"
    @click="onClick"
  >
    <svg
      v-if="appearance === 'play'"
      viewBox="0 0 24 24"
      class="pointer-events-none absolute top-1/2 left-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 fill-current"
      aria-hidden="true"
    >
      <path d="M9 7v10l9-5z" />
    </svg>
    <template v-else>
      {{ label }}
      <span
        v-if="arrow"
        aria-hidden="true"
      >→</span>
    </template>
  </component>
</template>
