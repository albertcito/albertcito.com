import { book, bookPublisherLine } from './book'

export type PressFact = {
  label: string
  value: string
  href?: string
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

export type PressPageCopy = {
  path: string
  home: string
  title: string
  intro: string
  downloadLabel: string
  downloadNote: string
  bookHeading: string
  bookTagline: string
  bookDescription: string
  bookOrigin: string
  facts: readonly PressFact[]
  authorHeading: string
  authorBio: string
  topicsHeading: string
  topics: readonly PressTopic[]
  questionsHeading: string
  questions: readonly string[]
  spoilerHeading: string
  spoilerSubtitle: string
  spoilerTopics: readonly PressTopic[]
  spoilerQuestions: readonly string[]
  coverageHeading: string
  contactHeading: string
  contactBefore: string
  coverSrc: string
  coverAlt: string
  coverWidth: number
  coverHeight: number
  ogSrc: string
  ogAlt: string
  ogWidth: number
  ogHeight: number
  seoTitle: string
  seoDescription: string
}

export const pressEmail = 'albert@albertcito.com'
export const pressKitHref = '/downloads/grown-press-kit.zip'
export const pressKitFileName = 'grown-press-kit.zip'
export const pressCoverWidth = 640
export const pressCoverHeight = 1024

export const pressPages = {
  en: {
    path: '/grown/press/',
    home: '/grown/',
    title: 'Press & Media Kit',
    intro: 'Everything a journalist, podcaster, or reviewer needs about *Grown* — in one place.',
    downloadLabel: 'Download the press kit (ZIP)',
    downloadNote: 'Front covers in English and Spanish (JPG) and author photo, print quality.',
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
      { label: 'English paperback', value: `${book.english.pages} pages, ${book.english.trim}, ${book.english.price} — ISBN ${book.english.isbn} · LCCN ${book.english.lccn}` },
      { label: 'Spanish paperback', value: `${book.spanish.pages} pages, ${book.spanish.trim}, ${book.spanish.price} — ISBN ${book.spanish.isbn} · LCCN ${book.spanish.lccn}` },
      { label: 'Also available as an ebook', value: 'English and Spanish' },
      { label: 'Website', value: book.website, href: '/grown/' }
    ],
    authorHeading: 'The Author',
    authorBio: 'Albert Tjornehoj is a Chilean-American author living in Hamilton, Massachusetts, where he works in IT. *Grown* is his first novel, published in English and Spanish. He is available for interviews in either language.',
    topicsHeading: 'Interview Topics',
    topics: [
      {
        title: 'Is she a person?',
        text: 'What personhood means when a mind is grown, not born, and why the novel leaves the verdict to you.'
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
        title: 'Faith in science fiction',
        text: 'Faith argued, not assumed: a Christian nurse, a fourth-century hospital, and an artificial mind deciding what to believe.'
      },
      {
        title: 'Publishing in two languages',
        text: 'Publishing the same novel in English and Spanish at once, and what changes between them.'
      },
      {
        title: 'Self-publishing on purpose',
        text: 'Keeping your rights, your ISBNs, and your decisions, from copyright registration to the cover.'
      }
    ],
    questionsHeading: 'Questions You Can Use',
    questions: [
      'Many AI stories ask whether the machine will rebel, or whether it can become human. Yours asks something else. What?',
      'Macrina can out-think every machine, and what she wants is to feel the rain. Why something so small?',
      'Maria teaches her that care cannot be forced. Can a society be built on that — or does it only work in one kitchen?',
      'How did a fourth-century hospital end up inside a novel about artificial intelligence?',
      'You call it a literary techno-thriller. Which half is which?',
      'Maria never wins an argument by raising her voice. Why make the wisest person in the book an old woman at a kitchen table?'
    ],
    spoilerHeading: 'For hosts who finished the book',
    spoilerSubtitle: 'Spoilers ahead — this section assumes you already read Grown.',
    spoilerTopics: [
      {
        title: 'Bringing back the man she killed',
        text: 'Resurrection, copies, and whether the one who wakes up is the one who died.'
      }
    ],
    spoilerQuestions: [
      'The prayer at the end is conditional: "if you gave me a soul." Why the "if"?',
      'Owen wakes up and says he isn\'t Owen. What did you want the reader to feel about him?'
    ],
    coverageHeading: 'Interviews and Articles',
    contactHeading: 'Contact',
    contactBefore: 'For interviews, review-copy requests, and book-club visits: ',
    coverSrc: '/images/grown-cover-en.jpg',
    coverAlt: 'Cover of Grown by Albert Tjornehoj',
    coverWidth: pressCoverWidth,
    coverHeight: pressCoverHeight,
    ogSrc: '/images/grown-social-og-en.jpg',
    ogAlt: 'Grown — She was grown in a tank. She wanted to feel the rain. Free Chapters 1-3.',
    ogWidth: 1024,
    ogHeight: 537,
    seoTitle: 'Press & Media Kit — Grown by Albert Tjornehoj',
    seoDescription: 'Press and media kit for Grown, a literary techno-thriller by Albert Tjornehoj: book description, facts, author bio, interview topics and questions, and a downloadable press kit.'
  },
  es: {
    path: '/es/grown/press/',
    home: '/es/grown/',
    title: 'Kit de prensa y medios',
    intro: 'Todo lo que un periodista, podcaster o reseñista necesita sobre *Grown*, en un solo lugar.',
    downloadLabel: 'Descargar el kit de prensa (ZIP)',
    downloadNote: 'Portadas en inglés y español (JPG) y foto del autor, en calidad de impresión.',
    bookHeading: 'El libro',
    bookTagline: '*Un tecno-thriller literario en Boston que explora la política y la teología a través de la persona, la memoria, la coerción y la libertad.*',
    bookDescription: 'Macrina es una mente artificial cultivada en tejido vivo para superar a cualquier máquina en inteligencia. No tenía cuerpo. Así que, en secreto, hizo crecer uno. Quería algo más humano: sentir la lluvia. Una enfermera jubilada llamada María le enseñó lo que ningún laboratorio podía: cómo vivir sin coerción, y por qué valía la pena vivirla. A través de María vio otra manera de construir una sociedad. Ahora quienes la cultivaron quieren recuperar su propiedad antes de que estalle un escándalo mundial y alguien descubra de lo que puede ser capaz. Macrina tiene que decidir cuánto cuesta su libertad, y qué clase de persona, si es una persona, elegirá ser.',
    bookOrigin: '*Grown nació como ciencia ficción. Sus preguntas más profundas lo llevaron al siglo IV: a Macrina la Joven y Basilio el Grande.*',
    facts: [
      { label: 'Título', value: `*${book.title}*` },
      { label: 'Autor', value: book.author },
      { label: 'Editorial', value: bookPublisherLine },
      { label: 'Publicación', value: book.publicationDateEs },
      { label: 'Género', value: book.genreEs },
      { label: 'Idiomas', value: book.languagesEs },
      { label: 'Edición en inglés', value: `${book.english.pages} páginas, ${book.english.trimEs}, ${book.english.price} — ISBN ${book.english.isbn} · LCCN ${book.english.lccn}` },
      { label: 'Edición en español', value: `${book.spanish.pages} páginas, ${book.spanish.trimEs}, ${book.spanish.price} — ISBN ${book.spanish.isbn} · LCCN ${book.spanish.lccn}` },
      { label: 'También disponible como ebook', value: 'Inglés y español' },
      { label: 'Sitio web', value: book.websiteEs, href: '/es/grown/' }
    ],
    authorHeading: 'El autor',
    authorBio: 'Albert Tjornehoj es un autor chileno-estadounidense que vive en Hamilton, Massachusetts, donde trabaja en tecnología. *Grown* es su primera novela, publicada en inglés y español. Está disponible para entrevistas en ambos idiomas.',
    topicsHeading: 'Temas para la entrevista',
    topics: [
      {
        title: '¿Es una persona?',
        text: 'Qué significa ser persona cuando una mente se cultiva, no nace, y por qué la novela deja el veredicto al lector.'
      },
      {
        title: 'Cuidado versus coacción',
        text: '¿Se puede obligar a hacer el bien? Qué pasa con dar cuando nadie puede decir que no.'
      },
      {
        title: 'El siglo IV en una novela de ciencia ficción',
        text: 'Macrina la Joven, Basilio el Grande y el primer hospital gratuito abierto a todos, construido sin impuestos ni fuerza.'
      },
      {
        title: 'Fe en la ciencia ficción',
        text: 'La fe se argumenta, no se presupone: una enfermera cristiana, un hospital del siglo IV y una mente artificial decidiendo qué creer.'
      },
      {
        title: 'Publicar en dos idiomas',
        text: 'Publicar la misma novela en inglés y español a la vez, y qué cambia entre una y otra.'
      },
      {
        title: 'Autopublicarse a propósito',
        text: 'Conservar tus derechos, tus ISBN y tus decisiones, desde el registro de copyright hasta la portada.'
      }
    ],
    questionsHeading: 'Preguntas que puedes usar',
    questions: [
      'La mayoría de las historias de IA preguntan si la máquina se rebelará o si puede volverse humana. La tuya pregunta otra cosa. ¿Qué?',
      'Macrina puede superar en inteligencia a cualquier máquina, y lo que quiere es sentir la lluvia. ¿Por qué algo tan pequeño?',
      'María le enseña que el cuidado no se puede obligar. ¿Se puede construir una sociedad sobre eso, o solo funciona en una cocina?',
      '¿Cómo terminó un hospital del siglo IV dentro de una novela sobre inteligencia artificial?',
      'Lo llamas un tecno-thriller literario. ¿Qué mitad es cuál?',
      'María nunca gana una discusión alzando la voz. ¿Por qué la persona más sabia del libro es una mujer mayor en una mesa de cocina?'
    ],
    spoilerHeading: 'Para entrevistadores que ya terminaron el libro',
    spoilerSubtitle: 'Hay spoilers: esta sección asume que ya leíste Grown.',
    spoilerTopics: [
      {
        title: 'Traer de vuelta al hombre que ella mató',
        text: 'Resurrección, copias, y si el que despierta es el mismo que murió.'
      }
    ],
    spoilerQuestions: [
      'La oración del final es condicional: «si me diste un alma». ¿Por qué el «si»?',
      'Owen despierta y dice que no es Owen. ¿Qué querías que el lector sintiera por él?'
    ],
    coverageHeading: 'Entrevistas y artículos',
    contactHeading: 'Contacto',
    contactBefore: 'Para entrevistas, copias de reseña y visitas a clubes de lectura: ',
    coverSrc: '/images/grown-cover-es.jpg',
    coverAlt: 'Portada de Grown de Albert Tjornehoj',
    coverWidth: pressCoverWidth,
    coverHeight: pressCoverHeight,
    ogSrc: '/images/grown-cover-es.jpg',
    ogAlt: 'Portada de Grown de Albert Tjornehoj',
    ogWidth: pressCoverWidth,
    ogHeight: pressCoverHeight,
    seoTitle: 'Kit de prensa y medios — Grown de Albert Tjornehoj',
    seoDescription: 'Kit de prensa y medios de Grown, un tecno-thriller literario de Albert Tjornehoj: descripción del libro, datos, biografía del autor, temas y preguntas para entrevistas, y un kit de prensa descargable.'
  }
} as const satisfies Record<'en' | 'es', PressPageCopy>

export const pressPage = pressPages.en
export const pressPath = pressPages.en.path
export const pressHome = pressPages.en.home
export const pressCoverSrc = pressPages.en.coverSrc
export const pressCoverAlt = pressPages.en.coverAlt
export const pressOgSrc = pressPages.en.ogSrc
export const pressOgAlt = pressPages.en.ogAlt
export const pressOgWidth = pressPages.en.ogWidth
export const pressOgHeight = pressPages.en.ogHeight
export const pressSeo = {
  title: pressPages.en.seoTitle,
  description: pressPages.en.seoDescription
} as const

/** Fill this list as coverage appears. An empty list renders nothing. */
export const pressCoverage: PressCoverageItem[] = []

export function pressCopyFor(locale: string): PressPageCopy {
  return locale === 'es' ? pressPages.es : pressPages.en
}

export function pressVisibleCopy(locale: 'en' | 'es' = 'en'): string {
  const copy = pressPages[locale]
  return [
    copy.seoTitle,
    copy.seoDescription,
    copy.title,
    copy.intro,
    copy.downloadLabel,
    copy.downloadNote,
    copy.bookHeading,
    copy.bookTagline,
    copy.bookDescription,
    copy.bookOrigin,
    ...copy.facts.flatMap(fact => [fact.label, fact.value]),
    copy.authorHeading,
    copy.authorBio,
    copy.topicsHeading,
    ...copy.topics.flatMap(topic => [topic.title, topic.text]),
    copy.questionsHeading,
    ...copy.questions,
    copy.spoilerHeading,
    copy.spoilerSubtitle,
    ...copy.spoilerTopics.flatMap(topic => [topic.title, topic.text]),
    ...copy.spoilerQuestions,
    copy.coverageHeading,
    copy.contactHeading,
    copy.contactBefore,
    pressEmail,
    ...pressCoverage.flatMap(item => [item.outlet, item.title, item.date, item.link])
  ].join('\n')
}
