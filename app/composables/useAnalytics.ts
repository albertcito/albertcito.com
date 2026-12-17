import type { Gtag } from 'nuxt-gtag'

/**
 * Loads GA4 after the visitor accepts, then sends page views and custom events.
 * The measurement tag stays out of local dev unless the debug flag is on.
 */
export function useAnalytics() {
  const config = useRuntimeConfig()
  const loaded = analyticsShouldLoad(import.meta.dev, isDebugFlag(config.public.gtagDebug))
  const { gtag, initialize } = useGtag()

  function trackPage(): boolean {
    if (!import.meta.client || !loaded) {
      return false
    }
    if (readAnalyticsConsent(localStorage) !== 'granted') {
      return false
    }

    const visit = rememberLanding(sessionStorage, window.location.href, document.referrer)
    const first = sessionStorage.getItem(ANALYTICS_ATTRIBUTED_KEY) !== '1'
    const key = pageViewKey(window.location.href)
    if (!claimPageView(key)) {
      return false
    }

    const params = buildPageView({
      href: window.location.href,
      title: document.title,
      landingHref: visit.href,
      referrer: visit.referrer,
      first
    })
    gtag('event', 'page_view', params)
    if (first) {
      sessionStorage.setItem(ANALYTICS_ATTRIBUTED_KEY, '1')
    }
    return true
  }

  function accept(): void {
    if (!import.meta.client) {
      return
    }

    writeAnalyticsConsent(localStorage, 'granted')
    if (!loaded) {
      return
    }

    boot()
    trackPage()
  }

  function decline(): void {
    if (!import.meta.client) {
      return
    }

    writeAnalyticsConsent(localStorage, 'denied')
  }

  function event(name: string, params: Record<string, string>): boolean {
    if (!import.meta.client || !loaded) {
      return false
    }
    if (readAnalyticsConsent(localStorage) !== 'granted') {
      return false
    }

    const clean = allowAnalyticsParams(name, params)
    if (Object.keys(clean).length === 0) {
      return false
    }

    gtag('event', name, clean)
    return true
  }

  function start(): void {
    if (!import.meta.client || !loaded) {
      return
    }

    rememberLanding(sessionStorage, window.location.href, document.referrer)
    if (readAnalyticsConsent(localStorage) !== 'granted') {
      return
    }

    boot()
    trackPage()
  }

  function boot(): void {
    initialize()
    const id = config.public.gtag.id
    if (id && isDebugFlag(config.public.gtagDebug)) {
      gtag('config', id, {
        debug_mode: true,
        send_page_view: false
      })
    }
    grantAnalytics(gtag)
  }

  return {
    accept,
    decline,
    event,
    start,
    trackPage
  }
}

function grantAnalytics(gtag: Gtag): void {
  gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  })
}
