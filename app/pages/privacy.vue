<script setup lang="ts">
const { t, locale } = useI18n()
const email = 'albert@albertcito.com'
const bookHref = computed(() => locale.value === 'es' ? '/es/grown/' : '/grown/')
const paragraphs = computed(() => [t('privacy.chapters'), t('privacy.analytics'), t('privacy.contact')].map((paragraph) => {
  const index = paragraph.indexOf(email)
  if (index === -1) {
    return { text: paragraph, email: '', after: '' }
  }

  return {
    text: paragraph.slice(0, index),
    email,
    after: paragraph.slice(index + email.length)
  }
}))

useSeoMeta({
  title: () => t('privacy.title')
})
</script>

<template>
  <div class="bg-default text-default">
    <main class="px-5 pt-20 pb-16 md:px-16 md:pt-24">
      <article class="mx-auto max-w-2xl">
        <p class="text-[11px] tracking-[0.32em] text-primary uppercase">
          <a
            :href="bookHref"
            class="hover:text-highlighted"
          >Grown</a>
        </p>
        <h1 class="mt-4 font-serif text-4xl text-highlighted md:text-5xl">
          {{ t('privacy.title') }}
        </h1>
        <div class="mt-8 space-y-5 text-sm leading-relaxed text-highlighted/90 md:text-base">
          <p
            v-for="paragraph in paragraphs"
            :key="paragraph.text + paragraph.email"
          >
            {{ paragraph.text }}<a
              v-if="paragraph.email"
              :href="`mailto:${paragraph.email}`"
              class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
            >{{ paragraph.email }}</a>{{ paragraph.after }}
          </p>
        </div>
      </article>
    </main>
    <SiteFooter />
  </div>
</template>
