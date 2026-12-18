const SITE = 'https://albertcito.com'

const socialImages = {
  en: {
    url: `${SITE}/images/grown-social-og-en.jpg`,
    alt: 'Grown — She was grown in a tank. She wanted to feel the rain. Free Chapters 1-3.'
  },
  es: {
    url: `${SITE}/images/grown-social-og-es.jpg`,
    alt: 'Grown — Creció en un tanque. Quería sentir la lluvia. Capítulos 1-3 gratis.'
  }
} as const

export function useGrownSeo() {
  const { t, locale } = useI18n()
  const path = computed(() => (locale.value === 'es' ? '/es/grown/' : '/grown/'))
  const url = computed(() => `${SITE}${path.value}`)
  const socialImage = computed(() => socialImages[locale.value === 'es' ? 'es' : 'en'])

  useSeoMeta({
    title: () => t('meta.title'),
    description: () => t('meta.description'),
    ogTitle: () => t('meta.title'),
    ogDescription: () => t('meta.description'),
    ogType: 'website',
    ogUrl: () => url.value,
    ogImage: () => socialImage.value.url,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => socialImage.value.alt,
    twitterCard: 'summary_large_image',
    twitterTitle: () => t('meta.title'),
    twitterDescription: () => t('meta.description'),
    twitterImage: () => socialImage.value.url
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
