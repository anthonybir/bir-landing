export type NavLink = { href: string; label: string; section?: readonly NavLink[] };

const services = { href: '/servicios', label: 'Servicios' };

export const LINKS_ES: readonly NavLink[] = [
  { href: '/historia', label: 'Historia' },
  {
    href: services.href,
    label: 'ABN',
    section: [
      services,
      { href: '/casos', label: 'Casos' },
      { href: '/nosotros', label: 'Equipo' },
      { href: '/ia-gobernada', label: 'Inteligencia artificial' },
      { href: '/aula', label: 'Aula' },
    ],
  },
  { href: '/blog', label: 'Blog' },
];

export const LINKS_EN: readonly NavLink[] = [{ href: '/', label: 'Español' }];
export const CONTACT_ES = { href: '/contacto', label: 'Contacto' };
export const CONTACT_EN = { href: '/en#contact', label: 'Contact' };

function within(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function pageLanguage(pathname: string): 'en' | 'es' {
  return within(pathname, '/en') ? 'en' : 'es';
}

export function navCurrent(pathname: string, link: NavLink): 'page' | 'true' | undefined {
  if (link.href.includes('#')) return undefined;
  if (within(pathname, link.href)) return 'page';
  return link.section?.some(({ href }) => within(pathname, href)) ? 'true' : undefined;
}
