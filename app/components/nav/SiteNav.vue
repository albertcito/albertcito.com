<script setup lang="ts">
const { t } = useI18n()
const open = ref(false)
const menuId = 'site-nav-menu'

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 bg-linear-to-b from-default/80 to-transparent">
    <nav
      :aria-label="t('nav.label')"
      class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 md:grid md:grid-cols-[auto_1fr_auto] md:px-8"
    >
      <a
        href="#overview"
        class="text-[11px] tracking-[0.18em] text-highlighted uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      >
        {{ t('nav.brand') }}
      </a>

      <SiteNavLinks
        class="hidden justify-center md:flex"
        @navigate="open = false"
      />

      <div class="ms-auto flex items-center gap-3 md:ms-0 md:justify-end">
        <SiteLangSwitch />
        <InertButton
          :label="t('nav.getBook')"
          :href="`#${getTheBookTargetId}`"
          class="max-sm:hidden"
        />
        <button
          type="button"
          class="inline-flex size-9 flex-col items-center justify-center gap-1.5 border border-cream/30 md:hidden focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream"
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
      class="border-t border-cream/15 bg-default px-4 py-4 md:hidden"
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
