<script setup lang="ts">
import enRaw from '../../../i18n/locales/en.json?raw'
import esRaw from '../../../i18n/locales/es.json?raw'

type AnalyticsCopy = {
  text: string
  more: string
  accept: string
  decline: string
}

const en = (JSON.parse(enRaw) as { analytics: AnalyticsCopy }).analytics
const es = (JSON.parse(esRaw) as { analytics: AnalyticsCopy }).analytics
const analytics = useAnalytics()
const visible = ref(false)
const language = ref<'en' | 'es'>('en')
const copy = computed(() => language.value === 'es' ? es : en)
const privacyHref = computed(() => language.value === 'es' ? '/es/privacy/' : '/privacy/')

onMounted(() => {
  language.value = isSpanishPath(window.location.pathname) ? 'es' : 'en'
  visible.value = readAnalyticsConsent(localStorage) === null
  document.documentElement.classList.toggle('analytics-open', visible.value)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('analytics-open')
})

function accept() {
  visible.value = false
  document.documentElement.classList.remove('analytics-open')
  analytics.accept()
}

function decline() {
  visible.value = false
  document.documentElement.classList.remove('analytics-open')
  analytics.decline()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      role="region"
      aria-labelledby="analytics-notice-text"
      class="pointer-events-none fixed bottom-3 left-3 z-50 w-[calc(100%-24px)] pb-[env(safe-area-inset-bottom)] sm:w-[520px]"
    >
      <div class="pointer-events-auto flex flex-wrap items-center gap-x-3 gap-y-2 border border-cream/15 bg-muted px-3 py-2.5 sm:flex-nowrap">
        <p
          id="analytics-notice-text"
          class="text-[13px] leading-snug text-highlighted sm:text-sm"
        >
          {{ copy.text }}
          <a
            :href="privacyHref"
            class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
          >{{ copy.more }}</a>
        </p>
        <div class="flex shrink-0 items-center gap-3">
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-sm bg-primary px-2.5 py-1 text-[13px] font-medium text-cream hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream sm:text-sm"
            @click="accept"
          >
            {{ copy.accept }}
          </button>
          <button
            type="button"
            class="text-[13px] text-highlighted/80 underline decoration-cream/40 underline-offset-4 hover:text-highlighted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream sm:text-sm"
            @click="decline"
          >
            {{ copy.decline }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
html.analytics-open body {
  padding-bottom: calc(4.25rem + env(safe-area-inset-bottom));
}

html.analytics-open main {
  min-height: calc(100dvh - 4.25rem - env(safe-area-inset-bottom));
}

@media (min-width: 640px) {
  html.analytics-open body {
    padding-bottom: 3.5rem;
  }

  html.analytics-open main {
    min-height: calc(100dvh - 3.5rem);
  }
}
</style>
