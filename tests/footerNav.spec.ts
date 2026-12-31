import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { footerNav, footerNavFor, footerNavIsCurrent } from '../app/data/footerNav'

const routeFiles: Record<string, string> = {
  '/grown/': 'app/pages/grown/index.vue',
  '/es/grown/': 'app/pages/grown/index.vue',
  '/grown/discussion/': 'app/pages/grown/discussion.vue',
  '/es/grown/discussion/': 'app/pages/grown/discussion.vue',
  '/grown/library/': 'app/pages/grown/library.vue',
  '/grown/press/': 'app/pages/grown/press.vue',
  '/es/grown/press/': 'app/pages/grown/press.vue'
}

describe('footer navigation', () => {
  it('lists the Grown pages in one English and Spanish menu', () => {
    expect(footerNav.en.links.map(link => [link.label, link.href])).toEqual([
      ['Grown', '/grown/'],
      ['Discussion Groups', '/grown/discussion/'],
      ['For Librarians', '/grown/library/'],
      ['Press & Media Kit', '/grown/press/'],
      ['Edición en español', '/es/grown/']
    ])
    expect(footerNav.es.links.map(link => [link.label, link.href])).toEqual([
      ['Grown', '/es/grown/'],
      ['Grupos de conversación', '/es/grown/discussion/'],
      ['Para bibliotecas', '/grown/library/'],
      ['Prensa', '/es/grown/press/'],
      ['English edition', '/grown/']
    ])
    expect(footerNavFor('es')).toBe(footerNav.es)
    expect(footerNavFor('en')).toBe(footerNav.en)
  })

  it('links only to existing pages and leaves print redirects out', () => {
    const hrefs = [...footerNav.en.links, ...footerNav.es.links].map(link => link.href)

    for (const href of hrefs) {
      const file = routeFiles[href]
      expect(file, href).toBeDefined()
      expect(existsSync(resolve(process.cwd(), file))).toBe(true)
      expect(href.endsWith('/')).toBe(true)
    }

    expect(hrefs.join('\n')).not.toMatch(/from-discussion|from-library|from-book|ai-reviews/)
    expect(existsSync(resolve(process.cwd(), 'app/pages/grown/library.vue'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'app/pages/es/grown/library.vue'))).toBe(false)
  })

  it('marks the current footer link from the path', () => {
    expect(footerNavIsCurrent('/grown/press/', '/grown/press/')).toBe(true)
    expect(footerNavIsCurrent('/grown/press', '/grown/press/')).toBe(true)
    expect(footerNavIsCurrent('/es/grown/press/', '/es/grown/press/')).toBe(true)
    expect(footerNavIsCurrent('/grown/library/', '/grown/library/')).toBe(true)
    expect(footerNavIsCurrent('/grown/', '/grown/discussion/')).toBe(false)
  })

  it('renders the shared menu in the footer without changing the header', () => {
    const footer = readFileSync(resolve(process.cwd(), 'app/components/site/SiteFooter.vue'), 'utf8')
    const header = readFileSync(resolve(process.cwd(), 'app/components/nav/SiteNav.vue'), 'utf8')

    expect(footer).toContain('footerNavFor')
    expect(footer).toContain('aria-current')
    expect(footer).toContain('t(\'footer.privacy\')')
    expect(header).not.toContain('footerNav')
    expect(header).not.toContain('/grown/press/')
    expect(header).not.toContain('/grown/library/')
  })
})
