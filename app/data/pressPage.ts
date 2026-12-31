import { book, bookPublisherLine } from './book'

export type PressFact = {
  label: string
  value: string
}

export type PressTopic = {
  title: string
  text: string
}

export type PressCoverageItem = {
  outlet: string
  title: string
  date: string
  link: string
}

export const pressEmail = 'albert@albertcito.com'
export const pressPath = '/grown/press/'
export const pressKitHref = '/downloads/grown-press-kit.zip'
export const pressKitFileName = 'grown-press-kit.zip'
export const pressCoverSrc = '/images/grown-social-og-en.jpg'
export const pressCoverAlt = 'Grown — She was grown in a tank. She wanted to feel the rain. Free Chapters 1-3.'
export const pressHome = '/grown/'

export const pressSeo = {
  title: 'Press & Media Kit — Grown by Albert Tjornehoj',
  description: 'Press and media kit for Grown, a literary techno-thriller by Albert Tjornehoj: book description, facts, author bio, interview topics and questions, and a downloadable press kit.'
} as const

export const pressPage = {
  title: 'Press & Media Kit',
  intro: 'Everything a journalist, podcaster, or reviewer needs about *Grown* — in one place, ready to copy.',
  downloadLabel: 'Download the press kit (ZIP)',
  downloadNote: 'One-page press sheet (PDF), front covers in English and Spanish (JPG), author photo, and a plain-text file with the book description, bio, and facts, ready to copy and paste.',
  bookHeading: 'The Book',
  bookTagline: '*A Boston waterfront literary techno-thriller exploring politics and theology through personhood, memory, coercion, and freedom.*',
  bookDescription: 'Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one. She wanted something more human: to feel the rain. A retired nurse named Maria taught her what no lab could: how to live without coercion — and why that life was worth living. Through Maria, she saw another way to build a society. Now the ones who grew her want their property back, before a worldwide scandal breaks and anyone learns what she might be capable of. Macrina has to decide what her freedom costs, and what kind of person, if she is a person, she will choose to be.',
  bookOrigin: '*Grown began as science fiction. Its deepest questions led it to the fourth century — to Macrina the Younger and Basil the Great.*',
  facts: [
    { label: 'Title', value: `*${book.title}*` },
    { label: 'Author', value: book.author },
    { label: 'Publisher', value: bookPublisherLine },
    { label: 'Publication', value: book.publicationDate },
    { label: 'Genre', value: book.genre },
    { label: 'Languages', value: book.languages },
    { label: 'English paperback', value: `${book.english.pages} pages, ${book.english.trim}, ${book.english.price} — ISBN ${book.english.isbn}` },
    { label: 'Spanish paperback', value: `${book.spanish.pages} pages, ${book.spanish.trim}, ${book.spanish.price} — ISBN ${book.spanish.isbn}` },
    { label: book.alsoAvailable, value: '' },
    { label: 'Website', value: book.website }
  ] as const satisfies readonly PressFact[],
  authorHeading: 'The Author',
  authorBio: 'Albert Tjornehoj is a Chilean-American author living in Hamilton, Massachusetts, where he works in IT. *Grown* is his first novel, published in English and Spanish. He is available for interviews in either language.',
  topicsHeading: 'Topics I Can Talk About',
  topics: [
    {
      title: 'Is she a person?',
      text: 'What personhood means when a mind is grown, not born, and why the novel refuses to answer for you.'
    },
    {
      title: 'Care versus coercion',
      text: 'Can good be forced? What happens to giving when nobody is allowed to say no.'
    },
    {
      title: 'The fourth century in a science-fiction novel',
      text: 'Macrina the Younger, Basil the Great, and the first free hospital open to everyone, built without taxes or force.'
    },
    {
      title: 'Writing in two languages',
      text: 'Publishing the same novel in English and Spanish at once, and what changes between them.'
    },
    {
      title: 'Self-publishing on purpose',
      text: 'Keeping your rights, your ISBNs, and your decisions, from copyright registration to the cover.'
    }
  ] as const satisfies readonly PressTopic[],
  questionsHeading: 'Questions You Can Steal',
  questions: [
    'Most AI stories ask whether the machine will rebel, or whether it can become human. Yours asks something else. What?',
    'Macrina can out-think every machine, and what she wants is to feel the rain. Why something so small?',
    'Maria teaches her that care cannot be forced. Can a society be built on that — or does it only work in one kitchen?',
    'How did a fourth-century hospital end up inside a novel about artificial intelligence?',
    'Why publish in English and Spanish at the same time, and why self-publish instead of looking for a publisher?'
  ] as const,
  coverageHeading: 'Interviews and Articles',
  contactHeading: 'Contact',
  contactBefore: 'For interviews, review-copy requests, and book-club visits: '
} as const

/** Fill this list as coverage appears. An empty list renders nothing. */
export const pressCoverage: PressCoverageItem[] = []

export function pressVisibleCopy(): string {
  return [
    pressSeo.title,
    pressSeo.description,
    pressPage.title,
    pressPage.intro,
    pressPage.downloadLabel,
    pressPage.downloadNote,
    pressPage.bookHeading,
    pressPage.bookTagline,
    pressPage.bookDescription,
    pressPage.bookOrigin,
    ...pressPage.facts.flatMap(fact => [fact.label, fact.value]),
    pressPage.authorHeading,
    pressPage.authorBio,
    pressPage.topicsHeading,
    ...pressPage.topics.flatMap(topic => [topic.title, topic.text]),
    pressPage.questionsHeading,
    ...pressPage.questions,
    pressPage.coverageHeading,
    pressPage.contactHeading,
    pressPage.contactBefore,
    pressEmail,
    ...pressCoverage.flatMap(item => [item.outlet, item.title, item.date, item.link])
  ].join('\n')
}
