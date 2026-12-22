/**
 * The printed book's QR codes point at /from-book and /es/from-book.
 * Each page sends the reader on to the book's home page.
 */
export const fromBookDestinations = {
  en: '/grown/',
  es: '/es/grown/'
} as const

/** Wait after the load event so the analytics beacon can send the visit. */
export const fromBookDelayMs = 400

/** Redirect anyway if the load event is slow, so a scan never gets stuck. */
export const fromBookMaxWaitMs = 3000

export function fromBookDestinationFor(locale: string): string {
  return locale === 'es' ? fromBookDestinations.es : fromBookDestinations.en
}

/**
 * Inline script for the redirect pages.
 * location.replace keeps the redirect page out of the Back button history.
 */
export function fromBookRedirectScript(destination: string): string {
  const target = JSON.stringify(destination)
  return `(function(){var done=false;var go=function(){if(done)return;done=true;location.replace(${target})};var wait=function(){setTimeout(go,${fromBookDelayMs})};if(document.readyState==='complete'){wait()}else{addEventListener('load',wait)}setTimeout(go,${fromBookMaxWaitMs})})()`
}
