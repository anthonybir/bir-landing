'use client';

import { useEffect, useRef, useState, ViewTransition } from 'react';
import Link from 'next/link';
import BrandMark from './BrandMark';
import { usePathname } from 'next/navigation';
import { CONTACT_EN, CONTACT_ES, LINKS_EN, LINKS_ES, navCurrent } from './navigation';

export default function NavBar() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const abnButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const links = isEnglish ? LINKS_EN : LINKS_ES;
  const contact = isEnglish ? CONTACT_EN : CONTACT_ES;

  function close() {
    setOpen(false);
    setExpanded(false);
  }

  useEffect(() => {
    document.documentElement.lang = isEnglish ? 'en' : 'es';
  }, [isEnglish]);

  useEffect(() => {
    if (!open && !expanded) return;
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
  }, [open, expanded]);

  return (
    <header ref={header} className="site-header" lang={isEnglish ? 'en' : 'es'} onKeyDown={(event) => {
      if (event.key !== 'Escape') return;
      if (expanded) {
        setExpanded(false);
        abnButton.current?.focus();
      } else if (open) {
        close();
        menuButton.current?.focus();
      }
    }}>
      <a href="#contenido" className="skip-link" onClick={close}>{isEnglish ? 'Skip to content' : 'Ir al contenido'}</a>
      <nav className="page-container flex items-center justify-between site-nav" aria-label={isEnglish ? 'Main navigation' : 'Principal'}>
        <Link href="/" aria-label={isEnglish ? 'Anthony Bir, home' : 'Anthony Bir, inicio'} className="site-wordmark nav-brand" onClick={close}>
          <BrandMark width={44} height={35} />
          <span>Anthony Bir</span>
        </Link>
        <button
          type="button"
          className="menu-toggle flex h-11 w-11 items-center justify-center text-gray-900 lg:hidden"
          aria-expanded={open}
          aria-controls="site-links"
          aria-label={isEnglish ? (open ? 'Close menu' : 'Open menu') : (open ? 'Cerrar menú' : 'Abrir menú')}
          onClick={() => { setOpen(!open); setExpanded(false); }}
          ref={menuButton}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
        <div id="site-links" className={open ? 'site-links mobile-menu' : 'site-links'}>
          {links.map(link => {
            const current = navCurrent(pathname, link);
            const mark = current && (
              <ViewTransition name="nav-current">
                <span className="nav-current-mark" aria-hidden="true" />
              </ViewTransition>
            );
            return link.section ? (
              <div key={link.href} className="relative" onBlur={event => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
              }}>
                <button type="button" ref={abnButton} className="nav-item" aria-expanded={expanded}
                  aria-controls="abn-links" onClick={() => setExpanded(!expanded)}>
                  {link.label}
                  <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {mark}
                </button>
                <div id="abn-links" className="abn-links" hidden={!expanded}>
                  {link.section.map(l => (
                    <Link key={l.href} href={l.href} aria-current={navCurrent(pathname, l)} onClick={close}>{l.label}</Link>
                  ))}
                </div>
              </div>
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
