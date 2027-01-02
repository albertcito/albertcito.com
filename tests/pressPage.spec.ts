import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { authorBioParts, authorBios } from '../app/data/authorBio'
import { book } from '../app/data/book'
import {
  pressCopyFor,
  pressCoverage,
  pressCoverAlt,
  pressCoverHeight,
  pressCoverSrc,
  pressCoverWidth,
  pressEmail,
  pressKitHref,
  pressOgAlt,
  pressOgHeight,
  pressOgSrc,
  pressOgWidth,
  pressPage,
  pressPages,
  pressPath,
  pressSeo,
  pressVisibleCopy
} from '../app/data/pressPage'
import { discussionPages } from '../app/data/discussionPage'
import { pressTextParts } from '../app/utils/pressText'

const spanishDifference = [
  'Mucha ficción sobre IA sigue uno de dos patrones familiares: Pinocho o Frankenstein. Pregunta si una máquina se volverá humana, se rebelará contra sus creadores, exigirá reconocimiento o crecerá hasta ser un peligro que nadie puede detener. *Grown* toma otro camino. Macrina no pide que la declaren humana, y no se rebela para gobernar. No quería convertirse en otra cosa.',
  'Macrina comienza con un deseo inútil. «Nadie le había pedido que deseara la lluvia, y desearla no solucionaba nada. Era la primera instrucción que había escrito solo para sí misma». Comienza con una inteligencia extraordinaria, pero la inteligencia no es lo mismo que la experiencia. Así que se cultiva un cuerpo solo para estar de pie bajo la lluvia y sentir que la toca. Ese deseo —no el poder, no la rebelión, no escapar— es el comienzo de su historia.',
  '*Grown* se aleja de la visión conocida de una inteligencia sin cuerpo en la nube y va hacia una biología vulnerable. Macrina siente frío y hambre. Puede poseer conocimiento sin saber cómo vivirlo. Puede leer la historia de la humanidad y aun así no entender por qué un suéter puede hacerla llorar, por qué un desconocido le daría una taza de café gratis, o por qué una enfermera jubilada cuidaría a alguien que nunca ha conocido.',
  'Ese es el argumento central de la novela: la inteligencia no hace bueno a nadie. El conocimiento no produce sabiduría automáticamente, y el poder no produce justicia. La fuerza no puede fabricar los bienes que dice producir: el cuidado obligado puede mover pan, dinero o cuerpos, y puede producir obediencia; no crea amor, misericordia, justicia ni virtud. La verdadera bondad moral requiere la libertad de elegirla.',
  'La originalidad de *Grown* está en esta combinación: una mente artificial cuyo primer acto libre es un deseo inútil, cuyo cuerpo puede fallar y cuya educación viene del cuidado dado libremente. Su prueba final no es lo que una inteligencia poderosa puede lograr, sino lo que voluntariamente se niega a hacer, y si puede pedir en vez de tomar.'
]

describe('press page', () => {
  it('keeps the requested copy, download path, and empty coverage list', () => {
    expect(pressPath).toBe('/grown/press/')
    expect(pressSeo.title).toBe('Press & Media Kit — Grown by Albert Tjornehoj')
    expect(pressSeo.description).toBe('Press and media kit for Grown, a literary techno-thriller by Albert Tjornehoj: book description, facts, author bio, interview topics and questions, and a downloadable press kit.')
    expect(pressPage.title).toBe('Press & Media Kit')
    expect(pressPage.intro).toBe('Everything a journalist, podcaster, or reviewer needs about *Grown* — in one place.')
    expect(pressPage.downloadLabel).toBe('Download the press kit (ZIP)')
    expect(pressPage.downloadNote).toBe('Front covers in English and Spanish (JPG) and author photo, print quality.')
    expect(pressPage.bookDescription).toBe('Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one. She wanted something more human: to feel the rain. A retired nurse named Maria taught her what no lab could: how to live without coercion — and why that life was worth living. Now the ones who grew her want their property back, before a worldwide scandal breaks and anyone learns what she might be capable of. Macrina has to decide what her freedom costs, and what kind of person, if she is a person, she will choose to be.')
    expect(pressPage.bookDescription).not.toContain('Through Maria, she saw another way to build a society.')
    expect(pressKitHref).toBe('/downloads/grown-press-kit.zip')
    expect(readFileSync(resolve(process.cwd(), 'public/downloads/grown-press-kit.zip')).subarray(0, 2).toString()).toBe('PK')
    expect(pressCoverSrc).toBe('/images/grown-cover-en.jpg')
    expect(pressCoverAlt).toBe('Cover of Grown by Albert Tjornehoj')
    expect(pressCoverWidth).toBe(640)
    expect(pressCoverHeight).toBe(1024)
    expect(pressOgSrc).toBe('/images/grown-social-og-en.jpg')
    expect(pressOgAlt).toBe('Grown — She was grown in a tank. She wanted to feel the rain. Free Chapters 1-3.')
    expect(pressOgWidth).toBe(1024)
    expect(pressOgHeight).toBe(537)
    expect(readFileSync(resolve(process.cwd(), 'public/images/grown-cover-en.jpg')).subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]))
    expect(pressPage.facts.find(fact => fact.label === 'English paperback')?.value).toBe(`${book.english.pages} pages, ${book.english.trim}, ${book.english.price} — ISBN ${book.english.isbn} · LCCN ${book.english.lccn}`)
    expect(pressPage.facts.find(fact => fact.label === 'Spanish paperback')?.value).toBe(`${book.spanish.pages} pages, ${book.spanish.trim}, ${book.spanish.price} — ISBN ${book.spanish.isbn} · LCCN ${book.spanish.lccn}`)
    expect(pressPage.facts.find(fact => fact.label === 'Also available as an ebook')?.value).toBe('English and Spanish')
    expect(pressPage.authorBio).toBe(authorBios.en)
    expect(pressPage.authorBio).toBe('Albert Tjornehoj writes science fiction about personhood, freedom, and care that cannot be forced. A Chilean immigrant and Christian living in Hamilton, Massachusetts, he works in IT and volunteers with Open Door Immigration Services in Beverly. His first novel, Grown, is published simultaneously in English and Spanish. Off the page, he plays soccer and spends time with his wife and young son. He is available for interviews in either language: albertcito.com/grown')
    expect(pressPage.topicsHeading).toBe('Interview Topics')
    expect(pressPage.questionsHeading).toBe('Questions You Can Use')
    expect(pressVisibleCopy()).not.toMatch(/Topics I Can Talk About|Conversation Starters/)
    expect(pressPage.topics).toEqual([
      {
        title: 'A brain in a tank',
        text: 'Biological bodies you could slip your mind into, traveling on a flash drive, renting out your brain while you sleep: how I got to Macrina, and to the question of who owns a grown mind.'
      },
      {
        title: 'Is she a person?',
        text: 'What personhood means when a mind is grown, not born, and why the novel leaves the verdict to you.'
      },
      {
        title: 'Truth, mind, and soul',
        text: 'If truth is real, what does it depend on? What a mind is, what a soul would be, and why a grown mind forces the question.'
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
      }
    ])
    expect(pressPage.questions).toEqual([
      'Many AI stories ask whether the machine will rebel, or whether it can become human. Yours asks something else. What?',
      'Macrina can out-think every machine, and what she wants is to feel the rain. Why something so small?',
      'Maria teaches her that care cannot be forced. Can a society be built on that — or does it only work in one kitchen?',
      'How did a fourth-century hospital end up inside a novel about artificial intelligence?',
      'You call it a literary techno-thriller. Which half is which?'
    ])
    expect(pressPage.finishedBookHeading).toBe('Discussion Questions')
    expect(pressPage.finishedBookBefore).toBe('Need more questions for an interview? The discussion page has deeper ones for readers who finished the book: ')
    expect(pressPage.finishedBookHref).toBe('/grown/discussion/')
    expect(pressPage.finishedBookLabel).toBe('albertcito.com/grown/discussion')
    expect(pressPage.sampleBefore).toBe('New to the book? Read the free Chapters 1–3: ')
    expect(pressPage.sampleHref).toBe('/grown/#sample')
    expect(pressPage.sampleLabel).toBe('albertcito.com/grown#sample')
    expect(pressVisibleCopy()).not.toMatch(/For hosts who finished the book|Bringing back the man she killed|if you gave me a soul/)
    expect(pressSeo.title).not.toMatch(/if you gave me a soul|isn'?t Owen|man she killed|Spoilers ahead|After you finish the book/i)
    expect(pressSeo.description).not.toMatch(/if you gave me a soul|isn'?t Owen|man she killed|Spoilers ahead|After you finish the book/i)
    expect(pressOgAlt).not.toMatch(/if you gave me a soul|isn'?t Owen|man she killed|Spoilers ahead|After you finish the book/i)
    expect(pressVisibleCopy()).not.toMatch(/Questions You Can Steal|self-publish instead of looking for a publisher/i)
    expect(pressCoverage).toEqual([])
    expect(pressEmail).toBe('albert@albertcito.com')
    expect(pressVisibleCopy()).not.toMatch(/\bState\b/)
    expect(pressSeo.title).not.toMatch(/\bState\b/)
    expect(pressSeo.description).not.toMatch(/\bState\b/)
    expect(pressVisibleCopy()).not.toMatch(/press sheet|plain-text|ready to copy/i)
  })

  it('keeps the Spanish press copy, shared facts, and Spanish cover', () => {
    const copy = pressCopyFor('es')
    expect(copy.path).toBe('/es/grown/press/')
    expect(copy.seoTitle).toBe('Kit de prensa y medios — Grown de Albert Tjornehoj')
    expect(copy.seoDescription).toBe('Kit de prensa y medios de Grown, un tecno-thriller literario de Albert Tjornehoj: descripción del libro, datos, biografía del autor, temas y preguntas para entrevistas, y un kit de prensa descargable.')
    expect(copy.title).toBe('Kit de prensa y medios')
    expect(copy.intro).toBe('Todo lo que un periodista, podcaster o reseñista necesita sobre *Grown*, en un solo lugar.')
    expect(copy.downloadLabel).toBe('Descargar el kit de prensa (ZIP)')
    expect(copy.downloadNote).toBe('Portadas en inglés y español (JPG) y foto del autor, en calidad de impresión.')
    expect(copy.bookHeading).toBe('El libro')
    expect(copy.bookTagline).toBe('*Un tecno-thriller literario en Boston que explora la política y la teología a través de la persona, la memoria, la coerción y la libertad.*')
    expect(copy.bookDescription).toBe('Macrina es una mente artificial cultivada en tejido vivo para superar a cualquier máquina en inteligencia. No tenía cuerpo. Así que, en secreto, hizo crecer uno. Quería algo más humano: sentir la lluvia. Una enfermera jubilada llamada María le enseñó lo que ningún laboratorio podía: cómo vivir sin coerción, y por qué valía la pena vivirla. Ahora quienes la cultivaron quieren recuperar su propiedad antes de que estalle un escándalo mundial y alguien descubra de lo que puede ser capaz. Macrina tiene que decidir cuánto cuesta su libertad, y qué clase de persona, si es una persona, elegirá ser.')
    expect(copy.bookDescription).not.toContain('A través de María vio otra manera de construir una sociedad.')
    expect(copy.facts.find(fact => fact.label === 'Editorial')?.value).toBe('Albertcito Press, Hamilton, Massachusetts')
    expect(copy.facts.find(fact => fact.label === 'Publicación')?.value).toBe(book.publicationDateEs)
    expect(copy.facts.find(fact => fact.label === 'Edición en inglés')?.value).toBe(`${book.english.pages} páginas, ${book.english.trimEs}, ${book.english.price} — ISBN ${book.english.isbn} · LCCN ${book.english.lccn}`)
    expect(copy.facts.find(fact => fact.label === 'Edición en español')?.value).toBe(`${book.spanish.pages} páginas, ${book.spanish.trimEs}, ${book.spanish.price} — ISBN ${book.spanish.isbn} · LCCN ${book.spanish.lccn}`)
    expect(copy.facts.find(fact => fact.label === 'Sitio web')?.value).toBe(book.websiteEs)
    expect(copy.facts.find(fact => fact.label === 'También disponible como ebook')?.value).toBe('Inglés y español')
    expect(copy.coverSrc).toBe('/images/grown-cover-es.jpg')
    expect(copy.ogSrc).toBe('/images/grown-cover-es.jpg')
    expect(copy.authorBio).toBe(authorBios.es)
    expect(copy.authorBio).toBe('Albert Tjornehoj escribe ciencia ficción sobre la persona, la libertad y el cuidado que no se puede obligar. Inmigrante chileno y cristiano, vive en Hamilton, Massachusetts, trabaja en tecnología y es voluntario en Open Door Immigration Services, en Beverly. Su primera novela, Grown, se publica simultáneamente en inglés y español. Fuera de la página, juega fútbol y pasa tiempo con su esposa y su hijo pequeño. Está disponible para entrevistas en ambos idiomas: albertcito.com/es/grown')
    expect(copy.topicsHeading).toBe('Temas para la entrevista')
    expect(copy.questionsHeading).toBe('Preguntas que puedes usar')
    expect(pressVisibleCopy('es')).not.toMatch(/Temas de los que puedo hablar|Para empezar la conversación/)
    expect(copy.topics).toEqual([
      {
        title: 'Un cerebro en un tanque',
        text: 'Cuerpos biológicos donde meter tu mente, viajar en un pendrive, arrendar tu cerebro mientras duermes: así llegué a Macrina, y a la pregunta de quién es dueño de una mente cultivada.'
      },
      {
        title: '¿Es una persona?',
        text: 'Qué significa ser persona cuando una mente se cultiva, no nace, y por qué la novela deja el veredicto al lector.'
      },
      {
        title: 'Verdad, mente y alma',
        text: 'Si la verdad es real, ¿de qué depende? Qué es una mente, qué sería un alma, y por qué una mente cultivada obliga a hacerse la pregunta.'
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
      }
    ])
    expect(copy.questions).toEqual([
      'La mayoría de las historias de IA preguntan si la máquina se rebelará o si puede volverse humana. La tuya pregunta otra cosa. ¿Qué?',
      'Macrina puede superar en inteligencia a cualquier máquina, y lo que quiere es sentir la lluvia. ¿Por qué algo tan pequeño?',
      'María le enseña que el cuidado no se puede obligar. ¿Se puede construir una sociedad sobre eso, o solo funciona en una cocina?',
      '¿Cómo terminó un hospital del siglo IV dentro de una novela sobre inteligencia artificial?',
      'Lo llamas un tecno-thriller literario. ¿Qué mitad es cuál?'
    ])
    expect(copy.finishedBookHeading).toBe('Preguntas para conversar')
    expect(copy.finishedBookBefore).toBe('¿Necesitas más preguntas para una entrevista? La página de discusión tiene preguntas más profundas para quienes terminaron el libro: ')
    expect(copy.finishedBookHref).toBe('/es/grown/discussion/')
    expect(copy.finishedBookLabel).toBe('albertcito.com/es/grown/discussion')
    expect(copy.sampleBefore).toBe('¿Nuevo con el libro? Lee gratis los capítulos 1 a 3: ')
    expect(copy.sampleHref).toBe('/es/grown/#sample')
    expect(copy.sampleLabel).toBe('albertcito.com/es/grown#sample')
    expect(pressVisibleCopy('es')).not.toMatch(/Para entrevistadores que ya terminaron el libro|Traer de vuelta al hombre que ella mató|si me diste un alma/)
    expect(copy.seoTitle).not.toMatch(/si me diste un alma|hombre que ella mató|Hay spoilers|Después de terminar el libro/i)
    expect(copy.seoDescription).not.toMatch(/si me diste un alma|hombre que ella mató|Hay spoilers|Después de terminar el libro/i)
    expect(copy.ogAlt).not.toMatch(/si me diste un alma|hombre que ella mató|Hay spoilers|Después de terminar el libro/i)
    expect(pressVisibleCopy('es')).not.toMatch(/Preguntas que puedes robar|autopublicarte en vez de buscar una editorial/i)
    expect(pressVisibleCopy('es')).not.toMatch(/\bEstado\b/)
    expect(copy.seoTitle).not.toMatch(/\bEstado\b/)
    expect(copy.seoDescription).not.toMatch(/\bEstado\b/)
    expect(pressVisibleCopy('es')).not.toMatch(/press sheet|plain-text|ready to copy|texto plano|listo para copiar/i)
    expect(readFileSync(resolve(process.cwd(), 'public/images/grown-cover-es.jpg')).subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]))
    expect(discussionPages.es.summaryHeading).toBe('Qué hace diferente a Grown')
    expect(discussionPages.es.summaryParagraphs).toEqual(spanishDifference)
  })

  it('renders italics and bold from the press markers', () => {
    expect(pressTextParts(pressPage.intro)).toEqual([
      { italic: false, bold: false, text: 'Everything a journalist, podcaster, or reviewer needs about ' },
      { italic: true, bold: false, text: 'Grown' },
      { italic: false, bold: false, text: ' — in one place.' }
    ])
    expect(pressTextParts(pressPages.es.intro)).toEqual([
      { italic: false, bold: false, text: 'Todo lo que un periodista, podcaster o reseñista necesita sobre ' },
      { italic: true, bold: false, text: 'Grown' },
      { italic: false, bold: false, text: ', en un solo lugar.' }
    ])
    expect(pressTextParts('**Is she a person?** — What personhood means')).toEqual([
      { italic: false, bold: true, text: 'Is she a person?' },
      { italic: false, bold: false, text: ' — What personhood means' }
    ])
  })

  it('lists both press URLs in the sitemap', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8')
    expect(sitemap).toContain('https://albertcito.com/grown/press/')
    expect(sitemap).toContain('https://albertcito.com/es/grown/press/')
  })

  it('reuses the discussion summary instead of storing a second copy', () => {
    const pressVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/press.vue'), 'utf8')
    const discussionVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/discussion.vue'), 'utf8')
    const pressData = readFileSync(resolve(process.cwd(), 'app/data/pressPage.ts'), 'utf8')
    expect(pressVue).toContain('<GrownDifferenceSection />')
    expect(pressVue).toContain('copy.finishedBookHeading')
    expect(pressVue).toContain('copy.finishedBookHref')
    expect(pressVue).toContain('copy.sampleHref')
    expect(pressVue).toContain('print:bg-white')
    expect(pressVue).toContain('print:text-black')
    expect(pressVue).toContain('print:border-gray-300')
    expect(pressVue).toContain('print:shadow-none')
    expect(pressVue).toContain('print:hidden')
    expect(pressVue).toContain('<SiteFooter class="print:hidden" />')
    expect(pressVue).toContain('print:py-6')
    expect(pressVue).toContain('print:leading-normal')
    expect(pressVue).toContain('print:text-4xl')
    expect(pressVue).toContain('print:text-2xl')
    expect(pressVue).not.toContain('spoilerHeading')
    expect(pressVue).not.toContain('<details')
    expect(pressVue).toContain('copy.coverSrc')
    expect(pressVue).not.toContain('grown-social-og-en.jpg')
    expect(pressVue).not.toContain('grown-social-og-es.jpg')
    const pressSeoSource = readFileSync(resolve(process.cwd(), 'app/composables/usePressSeo.ts'), 'utf8')
    expect(pressSeoSource).toContain('hreflang: \'es\'')
    expect(pressSeoSource).toContain('copy.value.ogSrc')
    expect(discussionVue).toContain('<GrownDifferenceSection />')
    expect(pressData).not.toContain('What makes Grown different')
    expect(pressData).not.toContain('Qué hace diferente a Grown')
    expect(pressData).not.toContain(discussionPages.en.summaryParagraphs[0])
    expect(pressData).not.toContain(discussionPages.es.summaryParagraphs[0])
    expect(discussionPages.en.summaryHeading).toBe('What makes Grown different')
    expect(discussionPages.en.summaryParagraphs).toHaveLength(5)
    expect(discussionPages.es.summaryParagraphs).toHaveLength(5)
  })

  it('reads the author bio from the shared source used by the homepage', () => {
    const aboutVue = readFileSync(resolve(process.cwd(), 'app/components/about/AboutSection.vue'), 'utf8')
    const pressVue = readFileSync(resolve(process.cwd(), 'app/pages/grown/press.vue'), 'utf8')
    const authorBioVue = readFileSync(resolve(process.cwd(), 'app/components/book/AuthorBio.vue'), 'utf8')
    const pressData = readFileSync(resolve(process.cwd(), 'app/data/pressPage.ts'), 'utf8')
    const english = readFileSync(resolve(process.cwd(), 'i18n/locales/en.json'), 'utf8')
    const spanish = readFileSync(resolve(process.cwd(), 'i18n/locales/es.json'), 'utf8')
    expect(aboutVue).toContain('<AuthorBio />')
    expect(pressVue).toContain('<AuthorBio />')
    expect(authorBioVue).toContain('authorBioParts')
    expect(aboutVue).not.toContain('about.authorBody')
    expect(pressVue).not.toContain('grownTitleParts')
    expect(pressData).toContain('authorBios.en')
    expect(pressData).toContain('authorBios.es')
    expect(pressData).not.toContain(authorBios.en)
    expect(pressData).not.toContain(authorBios.es)
    expect(english).not.toContain(authorBios.en)
    expect(spanish).not.toContain(authorBios.es)
    expect(pressPage.authorBio).toBe(authorBios.en)
    expect(pressCopyFor('es').authorBio).toBe(authorBios.es)
    expect(authorBioParts('en')).toEqual([
      { kind: 'text', text: 'Albert Tjornehoj writes science fiction about personhood, freedom, and care that cannot be forced. A Chilean immigrant and Christian living in Hamilton, Massachusetts, he works in IT and volunteers with Open Door Immigration Services in Beverly. His first novel, ' },
      { kind: 'book', text: 'Grown' },
      { kind: 'text', text: ', is published simultaneously in English and Spanish. Off the page, he plays soccer and spends time with his wife and young son. He is available for interviews in either language: ' },
      { kind: 'link', text: 'albertcito.com/grown', href: '/grown/' }
    ])
    expect(authorBioParts('es')).toEqual([
      { kind: 'text', text: 'Albert Tjornehoj escribe ciencia ficción sobre la persona, la libertad y el cuidado que no se puede obligar. Inmigrante chileno y cristiano, vive en Hamilton, Massachusetts, trabaja en tecnología y es voluntario en Open Door Immigration Services, en Beverly. Su primera novela, ' },
      { kind: 'book', text: 'Grown' },
      { kind: 'text', text: ', se publica simultáneamente en inglés y español. Fuera de la página, juega fútbol y pasa tiempo con su esposa y su hijo pequeño. Está disponible para entrevistas en ambos idiomas: ' },
      { kind: 'link', text: 'albertcito.com/es/grown', href: '/es/grown/' }
    ])
  })
})
