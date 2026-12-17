export function isSpanishPath(path: string): boolean {
  return path === '/es' || path.startsWith('/es/')
}

export function missingPageLinks(path: string): { home: string, chapters: string } {
  const home = isSpanishPath(path) ? '/es/grown/' : '/grown/'

  return {
    home,
    chapters: `${home}#sample`
  }
}
