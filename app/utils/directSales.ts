/**
 * Direct paperback sales. Edit this file to turn the button on.
 * Leave the flag false until the Payhip pages exist.
 */
export const directSalesEnabled = false

/** Payhip product URLs. Leave empty until the pages exist. */
export const payhipUrlEn = ''

export const payhipUrlEs = ''

/** The Payhip URL for this language, or empty when direct sales are off or the URL is not set. */
export function directSalesHref(locale: string): string {
  if (!directSalesEnabled) {
    return ''
  }

  return locale === 'es' ? payhipUrlEs : payhipUrlEn
}
