export function isSpanishPath(path: string): boolean {
  return path === '/es' || path.startsWith('/es/')
}

/**
 * The book page has `#sample`, not `#download`.
 * Until that anchor exists, both missing-page links go to the book page.
 */
const hasDownloadAnchor = false

export function missingPageLinks(path: string): { home: string, chapters: string } {
  const home = isSpanishPath(path) ? '/es/grown/' : '/grown/'

  return {
    home,
    chapters: hasDownloadAnchor ? `${home}#download` : home
  }
}
