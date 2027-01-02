<script setup lang="ts">
import { authorBioParts } from '~/data/authorBio'

const { locale } = useI18n()
const parts = computed(() => authorBioParts(locale.value))
</script>

<template>
  <template
    v-for="(part, index) in parts"
    :key="index"
  >
    <em v-if="part.kind === 'book'">{{ part.text }}</em>
    <a
      v-else-if="part.kind === 'link'"
      :href="part.href"
      class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream print:text-black print:decoration-black"
    >{{ part.text }}</a>
    <template v-else>
      {{ part.text }}
    </template>
  </template>
</template>
