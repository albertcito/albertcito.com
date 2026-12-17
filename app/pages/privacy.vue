<script setup lang="ts">
const { t, locale } = useI18n()
const email = 'albert@albertcito.com'
const bookHref = computed(() => locale.value === 'es' ? '/es/grown/' : '/grown/')

type Paragraph = {
  title: string
  text: string
  email: string
  after: string
}

function withEmail(title: string, paragraph: string): Paragraph {
  const index = paragraph.indexOf(email)
  if (index === -1) {
    return { title, text: paragraph, email: '', after: '' }
  }

  return {
    title,
    text: paragraph.slice(0, index),
    email,
    after: paragraph.slice(index + email.length)
  }
}

const sections = computed(() => [
  withEmail(t('privacy.collectTitle'), t('privacy.collect')),
  withEmail(t('privacy.useTitle'), t('privacy.use')),
  withEmail(t('privacy.cookiesTitle'), t('privacy.cookies')),
  withEmail(t('privacy.thirdTitle'), t('privacy.third')),
  withEmail(t('privacy.choicesTitle'), t('privacy.choices')),
  withEmail(t('privacy.contactTitle'), t('privacy.contact'))
])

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
        <p class="mt-3 text-xs tracking-wide text-highlighted/65">
          {{ t('privacy.updated') }}
        </p>
        <div class="mt-8 space-y-8 text-sm leading-relaxed text-highlighted/90 md:text-base">
          <section
            v-for="section in sections"
            :key="section.title"
          >
            <h2 class="font-serif text-2xl text-highlighted">
              {{ section.title }}
            </h2>
            <p class="mt-2">
              {{ section.text }}<a
                v-if="section.email"
                :href="`mailto:${section.email}`"
                class="underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
              >{{ section.email }}</a>{{ section.after }}
            </p>
          </section>
        </div>
        <a
          :href="bookHref"
          class="mt-10 inline-block text-sm text-highlighted underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
        >
          {{ t('privacy.back') }}
        </a>
      </article>
    </main>
    <SiteFooter />
  </div>
</template>
