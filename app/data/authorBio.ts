export const authorBios = {
  en: 'Albert Tjornehoj writes science fiction about personhood, freedom, and care that cannot be forced. A Chilean immigrant and Christian living in Hamilton, Massachusetts, he works in IT and volunteers with Open Door Immigration Services in Beverly. His first novel, Grown, is published simultaneously in English and Spanish. Off the page, he plays soccer and spends time with his wife and young son. He is available for interviews in either language: albertcito.com/grown',
  es: 'Albert Tjornehoj escribe ciencia ficción sobre la persona, la libertad y el cuidado que no se puede obligar. Inmigrante chileno y cristiano, vive en Hamilton, Massachusetts, trabaja en tecnología y es voluntario en Open Door Immigration Services, en Beverly. Su primera novela, Grown, se publica simultáneamente en inglés y español. Fuera de la página, juega fútbol y pasa tiempo con su esposa y su hijo pequeño. Está disponible para entrevistas en ambos idiomas: albertcito.com/es/grown'
} as const

export const authorBioLinks = {
  en: {
    label: 'albertcito.com/grown',
    href: '/grown/'
  },
  es: {
    label: 'albertcito.com/es/grown',
    href: '/es/grown/'
  }
} as const

export type AuthorBioPart
  = | { kind: 'text', text: string }
    | { kind: 'book', text: 'Grown' }
    | { kind: 'link', text: string, href: string }

export function authorBioFor(locale: string): string {
  return locale === 'es' ? authorBios.es : authorBios.en
}

export function authorBioLinkFor(locale: string): { label: string, href: string } {
  return locale === 'es' ? authorBioLinks.es : authorBioLinks.en
}

export function authorBioParts(locale: string): AuthorBioPart[] {
  const text = authorBioFor(locale)
  const link = authorBioLinkFor(locale)

  if (!text.endsWith(link.label)) {
    throw new Error(`Author bio for ${locale === 'es' ? 'es' : 'en'} must end with ${link.label}`)
  }

  const body = text.slice(0, -link.label.length)
  const parts: AuthorBioPart[] = body.split(/(Grown)/).filter(part => part.length > 0).map((part) => {
    if (part === 'Grown') {
      return { kind: 'book', text: 'Grown' }
    }

    return { kind: 'text', text: part }
  })

  parts.push({ kind: 'link', text: link.label, href: link.href })
  return parts
}
