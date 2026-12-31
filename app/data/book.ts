export const book = {
  title: 'Grown',
  author: 'Albert Tjornehoj',
  publisher: 'Albertcito Press',
  placeOfPublication: 'Hamilton, Massachusetts',
  publicationDate: 'February 2027',
  genre: 'Literary & philosophical speculative fiction',
  category: 'Science Fiction',
  languages: 'English and Spanish, published together',
  english: {
    isbn: '979-8-9834454-0-6',
    pages: 238,
    trim: '5 × 8 in',
    price: '$14.99',
    lccn: '2026974664'
  },
  spanish: {
    isbn: '979-8-9834454-1-3',
    pages: 262,
    trim: '5 × 8 in',
    price: '$14.99',
    lccn: '2026974676'
  },
  alsoAvailable: 'Also available as an ebook in English and Spanish',
  website: 'albertcito.com/grown'
} as const

export const bookPublisherLine = `${book.publisher}, ${book.placeOfPublication}`
