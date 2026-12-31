import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { book, bookPublisherLine } from '../app/data/book'
import { libraryBibliography } from '../app/utils/libraryPage'
import { pressPage } from '../app/data/pressPage'

const factNeedles = [
  book.english.isbn,
  book.spanish.isbn,
  book.english.lccn,
  book.spanish.lccn,
  String(book.english.pages),
  String(book.spanish.pages),
  '236',
  '[MONTH]',
  '[NUMBER]'
]

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name)
    if (statSync(path).isDirectory()) {
      return walk(path)
    }
    return [path]
  })
}

describe('book facts', () => {
  it('holds the canonical bibliographic values', () => {
    expect(book).toMatchObject({
      title: 'Grown',
      author: 'Albert Tjornehoj',
      publisher: 'Albertcito Press',
      placeOfPublication: 'Hamilton, Massachusetts',
      publicationDate: 'February 2027',
      genre: 'Literary & philosophical speculative fiction',
      category: 'Science Fiction',
      languages: 'English and Spanish, published together',
      alsoAvailable: 'Also available as an ebook in English and Spanish',
      website: 'albertcito.com/grown'
    })
    expect(book.english).toEqual({
      isbn: '979-8-9834454-0-6',
      pages: 238,
      trim: '5 × 8 in',
      trimEs: '5 × 8 pulgadas',
      price: '$14.99',
      lccn: '2026974664'
    })
    expect(book.spanish).toEqual({
      isbn: '979-8-9834454-1-3',
      pages: 262,
      trim: '5 × 8 in',
      trimEs: '5 × 8 pulgadas',
      price: '$14.99',
      lccn: '2026974676'
    })
  })

  it('defines ISBNs, page counts, and LCCNs only in the shared book file', () => {
    const roots = ['app', 'i18n', 'public'].map(name => resolve(process.cwd(), name))
    const hits = roots.flatMap(root => walk(root)).flatMap((file) => {
      if (!/\.(ts|vue|json|xml|txt|md)$/.test(file)) {
        return []
      }
      const text = readFileSync(file, 'utf8')
      return factNeedles.filter(needle => text.includes(needle)).map(needle => `${relative(process.cwd(), file)}:${needle}`)
    })

    expect(hits.filter(hit => !hit.startsWith('app/data/book.ts:'))).toEqual([])
    expect(hits.some(hit => hit.includes(book.english.isbn))).toBe(true)
    expect(hits.some(hit => hit.includes(book.english.lccn))).toBe(true)
  })

  it('keeps library and press bibliographic values aligned with the shared file', () => {
    expect(libraryBibliography.find(row => row.label === 'Publisher')?.value).toBe(bookPublisherLine)
    expect(pressPage.facts.find(fact => fact.label === 'Publisher')?.value).toBe(bookPublisherLine)
    expect(libraryBibliography.find(row => row.label === 'Publication date')?.value).toBe(book.publicationDate)
    expect(pressPage.facts.find(fact => fact.label === 'Publication')?.value).toBe(book.publicationDate)
    expect(libraryBibliography.find(row => row.label === 'English paperback')?.value).toContain(`${book.english.pages} pages`)
    expect(pressPage.facts.find(fact => fact.label === 'English paperback')?.value).toContain(`${book.english.pages} pages`)
    expect(libraryBibliography.find(row => row.label === 'English paperback')?.value).toContain(book.english.isbn)
    expect(pressPage.facts.find(fact => fact.label === 'English paperback')?.value).toContain(book.english.isbn)
    expect(libraryBibliography.find(row => row.label === 'Categories')?.value).toBe(book.category)
    expect(pressPage.facts.find(fact => fact.label === 'Genre')?.value).toBe(book.genre)
    expect(JSON.stringify(libraryBibliography)).not.toMatch(/\[MONTH\]|\[NUMBER\]|236 pages/)
    expect(JSON.stringify(pressPage.facts)).not.toMatch(/\[MONTH\]|\[NUMBER\]|236 pages/)
  })
})
