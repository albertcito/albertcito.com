// https://nuxt.com/docs/api/configuration/nuxt-config
import { computeSampleDownloadsVersion } from './build-utils/sampleDownloadsVersion'

const sampleDownloadsVersion = computeSampleDownloadsVersion()

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxt/fonts',
    'nuxt-gtag'
  ],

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
      brevoFormUrlEs: '',
      gtagDebug: false
    }
  },

  routeRules: {
    '/': { redirect: { to: '/grown/', statusCode: 301 } },
    '/grow': { redirect: { to: '/grown/', statusCode: 301 } },
    '/es': { redirect: { to: '/es/grown/', statusCode: 301 } },
    '/es/grow': { redirect: { to: '/es/grown/', statusCode: 301 } }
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

  // The script stays unloaded until initialize(). Production calls that after
  // consent. Local dev does not, unless NUXT_PUBLIC_GTAG_DEBUG=true.
  gtag: {
    id: 'G-Y9314TSQLP',
    initMode: 'manual',
    initCommands: [
      ['consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        wait_for_update: 500
      }]
    ],
    config: {
      send_page_view: false
    }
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
    routes: ['/', '/grow', '/es', '/es/grow', '/grown', '/es/grown', '/grown/continue', '/es/grown/continue', '/grown/download', '/es/grown/download', '/privacy', '/es/privacy']
  }
})
