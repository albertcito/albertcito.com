/**
 * Direct paperback sales. Preview is on so the button is visible.
 * Restore the flag to false and empty the URLs before merge.
 */
export const directSalesEnabled = true

/** Preview placeholders until the Payhip pages exist. */
export const payhipUrlEn = '#'

export const payhipUrlEs = '#'

/** The Payhip URL for this language, or empty when direct sales are off or the URL is not set. */
export function directSalesHref(locale: string): string {
  if (!directSalesEnabled) {
    return ''
  }

  return locale === 'es' ? payhipUrlEs : payhipUrlEn
}
