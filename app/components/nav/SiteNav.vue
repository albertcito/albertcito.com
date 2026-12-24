<script setup lang="ts">
const { t } = useI18n()
const open = ref(false)
// Starts clear so the server HTML and the first client render match.
// onMounted turns it solid once the hero has actually moved above the bar.
const solid = ref(false)
const menuId = 'site-nav-menu'
let removeChromeListeners = () => {}
let heroObserver: IntersectionObserver | undefined

function syncChrome(): void {
  const bar = document.querySelector<HTMLElement>('[data-site-bar]')
  const height = bar?.offsetHeight ?? 0
  if (height > 0) {
    document.documentElement.style.setProperty('--site-header', `${height}px`)
  }
  const hero = document.getElementById('overview')
  solid.value = headerIsSolid(hero ? hero.getBoundingClientRect().bottom : null, height)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  syncChrome()
  window.addEventListener('scroll', syncChrome, { passive: true })
  window.addEventListener('resize', syncChrome)
  window.addEventListener('hashchange', syncChrome)
  const hero = document.getElementById('overview')
  if (hero) {
    heroObserver = new IntersectionObserver(() => syncChrome())
    heroObserver.observe(hero)
  }
  requestAnimationFrame(() => {
    syncChrome()
    requestAnimationFrame(syncChrome)
  })
  removeChromeListeners = () => {
    window.removeEventListener('scroll', syncChrome)
    window.removeEventListener('resize', syncChrome)
    window.removeEventListener('hashchange', syncChrome)
    heroObserver?.disconnect()
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  removeChromeListeners()
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40"
    :class="solid
      ? 'border-b border-cream/10 bg-default/95 backdrop-blur-md'
      : 'bg-linear-to-b from-default/80 to-transparent'"
  >
    <nav
      data-site-bar
      :aria-label="t('nav.label')"
      class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 min-[900px]:grid min-[900px]:grid-cols-[auto_1fr_auto] md:px-8"
    >
      <a
        href="#overview"
        class="text-[11px] tracking-[0.18em] text-highlighted uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      >
        {{ t('nav.brand') }}
      </a>

      <SiteNavLinks
        class="hidden justify-center min-[900px]:flex"
        @navigate="open = false"
      />

      <div class="ms-auto flex items-center gap-3 min-[900px]:ms-0 min-[900px]:justify-end">
        <SiteLangSwitch />
        <InertButton
          :label="t('nav.getBook')"
          :href="`#${getTheBookTargetId}`"
          class="max-sm:hidden"
        />
        <button
          type="button"
          class="inline-flex size-9 flex-col items-center justify-center gap-1.5 border border-cream/30 min-[900px]:hidden focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream"
          :aria-expanded="open"
          :aria-controls="menuId"
          :aria-label="open ? t('nav.closeMenu') : t('nav.openMenu')"
          @click="open = !open"
        >
          <span
            class="block h-px w-4 bg-cream"
            aria-hidden="true"
          />
          <span
            class="block h-px w-4 bg-cream"
            aria-hidden="true"
          />
        </button>
      </div>
    </nav>

    <div
      v-if="open"
      :id="menuId"
      class="border-t border-cream/15 bg-default px-4 py-4 min-[900px]:hidden"
    >
      <SiteNavLinks
        class="flex flex-col"
        @navigate="open = false"
      />
      <div class="mt-4 flex flex-col items-start gap-4 sm:hidden">
        <InertButton
          :label="t('nav.getBook')"
          :href="`#${getTheBookTargetId}`"
          @click="open = false"
        />
      </div>
    </div>
  </header>
</template>
