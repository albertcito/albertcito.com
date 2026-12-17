export type RetailerFormat = 'ebook' | 'paperback' | 'audiobook'

export type RetailerStatus = 'planned' | 'live' | 'hidden'

export type Retailer = {
  name: string
  format: RetailerFormat
  /**
   * Iconify name, usually `simple-icons:*`.
   * Empty when Simple Icons has no mark for this store. Do not invent a logo.
   */
  icon: string
  /**
   * TODO: store URL. Leave this empty until the listing exists.
   */
  url: string
  /**
   * planned: visible, muted, no action
   * live: real link
   * hidden: not rendered
   */
  status: RetailerStatus
}

// TODO: set url and status "live" when each store listing exists.
export const retailers: readonly Retailer[] = [
  { name: 'Amazon Kindle', format: 'ebook', icon: 'simple-icons:amazon', url: '', status: 'planned' },
  { name: 'Apple Books', format: 'ebook', icon: 'simple-icons:apple', url: '', status: 'planned' },
  { name: 'Google Play', format: 'ebook', icon: 'simple-icons:googleplay', url: '', status: 'planned' },
  { name: 'Amazon', format: 'paperback', icon: 'simple-icons:amazon', url: '', status: 'planned' },
  { name: 'Spotify', format: 'audiobook', icon: 'simple-icons:spotify', url: '', status: 'hidden' },
  { name: 'Google Play', format: 'audiobook', icon: 'simple-icons:googleplay', url: '', status: 'hidden' },
  { name: 'Apple Books', format: 'audiobook', icon: 'simple-icons:apple', url: '', status: 'hidden' },
  { name: 'Kobo', format: 'audiobook', icon: 'simple-icons:rakutenkobo', url: '', status: 'hidden' },
  { name: 'Libro.fm', format: 'audiobook', icon: '', url: '', status: 'hidden' },
  { name: 'Chirp', format: 'audiobook', icon: '', url: '', status: 'hidden' },
  { name: 'Barnes & Noble', format: 'audiobook', icon: '', url: '', status: 'hidden' },
  { name: 'Everand', format: 'audiobook', icon: '', url: '', status: 'hidden' }
]

export const retailerFormats: readonly RetailerFormat[] = ['ebook', 'paperback', 'audiobook']

export function retailerIsLive(retailer: Retailer): boolean {
  return retailer.status === 'live' && retailer.url.length > 0
}
