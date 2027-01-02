<script setup lang="ts">
import { footerNavFor, footerNavIsCurrent } from '~/data/footerNav'

const { t, locale } = useI18n()
const route = useRoute()
const year = 2027
const spanish = computed(() => locale.value === 'es')
const bookHref = computed(() => spanish.value ? '/es/grown/' : '/grown/')
const privacyHref = computed(() => spanish.value ? '/es/privacy/' : '/privacy/')
const menu = computed(() => footerNavFor(locale.value))

function isCurrent(href: string): boolean {
  return footerNavIsCurrent(route.path, href)
}
</script>

<template>
  <!-- eslint-disable-next-line better-tailwindcss/no-restricted-classes -->
  <footer class="border-t border-cream/15 px-5 py-8 text-center text-[12px] tracking-wide text-highlighted/65 print:border-gray-300 print:bg-white print:text-black">
    <nav
      :aria-label="menu.label"
      class="mb-4"
    >
      <ul class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <li
          v-for="link in menu.links"
          :key="link.href"
        >
          <a
            :href="link.href"
            class="inline-flex min-h-11 items-center px-1 underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream print:text-black print:decoration-black"
            :class="isCurrent(link.href) ? 'text-highlighted decoration-cream print:text-black print:decoration-black' : undefined"
            :aria-current="isCurrent(link.href) ? 'page' : undefined"
          >{{ link.label }}</a>
        </li>
      </ul>
    </nav>
    <p>
      © {{ year }} {{ t('footer.rights') }} ·
      <a
        :href="bookHref"
        class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream print:text-black print:decoration-black"
      >{{ t('footer.site') }}</a>
      · {{ t('footer.edition') }} ·
      <a
        :href="privacyHref"
        class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream print:text-black print:decoration-black"
      >{{ t('footer.privacy') }}</a>
    </p>
  </footer>
</template>
