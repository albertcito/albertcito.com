import { discussionCopyFor } from '~/data/discussionPage'

const SITE = 'https://albertcito.com'

export function useDiscussionSeo() {
  const { locale } = useI18n()
  const copy = computed(() => discussionCopyFor(locale.value))
  const url = computed(() => `${SITE}${copy.value.path}`)

  useSeoMeta({
    title: () => copy.value.seoTitle,
    description: () => copy.value.seoDescription,
    ogTitle: () => copy.value.seoTitle,
    ogDescription: () => copy.value.seoDescription,
    ogType: 'website',
    ogUrl: () => url.value,
    twitterCard: 'summary',
    twitterTitle: () => copy.value.seoTitle,
    twitterDescription: () => copy.value.seoDescription
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: url.value },
      { rel: 'alternate', hreflang: 'en', href: `${SITE}/grown/discussion/` },
      { rel: 'alternate', hreflang: 'es', href: `${SITE}/es/grown/discussion/` },
      { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/grown/discussion/` }
    ]
  }))
}
