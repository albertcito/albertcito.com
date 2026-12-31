// https://nuxt.com/docs/api/configuration/nuxt-config
import { computeSampleDownloadsVersion } from './build-utils/sampleDownloadsVersion'

const sampleDownloadsVersion = computeSampleDownloadsVersion()

/** Opt in only for a local generate. Production deploy never sets this. */
const publishPrivateReviews = process.env.INCLUDE_AI_REVIEWS === 'true'

const privateReviewIgnore = [
  '**/pages/grown/ai-reviews.vue',
  '**/components/reviews/**',
  '**/data/aiReviews/**',
  '**/utils/aiReviewStats.ts'
]

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxt/fonts'
  ],

  $production: {
    app: {
      head: {
        script: [
          {
            'type': 'module',
            'src': 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: '11d9618a38794b27a43176253912c4cf' })
          }
        ]
      }
    },
    ignore: publishPrivateReviews ? [] : privateReviewIgnore
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  },

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  runtimeConfig: {
    public: {
      brevoFormUrlEn: '',
      brevoFormUrlEs: ''
    }
  },

  routeRules: {
    '/': { redirect: { to: '/grown/', statusCode: 301 } },
    '/grow': { redirect: { to: '/grown/', statusCode: 301 } },
    '/es': { redirect: { to: '/es/grown/', statusCode: 301 } },
    '/es/grow': { redirect: { to: '/es/grown/', statusCode: 301 } }
  },

  devServer: {
    port: 7363
  },

  compatibilityDate: '2026-06-30',

  vite: {
    define: {
      __SAMPLE_DOWNLOADS_VERSION__: JSON.stringify(sampleDownloadsVersion)
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      {
        name: 'Fraunces',
        provider: 'google',
        weights: [400, 500, 600, 700],
        styles: ['normal', 'italic']
      },
      {
        name: 'Outfit',
        provider: 'google',
        weights: [300, 400, 500, 600]
      }
    ]
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    baseUrl: 'https://albertcito.com',
    detectBrowserLanguage: false,
    trailingSlash: true,
    locales: [
      {
        code: 'en',
        language: 'en',
        name: 'English',
        file: 'en.json'
      },
      {
        code: 'es',
        language: 'es-ES',
        name: 'Español',
        file: 'es.json'
      }
    ]
  },

  prerender: {
    crawlLinks: true,
    ignore: publishPrivateReviews ? [] : ['/grown/ai-reviews'],
    routes: [
      '/',
      '/grow',
      '/es',
      '/es/grow',
      '/grown',
      '/es/grown',
      '/grown/continue',
      '/es/grown/continue',
      '/grown/download',
      '/es/grown/download',
      '/from-book',
      '/es/from-book',
      '/privacy',
      '/es/privacy',
      '/grown/library',
      '/grown/from-library',
      '/grown/discussion',
      '/es/grown/discussion',
      '/grown/press',
      '/es/grown/press',
      '/grown/from-discussion',
      '/es/grown/from-discussion',
      ...(publishPrivateReviews ? ['/grown/ai-reviews'] : [])
    ]
  }
})
