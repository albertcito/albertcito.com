export const authorBios = {
  en: 'Albert Tjornehoj is a Chilean immigrant and Christian living in Hamilton, Massachusetts. He works in IT and volunteers with Open Door Immigration Services in Beverly, serving immigrant neighbors. Grown, his first novel, is published simultaneously in English and Spanish. He spends his free time with his wife and young son, and playing soccer. He is available for interviews in either language.',
  es: 'Albert Tjornehoj es un inmigrante chileno y cristiano que vive en Hamilton, Massachusetts. Trabaja en informática y es voluntario en Open Door Immigration Services en Beverly, donde sirve a vecinos inmigrantes. Grown, su primera novela, se publica simultáneamente en inglés y español. Pasa su tiempo libre con su esposa y su hijo pequeño, y jugando fútbol. Está disponible para entrevistas en ambos idiomas.'
} as const

export function authorBioFor(locale: string): string {
  return locale === 'es' ? authorBios.es : authorBios.en
}
