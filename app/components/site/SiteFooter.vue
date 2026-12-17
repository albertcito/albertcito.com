<script setup lang="ts">
const { t, locale } = useI18n()
const year = new Date().getFullYear()
const spanish = computed(() => locale.value === 'es')
const bookHref = computed(() => spanish.value ? '/es/grown/' : '/grown/')
const privacyHref = computed(() => spanish.value ? '/es/privacy/' : '/privacy/')
</script>

<template>
  <footer class="border-t border-cream/15 px-5 py-8 text-center text-[12px] tracking-wide text-highlighted/65">
    <p>
      © {{ year }} {{ t('footer.rights') }} ·
      <a
        :href="bookHref"
        class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream"
      >{{ t('footer.site') }}</a>
      · {{ t('footer.edition') }} ·
      <a
        :href="privacyHref"
        class="underline decoration-cream/30 underline-offset-4 hover:text-highlighted hover:decoration-cream"
      >{{ t('footer.privacy') }}</a>
    </p>
  </footer>
</template>
