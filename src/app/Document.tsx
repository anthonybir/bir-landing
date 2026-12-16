'use client';

import { usePathname } from 'next/navigation';
import { pageLanguage } from './navigation';

export default function Document({ children, className }: { children: React.ReactNode; className: string }) {
  const lang = pageLanguage(usePathname());
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={className}>
      {children}
    </html>
  );
}
