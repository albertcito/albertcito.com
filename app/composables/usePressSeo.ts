import { pressCopyFor } from '~/data/pressPage'

const SITE = 'https://albertcito.com'

export function usePressSeo() {
  const { locale } = useI18n()
  const copy = computed(() => pressCopyFor(locale.value))
  const url = computed(() => `${SITE}${copy.value.path}`)
  const image = computed(() => `${SITE}${copy.value.ogSrc}`)

  useSeoMeta({
    title: () => copy.value.seoTitle,
    description: () => copy.value.seoDescription,
    ogTitle: () => copy.value.seoTitle,
    ogDescription: () => copy.value.seoDescription,
    ogType: 'website',
    ogUrl: () => url.value,
    ogImage: () => image.value,
    ogImageWidth: () => copy.value.ogWidth,
    ogImageHeight: () => copy.value.ogHeight,
    ogImageAlt: () => copy.value.ogAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: () => copy.value.seoTitle,
    twitterDescription: () => copy.value.seoDescription,
    twitterImage: () => image.value
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: url.value },
      { rel: 'alternate', hreflang: 'en', href: `${SITE}/grown/press/` },
      { rel: 'alternate', hreflang: 'es', href: `${SITE}/es/grown/press/` },
      { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/grown/press/` }
    ]
  }))
}
