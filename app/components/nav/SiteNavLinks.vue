<script setup lang="ts">
const { t } = useI18n()

const links = computed(() => [
  { href: '#overview', label: t('nav.overview') },
  { href: '#sample', label: t('nav.sample') },
  { href: '#voices', label: t('nav.voices') },
  { href: '#about', label: t('nav.about') }
])

const emit = defineEmits<{
  navigate: []
}>()
</script>

<template>
  <ul class="gap-x-5 gap-y-3">
    <li
      v-for="link in links"
      :key="link.href"
    >
      <a
        :href="link.href"
        class="text-[11px] tracking-[0.2em] text-highlighted/75 uppercase hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
        @click="emit('navigate')"
      >
        {{ link.label }}
      </a>
    </li>
  </ul>
</template>
