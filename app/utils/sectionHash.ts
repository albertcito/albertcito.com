import { launchListId } from './continueDestination'

/** Hero. While this is the section in view, the URL has no hash. */
export const heroSectionId = 'overview'

/** Document order. These are the only ids the address bar may use. */
export const sectionHashIds = [heroSectionId, 'trailer', 'story', 'voices', 'sample', launchListId, 'about'] as const

export type SectionBox = {
  id: string
  top: number
  bottom: number
}

/**
 * The section that should own the URL, or null when the hero or the top of the page is in view.
 * Boxes use viewport coordinates from getBoundingClientRect().
 * The section whose top has reached the header line wins, so a short section is not
 * replaced by a taller one below it. At the bottom of the page the last visible
 * section wins, because it can no longer scroll up to that line.
 */
export function sectionInView(
  sections: readonly SectionBox[],
  viewportHeight: number,
  scrollY: number,
  documentHeight: number,
  headerHeight = 80
): string | null {
  if (viewportHeight <= 0 || scrollY < 2) {
    return null
  }

  const marker = headerHeight + 40
  let current: SectionBox | null = null
  for (const section of sections) {
    if (section.top <= marker && section.bottom > headerHeight) {
      current = section
    }
  }

  const atBottom = scrollY + viewportHeight >= documentHeight - 2
  if (atBottom) {
    const visible = sections.filter(section => section.bottom > headerHeight && section.top < viewportHeight)
    const last = visible.reduce<SectionBox | null>((lowest, section) => {
      if (!lowest || section.top > lowest.top) {
        return section
      }
      return lowest
    }, null)
    if (last && last.top > marker) {
      current = last
    }
  }

  if (!current || current.id === heroSectionId) {
    return null
  }

  return current.id
}

/** A shared or clicked hash we are allowed to keep. The hero hash is dropped. */
export function sectionIdFromHash(hash: string): string | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id || id === heroSectionId) {
    return null
  }
  return (sectionHashIds as readonly string[]).includes(id) ? id : null
}

export function hashForSection(sectionId: string | null): string {
  if (!sectionId || !(sectionHashIds as readonly string[]).includes(sectionId) || sectionId === heroSectionId) {
    return ''
  }
  return `#${sectionId}`
}

/** True while a navigated section is still on screen, so a short page does not lose #about. */
export function pinnedSectionStillVisible(
  rect: { top: number, bottom: number, height: number },
  viewportHeight: number,
  headerHeight: number
): boolean {
  const visible = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, headerHeight)
  if (visible <= 24) {
    return false
  }
  return visible >= Math.min(Math.max(rect.height, 0) * 0.35, 180)
}

export function urlWithSectionHash(pathname: string, search: string, sectionId: string | null): string {
  return `${pathname}${search}${hashForSection(sectionId)}`
}

/**
 * The next address, or null when the hash already matches.
 * Search is preserved. Null means the caller must not touch history.
 */
export function replaceSectionHash(
  current: { pathname: string, search: string, hash: string },
  sectionId: string | null
): string | null {
  const next = urlWithSectionHash(current.pathname, current.search, sectionId)
  const hash = hashForSection(sectionId)
  if (current.hash === hash) {
    return null
  }
  return next
}

/** Keep Vue Router's history.state.current aligned with a replaceState URL. */
export function historyStateForHash(state: unknown, nextUrl: string): unknown {
  if (!state || typeof state !== 'object' || !('current' in state) || typeof state.current !== 'string') {
    return state
  }
  return { ...state, current: nextUrl }
}

export function searchFromQuery(query: Record<string, string | null | undefined | Array<string | null>>): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string') {
      params.append(key, value)
      continue
    }
    if (!Array.isArray(value)) {
      continue
    }
    for (const item of value) {
      if (item != null) {
        params.append(key, item)
      }
    }
  }
  const text = params.toString()
  return text ? `?${text}` : ''
}

/** Language switch keeps the query string, and the hash only when a section is in view. */
export function languageSwitchHref(localizedPath: string, search: string, sectionId: string | null, origin = 'https://albertcito.com'): string {
  if (!localizedPath) {
    return localizedPath
  }
  const pathname = new URL(localizedPath, origin).pathname
  return urlWithSectionHash(pathname, search, sectionId)
}
