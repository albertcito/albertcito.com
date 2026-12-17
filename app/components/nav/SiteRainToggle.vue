<script setup lang="ts">
const { t } = useI18n()
const { enabled, toggle } = useAmbientRain()
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
    :class="enabled ? 'text-highlighted' : 'text-highlighted/75 hover:text-highlighted'"
    :aria-pressed="enabled"
    :aria-label="enabled ? t('rain.on') : t('rain.off')"
    @click="toggle"
  >
    <svg
      viewBox="0 0 24 24"
      class="size-3.5"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M3 9.5h3.2L11 5v14l-4.8-4.5H3z"
      />
      <path
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        d="M15.5 9.2a4 4 0 0 1 0 5.6"
      />
      <path
        v-if="enabled"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        d="M18.2 7a7 7 0 0 1 0 10"
      />
    </svg>
    <span>{{ t('rain.label') }}</span>
  </button>
</template>
