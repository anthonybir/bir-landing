'use client';

import Link from 'next/link';
import BrandMark from './BrandMark';
import { usePathname } from 'next/navigation';
import { WHATSAPP_URL, WHATSAPP_EN_URL } from './WhatsAppFloat';
import { CONTACT_EN, CONTACT_ES, LINKS_ES } from './navigation';

const spanishLinks = [...LINKS_ES, CONTACT_ES, { href: '/en', label: 'English · Relocation services' }];
const englishLinks = [CONTACT_EN, { href: '/', label: 'Español · Sitio principal' }];

export default function Footer() {
  const pathname = usePathname();
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');

  return (
    <footer className="site-footer" lang={isEnglish ? 'en' : 'es'}>
      <div className="page-container footer-inner">
        <div className="footer-row">
          <Link href="/" className="site-wordmark nav-brand" aria-label={isEnglish ? 'Anthony Bir, home' : 'Anthony Bir, inicio'}>
            <BrandMark width={44} height={35} />
            Anthony Bir
          </Link>
          <nav aria-label={isEnglish ? 'Footer' : 'Pie de página'}>
            {(isEnglish ? englishLinks : spanishLinks).map(link => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-row">
          <div className="footer-contact">
            <a href="mailto:anthony@bir.com.py">anthony@bir.com.py</a>
            <a href={isEnglish ? WHATSAPP_EN_URL : WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <p className="font-sans text-xs text-gray-600">© {new Date().getFullYear()} Anthony Bir · Lambaré, Paraguay</p>
        </div>
      </div>
    </footer>
  );
}
