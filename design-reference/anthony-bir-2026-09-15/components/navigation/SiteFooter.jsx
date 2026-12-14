import React from 'react';
import { Logo } from '../core/Logo.jsx';

export function SiteFooter({ tagline = 'Builder of people, ideas and a brighter tomorrow', links = [], base = '', style, ...rest }) {
  return (
    <footer style={{ borderTop: '1px solid var(--border-hairline)', background: 'var(--surface-page)', ...style }} {...rest}>
      <div style={{ maxWidth: 'var(--container-page)', margin: '0 auto', padding: 'var(--space-8) var(--gutter-page)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
          <Logo variant="signet-alpha" height={40} base={base} />
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
            letterSpacing: 'var(--track-caps)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{tagline}</span>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-5)' }}>
          {links.map((l) => (
            <a key={l.label} href={l.href || '#'} style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)',
              fontSize: 'var(--text-eyebrow)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase',
              color: 'var(--text-secondary)', textDecoration: 'none', borderBottom: 0 }}>{l.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
