import {
  historyStateForHash,
  replaceSectionHash,
  sectionIdFromHash,
  sectionHashIds,
  sectionInView
} from '~/utils/sectionHash'
import type { SectionBox } from '~/utils/sectionHash'

/**
 * The section id currently reflected in the URL, or null at the top of the page.
 * Language links read this so they do not follow a hash the visitor has scrolled away from.
 */
export function useCurrentSection() {
  return useState<string | null>('grown-section-id', () => null)
}

/**
 * Keeps the address bar on the section in view.
 * replaceState does not add history entries, does not scroll, and does not notify the router,
 * so a hash change cannot send another GA4 page_view.
 */
export function useSectionHash(): void {
  const sectionId = useCurrentSection()
  if (!import.meta.client) {
    return
  }

  let timer = 0
  let allowClear = true
  let removeListeners = () => {}

  onMounted(() => {
    const landing = sectionIdFromHash(window.location.hash)
    allowClear = !landing
    sectionId.value = landing

    function headerHeight(): number {
      return document.querySelector('header')?.getBoundingClientRect().height ?? 72
    }

    function boxes(): SectionBox[] {
      return sectionHashIds.flatMap((id) => {
        const el = document.getElementById(id)
        if (!el) {
          return []
        }
        const rect = el.getBoundingClientRect()
        return [{ id, top: rect.top, bottom: rect.bottom }]
      })
    }

    function write(next: string | null): void {
      sectionId.value = next
      const url = replaceSectionHash(window.location, next)
      if (!url) {
        return
      }
      const top = window.scrollY
      history.replaceState(historyStateForHash(history.state, url), '', url)
      if (window.scrollY !== top) {
        window.scrollTo({ top, behavior: 'auto' })
      }
    }

    function sync(): void {
      const next = sectionInView(
        boxes(),
        window.innerHeight,
        window.scrollY,
        document.documentElement.scrollHeight,
        headerHeight()
      )
      if (!next && !allowClear && window.scrollY < 2) {
        return
      }
      allowClear = true
      write(next)
    }

    function schedule(): void {
      window.clearTimeout(timer)
      timer = window.setTimeout(sync, 140)
    }

    function onHashChange(): void {
      sectionId.value = sectionIdFromHash(window.location.hash)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    removeListeners = () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('hashchange', onHashChange)
    }
  })

  onBeforeUnmount(() => {
    removeListeners()
  })
}
