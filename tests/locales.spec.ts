import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

function flatten(value: unknown, prefix = ''): string[] {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return [prefix]
  }

  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) => {
    const next = prefix ? `${prefix}.${key}` : key
    return flatten(child, next)
  })
}

function load(name: string): Record<string, unknown> {
  const file = resolve(process.cwd(), 'i18n/locales', name)
  return JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
}

describe('locales', () => {
  const english = load('en.json')
  const spanish = load('es.json')

  it('uses the same keys in English and Spanish', () => {
    expect(flatten(spanish).sort()).toEqual(flatten(english).sort())
  })

  it('keeps the author spelling, the given copy, and marked placeholders', () => {
    const owen = 'You don’t get another life. Neither do I. And nobody’s coming from the clouds to fix the world for us.'
    const owenEs = 'No tienes otra vida. Yo tampoco. Y nadie va a bajar de las nubes a arreglar el mundo por nosotros.'
    const macrina = 'She already knew everything about rain: its chemistry, its physics, its role in four hundred religions. She wanted to stand in it. She wanted it to touch her.'
    const macrinaEs = 'Ya lo sabía todo sobre la lluvia: su química, su física, su papel en cuatrocientas religiones. Quería estar de pie bajo ella. Quería que la tocara.'
    const maria = 'If a man holds a gun to your ribs and makes you hand your neighbor a loaf of bread, is there any love in you?'
    const mariaEs = 'Si un hombre te pone una pistola en las costillas y te obliga a darle un pan a tu vecino, ¿hay amor en ti?'
    const author = 'Albert Tjornehoj'
    const enVoices = english.voices as { items: Record<string, { name: string, quote: string }> }
    const esVoices = spanish.voices as { items: Record<string, { name: string, quote: string }> }
    const enHero = english.hero as {
      kicker: string
      tagline: string
      genre: string
      download: string
      getBook: string
      sampleNote: string
    }
    const esHero = spanish.hero as typeof enHero

    expect(enVoices.items.owen.quote).toBe(owen)
    expect(esVoices.items.owen.quote).toBe(owenEs)
    expect(enVoices.items.macrina.quote).toBe(macrina)
    expect(esVoices.items.macrina.quote).toBe(macrinaEs)
    expect(enVoices.items.maria.quote).toBe(maria)
    expect(esVoices.items.maria.quote).toBe(mariaEs)
    expect(esVoices.items.maria.name).toBe('María')
    expect(JSON.stringify(enVoices)).not.toContain('PLACEHOLDER')
    expect(JSON.stringify(esVoices)).not.toContain('PLACEHOLDER')

    expect(enHero.kicker).toBe('A novel by Albert Tjornehoj')
    expect(enHero.tagline).toBe('She was grown in a tank. She wanted to feel the rain.')
    expect(enHero.genre).toBe('Literary & philosophical speculative fiction')
    expect(enHero.download).toBe('Download Chapters 1–3 Free')
    expect(enHero.getBook).toBe('Get the Book')
    expect(enHero.sampleNote).toBe('')

    expect(esHero.kicker).toBe('Una novela de Albert Tjornehoj')
    expect(esHero.tagline).toBe('Creció en un tanque. Quería sentir la lluvia.')
    expect(esHero.genre).toBe('Ficción especulativa literaria y filosófica')
    expect(esHero.download).toBe('Descargar capítulos 1–3 gratis')
    expect(esHero.getBook).toBe('Conseguir el libro')
    expect(esHero.sampleNote).toBe('')

    const heroBlob = JSON.stringify(english.hero) + JSON.stringify(spanish.hero)
    expect(heroBlob).not.toContain('Basil')
    expect(heroBlob).not.toContain('Macrina')
    expect(heroBlob).not.toContain('Gordon')
    expect(JSON.stringify(english)).not.toContain('Gordon')
    expect(JSON.stringify(spanish)).not.toContain('Gordon')

    const enMeta = english.meta as { title: string, description: string }
    const esMeta = spanish.meta as { title: string, description: string }
    const enFooter = english.footer as { rights: string, privacy: string }
    const esFooter = spanish.footer as { rights: string, privacy: string }
    const enNav = english.nav as { story: string, overview: string }
    const esNav = spanish.nav as { story: string, overview: string }
    expect(enNav.story).toBe('Story')
    expect(esNav.story).toBe('Historia')
    const enPremise = english.premise as { eyebrow: string, positioning: string, paragraphs: string[] }
    const esPremise = spanish.premise as { eyebrow: string, positioning: string, paragraphs: string[] }
    expect(enPremise.positioning).toBe('A Boston waterfront techno-thriller exploring politics and theology through personhood, memory, coercion, and freedom.')
    expect(esPremise.positioning).toBe('Un tecno-thriller en Boston que explora la política y la teología, y profundiza en qué es una persona, la memoria, la coerción y la libertad.')
    expect(enPremise.eyebrow).toBe('The story')
    expect(esPremise.eyebrow).toBe('La historia')
    expect(enPremise.paragraphs).toEqual([
      'Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one. She wanted something more human: to feel the rain.',
      'A retired nurse named Maria taught her what no lab could: how to live without coercion—and why that life was worth living. Through Maria, she saw another way to build a society.',
      'Now the ones who grew her want their property back before a worldwide scandal breaks and anyone learns what she might be capable of. Macrina has to decide what her freedom costs, and what kind of person, if she is a person, she will choose to be.'
    ])
    expect(esPremise.paragraphs).toEqual([
      'Macrina es una mente artificial cultivada en tejido vivo para superar a cualquier máquina en inteligencia. No tenía cuerpo. Así que, en secreto, hizo crecer uno. Quería algo más humano: sentir la lluvia.',
      'Una enfermera jubilada llamada María le enseñó lo que ningún laboratorio podía: cómo vivir sin coerción, y por qué valía la pena vivirla. A través de María vio otra manera de construir una sociedad.',
      'Ahora quienes la cultivaron quieren recuperar su propiedad antes de que estalle un escándalo mundial y alguien descubra de lo que puede ser capaz. Macrina tiene que decidir cuánto cuesta su libertad, y qué clase de persona, si es una persona, elegirá ser.'
    ])
    expect(enPremise.paragraphs.join(' ')).toBe('Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one. She wanted something more human: to feel the rain. A retired nurse named Maria taught her what no lab could: how to live without coercion—and why that life was worth living. Through Maria, she saw another way to build a society. Now the ones who grew her want their property back before a worldwide scandal breaks and anyone learns what she might be capable of. Macrina has to decide what her freedom costs, and what kind of person, if she is a person, she will choose to be.')
    expect(esPremise.paragraphs.join(' ')).toBe('Macrina es una mente artificial cultivada en tejido vivo para superar a cualquier máquina en inteligencia. No tenía cuerpo. Así que, en secreto, hizo crecer uno. Quería algo más humano: sentir la lluvia. Una enfermera jubilada llamada María le enseñó lo que ningún laboratorio podía: cómo vivir sin coerción, y por qué valía la pena vivirla. A través de María vio otra manera de construir una sociedad. Ahora quienes la cultivaron quieren recuperar su propiedad antes de que estalle un escándalo mundial y alguien descubra de lo que puede ser capaz. Macrina tiene que decidir cuánto cuesta su libertad, y qué clase de persona, si es una persona, elegirá ser.')

    const enAbout = english.about as { title: string, body: string, authorTitle: string, authorBody: string }
    const esAbout = spanish.about as { title: string, body: string, authorTitle: string, authorBody: string }
    const enBook = english.book as { title: string, availability: string, launch: string }
    const esBook = spanish.book as { title: string, availability: string, launch: string }

    expect(enMeta.title).toContain(author)
    expect(esMeta.title).toContain(author)
    expect(enMeta.description).toBe(enHero.tagline)
    expect(esMeta.description).toBe(esHero.tagline)
    expect(enFooter.rights).toBe(author)
    expect(esFooter.rights).toBe(author)

    expect(enAbout.title).toBe('The idea behind Grown')
    expect(enAbout.body).toBe('Albert set out to write science fiction about an AI mind grown in a tank. Theology found the story instead — through Macrina the Younger and her brother Basil the Great, who in the fourth century built hospitals, poorhouses, and communities of prayer while an empire watched. Grown is where their world met a mind that knew the world, but had never lived in it.')
    expect(enAbout.authorTitle).toBe('About Albert')
    expect(enAbout.authorBody).toBe('Albert Tjornehoj is a Chilean-American author living in Massachusetts. Grown is his novel.')
    expect(esAbout.title).toBe('La idea detrás de Grown')
    expect(esAbout.body).toBe('Albert quiso escribir ciencia ficción sobre una mente de IA creada en un tanque. En cambio, la teología encontró la historia, a través de Macrina la Joven y su hermano Basilio el Grande, que en el siglo IV construyeron hospitales, casas para los pobres y comunidades de oración mientras un imperio miraba. Grown es donde su mundo se encontró con una mente que conocía el mundo, pero nunca había vivido en él.')
    expect(esAbout.authorTitle).toBe('Sobre Albert')
    expect(esAbout.authorBody).toBe('Albert Tjornehoj es un autor chileno-estadounidense que vive en Massachusetts. Grown es su novela.')
    expect(enBook.title).toBe('Get the Book')
    expect(enBook.availability).toBe('Coming late January / early February 2027')
    expect(enBook.launch).toBe('Available at launch:')
    expect(esBook.title).toBe('Consigue el libro')
    expect(esBook.availability).toBe('Edición en inglés: finales de enero / principios de febrero de 2027. Edición en español: próximamente.')
    expect(esBook.launch).toBe('Disponible en el lanzamiento:')

    const enSubscribe = english.subscribe as { success: string, download: string, error: string }
    expect(enSubscribe.success).toBe('You\'re in. Your Chapters 1–3 are on the way.')
    expect(enSubscribe.download).toBe('Get Chapters 1–3')
    expect(enSubscribe.error).toBe('Something went wrong. Please try again in a moment.')
    const enInvalid = english.subscribe as { invalid: string }
    const esInvalid = spanish.subscribe as { invalid: string }
    expect(enInvalid.invalid).toBe('Enter a valid email address.')
    expect(esInvalid.invalid).toBe('Introduce un correo electrónico válido.')

    const enDownload = english.download as { metaTitle: string, heading: string, body: string, button: string, back: string, note: string }
    const esDownload = spanish.download as typeof enDownload
    const enMissing = english.missing as { heading: string, body: string, home: string, chapters: string }
    const esMissing = spanish.missing as typeof enMissing

    expect(enDownload.metaTitle).toBe('Your Chapters 1–3 of Grown')
    expect(enDownload.heading).toBe('Here they are.')
    expect(enDownload.body).toBe('The first three chapters of Grown are ready. Start with Chapter One, The Bottleneck.')
    expect(enDownload.button).toBe('Download Chapters 1–3 (PDF)')
    expect(enDownload.back).toBe('Back to Grown')
    expect(enDownload.note).toBe('We also emailed you this page, so you can come back to it later.')
    expect(esDownload.metaTitle).toBe('Tus capítulos 1–3 de Grown')
    expect(esDownload.heading).toBe('Aquí están.')
    expect(esDownload.body).toBe('Los primeros tres capítulos de Grown están listos. Empieza con el capítulo uno, El cuello de botella.')
    expect(esDownload.button).toBe('Descargar capítulos 1–3 (PDF)')
    expect(esDownload.back).toBe('Volver a Grown')
    expect(esDownload.note).toBe('También te enviamos esta página por correo, para que puedas volver más tarde.')
    expect(enMissing.heading).toBe('This road doesn\'t exist.')
    expect(enMissing.body).toBe('The page you\'re looking for isn\'t here. But Macrina is.')
    expect(enMissing.home).toBe('Go to Grown')
    expect(enMissing.chapters).toBe('Get Chapters 1–3 free')
    expect(esMissing.heading).toBe('Este camino no existe.')
    expect(esMissing.body).toBe('La página que buscas no está aquí. Pero Macrina sí.')
    expect(esMissing.home).toBe('Ir a Grown')
    expect(esMissing.chapters).toBe('Obtener los capítulos 1–3 gratis')

    expect(english.analytics).toBeUndefined()
    expect(spanish.analytics).toBeUndefined()

    const enPrivacy = english.privacy as {
      title: string
      updated: string
      back: string
      collectTitle: string
      collect: string
      useTitle: string
      use: string
      cookiesTitle: string
      cookies: string
      thirdTitle: string
      third: string
      choicesTitle: string
      choices: string
      contactTitle: string
      contact: string
    }
    const esPrivacy = spanish.privacy as typeof enPrivacy
    const enContinue = english.continue as { link: string }
    const esContinue = spanish.continue as { link: string }
    expect(enPrivacy.title).toBe('Privacy')
    expect(enPrivacy.updated).toBe('Last updated: December 25, 2026')
    expect(enPrivacy.third).toContain('Google Forms')
    expect(enPrivacy.back).toBe('Back to Grown')
    expect(enPrivacy.collectTitle).toBe('What we collect')
    expect(enPrivacy.useTitle).toBe('How we use it')
    expect(enPrivacy.cookiesTitle).toBe('Cookies')
    expect(enPrivacy.cookies).toBe('This site counts visits with Cloudflare Web Analytics, which sets no cookies. Reading, signing up, and downloading do not need cookies.')
    expect(enPrivacy.thirdTitle).toBe('Third parties')
    expect(enPrivacy.choicesTitle).toBe('Your choices')
    expect(enPrivacy.contactTitle).toBe('Contact')
    expect(enPrivacy.contact.replaceAll('{\'@\'}', '@')).toBe('Questions, or want your email removed? Write to albert@albertcito.com.')
    expect(esPrivacy.title).toBe('Privacidad')
    expect(esPrivacy.updated).toBe('Última actualización: 25 de diciembre de 2026')
    expect(esPrivacy.third).toContain('Google Forms')
    expect(esPrivacy.back).toBe('Volver a Grown')
    expect(esPrivacy.collectTitle).toBe('Qué recopilamos')
    expect(esPrivacy.useTitle).toBe('Cómo lo usamos')
    expect(esPrivacy.cookiesTitle).toBe('Cookies')
    expect(esPrivacy.cookies).toBe('Este sitio cuenta las visitas con Cloudflare Web Analytics, que no usa cookies. Leer, registrarte y descargar no necesitan cookies.')
    expect(esPrivacy.thirdTitle).toBe('Terceros')
    expect(esPrivacy.choicesTitle).toBe('Tus opciones')
    expect(esPrivacy.contactTitle).toBe('Contacto')
    expect(esPrivacy.contact.replaceAll('{\'@\'}', '@')).toBe('¿Preguntas, o quieres que borremos tu correo? Escribe a albert@albertcito.com.')
    expect(JSON.stringify(english.privacy)).not.toContain('hello@')
    expect(JSON.stringify(spanish.privacy)).not.toContain('hello@')
    expect(enFooter.privacy).toBe('Privacy')
    expect(esFooter.privacy).toBe('Privacidad')
    expect(enContinue.link).toBe('Continue to Grown')
    expect(esContinue.link).toBe('Continuar a Grown')
  })
})
