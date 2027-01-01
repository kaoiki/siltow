/**
 * Single source of truth for everything the shared shells (AppHeader / AppFooter)
 * render. Pages pass these down — or override them — so the shell stays generic.
 *
 * `href` values are plain URLs on purpose: `@nuxt/ui/vite` is configured with
 * `router: false`, so links are real anchors. When vue-router lands, only the
 * link element in AppHeader / AppFooter has to swap to <RouterLink>.
 */

export interface NavItem {
  key: string
  label: string
  href: string
}

export interface MenuItem {
  key: string
  label: string
  /** Material Symbols ligature name */
  icon: string
  /** Presence of `href` decides whether the row renders as <a> or <button> */
  href?: string
  tone?: 'default' | 'primary'
}

export interface FooterLink {
  key: string
  label: string
  href: string
}

/** Workspace shell — support/index.html */
export const workspaceNav: NavItem[] = [
  { key: 'rivulet', label: 'Rivulet', href: '#rivulet' },
  { key: 'sources', label: 'Sources', href: '#sources' },
]

/** Document shell — support/about.html */
export const documentNav: NavItem[] = [
  { key: 'stream', label: 'Stream', href: '/' },
  { key: 'flow', label: 'Flow', href: '#flow' },
  { key: 'sources', label: 'Sources', href: '#sources' },
]

/** Signed-out account menu — support/index.html */
export const accountMenu: MenuItem[] = [
  { key: 'login', label: 'Log in', icon: 'login' },
  { key: 'about', label: 'About', icon: 'info', href: '/about' },
]

/** Account menu used on the about document */
export const documentAccountMenu: MenuItem[] = [
  { key: 'rivulet', label: 'Open Rivulet', icon: 'arrow_forward', href: '/', tone: 'primary' },
]

export const legalLinks: FooterLink[] = [
  { key: 'privacy', label: 'Privacy', href: '/privacy' },
  { key: 'terms', label: 'Terms', href: '/terms' },
]
