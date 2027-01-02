<script setup lang="ts">
const { t, locale, locales } = useI18n()
const route = useRoute()
const switchLocalePath = useSwitchLocalePath()
const sectionId = useCurrentSection()

const items = computed(() => {
  const search = searchFromQuery(route.query)
  return locales.value.map((item) => {
    const code = typeof item === 'string' ? item : item.code
    const language = typeof item === 'string' ? item : item.language

    return {
      code,
      language,
      href: languageSwitchHref(switchLocalePath(code), search, sectionId.value),
      label: t(`lang.${code}`)
    }
  })
})
</script>

<template>
  <div
    role="group"
    :aria-label="t('lang.label')"
    class="flex items-center gap-1 text-[11px] tracking-[0.16em]"
  >
    <template
      v-for="(item, index) in items"
      :key="item.code"
    >
      <a
        :href="item.href"
        :hreflang="item.language"
        :lang="item.language"
        :aria-current="locale === item.code ? 'page' : undefined"
        class="uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream print:text-black"
        :class="locale === item.code ? 'text-highlighted print:text-black' : 'text-highlighted/45 hover:text-highlighted print:text-black'"
      >
        {{ item.label }}
      </a>
      <span
        v-if="index < items.length - 1"
        aria-hidden="true"
        class="text-highlighted/40 print:text-black"
      >/</span>
    </template>
  </div>
</template>
