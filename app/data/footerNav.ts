export type FooterNavLink = {
  href: string
  label: string
}

export type FooterNavMenu = {
  label: string
  links: readonly FooterNavLink[]
}

export const footerNav = {
  en: {
    label: 'Pages',
    links: [
      { href: '/grown/', label: 'Grown' },
      { href: '/grown/discussion/', label: 'Discussion Groups' },
      { href: '/grown/library/', label: 'For Librarians' },
      { href: '/grown/press/', label: 'Press & Media Kit' },
      { href: '/es/grown/', label: 'Edición en español' }
    ]
  },
  es: {
    label: 'Páginas',
    links: [
      { href: '/es/grown/', label: 'Grown' },
      { href: '/es/grown/discussion/', label: 'Grupos de conversación' },
      { href: '/grown/library/', label: 'Para bibliotecas' },
      { href: '/es/grown/press/', label: 'Prensa' },
      { href: '/grown/', label: 'English edition' }
    ]
  }
} as const satisfies Record<'en' | 'es', FooterNavMenu>

export function footerNavFor(locale: string): FooterNavMenu {
  return locale === 'es' ? footerNav.es : footerNav.en
}

export function footerNavPath(path: string): string {
  if (path === '/') {
    return '/'
  }

  return path.endsWith('/') ? path : `${path}/`
}

export function footerNavIsCurrent(path: string, href: string): boolean {
  return footerNavPath(path) === href
}
