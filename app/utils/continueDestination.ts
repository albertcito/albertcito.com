/**
 * Where the continue pages send the reader.
 * The sample PDFs link to `/grown/continue` and `/es/grown/continue`
 * with `?utm_source=sample-pdf`. Change these values when the book
 * has a store. The PDFs stay pointed at the continue pages.
 */
export const launchListId = 'get-the-book'

/**
 * Where the header and hero "Get the Book" buttons scroll.
 * The sample signup until a store link is live, then launchListId.
 */
export const getTheBookTargetId = 'sample'

export const continueDestinations = {
  en: `/grown/#${launchListId}`,
  es: `/es/grown/#${launchListId}`
} as const

export function continueDestinationFor(locale: string): string {
  return locale === 'es' ? continueDestinations.es : continueDestinations.en
}

export function continueTarget(destination: string, search: string, origin = 'https://albertcito.com'): string {
  const target = new URL(destination, origin)
  const incoming = new URLSearchParams(search)

  incoming.forEach((value, key) => {
    target.searchParams.append(key, value)
  })

  return target.href
}

export function continueRedirectScript(destination: string): string {
  return `(function(){var destination=${JSON.stringify(destination)};var target=new URL(destination,location.origin);new URLSearchParams(location.search).forEach(function(value,key){target.searchParams.append(key,value)});var link=document.querySelector("[data-continue]");if(link)link.href=target.href;location.replace(target.href)})()`
}
