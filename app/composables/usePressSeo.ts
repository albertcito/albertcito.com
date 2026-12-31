import { pressCoverAlt, pressCoverSrc, pressPath, pressSeo } from '~/data/pressPage'

const SITE = 'https://albertcito.com'

export function usePressSeo() {
  const url = `${SITE}${pressPath}`
  const image = `${SITE}${pressCoverSrc}`

  useSeoMeta({
    title: pressSeo.title,
    description: pressSeo.description,
    ogTitle: pressSeo.title,
    ogDescription: pressSeo.description,
    ogType: 'website',
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1024,
    ogImageHeight: 537,
    ogImageAlt: pressCoverAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: pressSeo.title,
    twitterDescription: pressSeo.description,
    twitterImage: image
  })

  useHead(() => ({
    link: [
      { rel: 'canonical', href: url }
    ]
  }))
}
