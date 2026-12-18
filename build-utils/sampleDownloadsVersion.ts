import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

/** Files under public/downloads that the sample download page serves. */
export const sampleDownloadFilenames = [
  'grown-chapters-1-3-en.pdf',
  'grown-chapters-1-3-es.pdf',
  'grown-chapters-1-3-en.epub',
  'grown-chapters-1-3-es.epub'
] as const

/**
 * Short content hash of the sample download files.
 * Used as ?v= so browsers fetch again after the files change.
 */
export function computeSampleDownloadsVersion(cwd = process.cwd()): string {
  const hash = createHash('sha256')
  for (const name of sampleDownloadFilenames) {
    hash.update(name)
    const path = resolve(cwd, 'public/downloads', name)
    if (existsSync(path)) {
      hash.update(readFileSync(path))
    }
  }
  return hash.digest('hex').slice(0, 8)
}
