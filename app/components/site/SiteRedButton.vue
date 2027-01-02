<script setup lang="ts">
const props = withDefaults(defineProps<{
  label: string
  href?: string
  download?: string
  appearance?: 'solid' | 'ghost'
  fill?: boolean
}>(), {
  appearance: 'solid',
  fill: false
})

const emit = defineEmits<{
  click: []
}>()

const classes = computed(() => {
  const width = props.fill
    ? 'w-full'
    : 'w-full max-w-[90vw] sm:w-auto'
  const shared = `inline-flex ${width} items-center justify-center rounded-sm px-4 text-center text-[11px] font-medium tracking-[0.16em] uppercase focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream print:shadow-none print:text-black`
  if (props.appearance === 'ghost') {
    return `${shared} border border-cream/70 bg-transparent py-2 text-cream hover:bg-cream/10 print:border-gray-300 print:bg-white print:text-black`
  }

  return `${shared} bg-primary py-2.5 text-cream hover:bg-primary/90 print:bg-white print:text-black`
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :download="href ? download : undefined"
    :type="href ? undefined : 'button'"
    :class="classes"
    @click="emit('click')"
  >
    {{ label }}
  </component>
</template>
