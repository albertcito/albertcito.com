const SITE = 'https://albertcito.com'

export function useGrownSeo() {
  const { t, locale } = useI18n()
  const path = computed(() => (locale.value === 'es' ? '/es/grown/' : '/grown/'))
  const url = computed(() => `${SITE}${path.value}`)
  const image = `${SITE}/images/hero-og.jpg`

  useSeoMeta({
    title: () => t('meta.title'),
    description: () => t('meta.description'),
    ogTitle: () => t('meta.title'),
    ogDescription: () => t('meta.description'),
    ogType: 'website',
    ogUrl: () => url.value,
    ogImage: image,
    ogImageAlt: () => t('hero.imageAlt'),
    twitterCard: 'summary_large_image',
    twitterTitle: () => t('meta.title'),
    twitterDescription: () => t('meta.description'),
    twitterImage: image
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: url.value },
      {
        rel: 'preload',
        as: 'image',
        href: '/images/hero.webp',
        fetchpriority: 'high'
      }
    ]
  }))
}
