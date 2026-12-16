'use client';

import { useEffect, useRef, ViewTransition } from 'react';
import Link from 'next/link';
import BrandMark from './BrandMark';
import { usePathname } from 'next/navigation';
import { CONTACT_EN, CONTACT_ES, LINKS_EN, LINKS_ES, navCurrent, pageLanguage } from './navigation';

export default function NavBar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const abn = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  const isEnglish = pageLanguage(pathname) === 'en';
  const links = isEnglish ? LINKS_EN : LINKS_ES;
  const contact = isEnglish ? CONTACT_EN : CONTACT_ES;

  function close() {
    if (menu.current) menu.current.open = false;
    if (abn.current) abn.current.open = false;
  }

  useEffect(() => {
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);

  return (
    <header ref={header} className="site-header" lang={isEnglish ? 'en' : 'es'} onKeyDown={(event) => {
      if (event.key !== 'Escape') return;
      const active = abn.current?.open ? abn.current : menu.current;
      if (active?.open) {
        active.open = false;
        active.querySelector('summary')?.focus();
      }
    }}>
      <a href="#contenido" className="skip-link" onClick={close}>{isEnglish ? 'Skip to content' : 'Ir al contenido'}</a>
      <nav className="page-container flex items-center justify-between site-nav" aria-label={isEnglish ? 'Main navigation' : 'Principal'}>
        <Link href="/" aria-label={isEnglish ? 'Anthony Bir, home' : 'Anthony Bir, inicio'} className="site-wordmark nav-brand" onClick={close}>
          <BrandMark width={44} height={35} />
          <span>Anthony Bir</span>
        </Link>
        <details ref={menu} className="mobile-menu lg:hidden" onToggle={event => {
          if (!event.currentTarget.open && abn.current) abn.current.open = false;
        }}>
          <summary className="menu-toggle flex h-11 w-11 items-center justify-center text-gray-900"
            aria-controls="site-links" aria-label={isEnglish ? 'Menu' : 'Menú'}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" />
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </summary>
        </details>
        <div id="site-links" className="site-links">
          {links.map(link => {
            const current = navCurrent(pathname, link);
            const mark = current && (
              <ViewTransition name="nav-current">
                <span className="nav-current-mark" aria-hidden="true" />
              </ViewTransition>
            );
            return link.section ? (
              <details key={link.href} ref={abn} className="abn-menu" onBlur={event => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
              }}>
                <summary className="nav-item">
                  {link.label}
                  <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {mark}
                </summary>
                <div className="abn-links">
                  {link.section.map(l => (
                    <Link key={l.href} href={l.href} aria-current={navCurrent(pathname, l)} onClick={close}>{l.label}</Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={link.href} href={link.href} className="nav-item" aria-current={current} onClick={close}>
                {link.label}{mark}
              </Link>
            );
          })}
          <Link href={contact.href} aria-current={navCurrent(pathname, contact)} className="nav-contact" onClick={close}>
            {contact.label}
          </Link>
        </div>
      </nav>
    </header>
  );
}
