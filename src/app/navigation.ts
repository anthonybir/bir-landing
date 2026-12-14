export type NavLink = { href: string; label: string; section?: readonly string[] };

/** ABN pages without a menu entry of their own belong to the ABN section. */
export const LINKS_ES: readonly NavLink[] = [
  { href: '/historia', label: 'Historia' },
  { href: '/servicios', label: 'ABN', section: ['/casos', '/nosotros', '/ia-gobernada', '/aula'] },
  { href: '/blog', label: 'Blog' },
];

export const LINKS_EN: readonly NavLink[] = [{ href: '/', label: 'Español' }];

function within(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * `aria-current` for a menu link: 'page' on the link's own route, 'true' on a
 * page of its section. Hash links point into the home and never mark a route.
 */
export function navCurrent(pathname: string, link: NavLink): 'page' | 'true' | undefined {
  if (link.href.includes('#')) return undefined;
  if (within(pathname, link.href)) return 'page';
  return link.section?.some((href) => within(pathname, href)) ? 'true' : undefined;
}
