import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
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
  'Ese es el argumento central de la novela: la inteligencia no hace bueno a nadie. El conocimiento no produce sabiduría automáticamente, y el poder no produce justicia. La fuerza no puede fabricar los bienes que dice producir: el cuidado obligado puede mover pan, dinero o cuerpos, y puede producir obediencia; no crea amor, misericordia, justicia ni virtud. La verdadera bondad moral requiere la libertad de elegirla. La libertad, en *Grown*, no es simplemente hacer lo que uno quiere.',
  'Así que la colisión central no es humanos contra máquinas, sino coacción contra cuidado voluntario. Frente al poder institucional, la novela pone el ejemplo de María, el hospital de Basilio y los bomberos voluntarios de Chile: gente construyendo algo mejor con servicio voluntario en vez de obligación. El argumento se explora tanto en actos ordinarios de bondad como en las conversaciones filosóficas de la novela. Qué es una persona, la novela sí lo responde. Si Macrina lo es, lo deja al lector.',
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
    expect(pressPage.authorBio).toContain('He is available for interviews in either language.')
    expect(pressPage.topicsHeading).toBe('Interview Topics')
    expect(pressPage.questionsHeading).toBe('Questions You Can Use')
    expect(pressVisibleCopy()).not.toMatch(/Topics I Can Talk About|Conversation Starters/)
    expect(pressPage.questions).toEqual([
      'Many AI stories ask whether the machine will rebel, or whether it can become human. Yours asks something else. What?',
      'Macrina can out-think every machine, and what she wants is to feel the rain. Why something so small?',
      'Maria teaches her that care cannot be forced. Can a society be built on that — or does it only work in one kitchen?',
      'How did a fourth-century hospital end up inside a novel about artificial intelligence?'
    ])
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
    expect(copy.facts.find(fact => fact.label === 'Editorial')?.value).toBe('Albertcito Press, Hamilton, Massachusetts')
    expect(copy.facts.find(fact => fact.label === 'Publicación')?.value).toBe(book.publicationDateEs)
    expect(copy.facts.find(fact => fact.label === 'Edición en inglés')?.value).toBe(`${book.english.pages} páginas, ${book.english.trimEs}, ${book.english.price} — ISBN ${book.english.isbn} · LCCN ${book.english.lccn}`)
    expect(copy.facts.find(fact => fact.label === 'Edición en español')?.value).toBe(`${book.spanish.pages} páginas, ${book.spanish.trimEs}, ${book.spanish.price} — ISBN ${book.spanish.isbn} · LCCN ${book.spanish.lccn}`)
    expect(copy.facts.find(fact => fact.label === 'Sitio web')?.value).toBe(book.websiteEs)
    expect(copy.facts.find(fact => fact.label === 'También disponible como ebook')?.value).toBe('Inglés y español')
    expect(copy.coverSrc).toBe('/images/grown-cover-es.jpg')
    expect(copy.ogSrc).toBe('/images/grown-cover-es.jpg')
    expect(copy.topicsHeading).toBe('Temas para la entrevista')
    expect(copy.questionsHeading).toBe('Preguntas que puedes usar')
    expect(pressVisibleCopy('es')).not.toMatch(/Temas de los que puedo hablar|Para empezar la conversación/)
    expect(copy.questions).toHaveLength(4)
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
    expect(discussionPages.en.summaryParagraphs).toHaveLength(6)
    expect(discussionPages.es.summaryParagraphs).toHaveLength(6)
  })
})
