import React from 'react';
import { Logo } from '../core/Logo.jsx';
import { Button } from '../core/Button.jsx';

export function SiteHeader({ items = [], active, onNavigate, base = '', cta, sticky = true, style, ...rest }) {
  return (
    <header style={{ position: sticky ? 'sticky' : 'static', top: 0, zIndex: 40,
      background: 'color-mix(in srgb, var(--surface-page) 88%, transparent)', backdropFilter: 'var(--blur-veil)',
      borderBottom: '1px solid var(--border-hairline)', ...style }} {...rest}>
      <div style={{ maxWidth: 'var(--container-page)', margin: '0 auto', padding: '18px var(--gutter-page)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-6)' }}>
        <Logo variant="mark-ink" height={30} base={base} />
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
          {items.map((it) => {
            const item = typeof it === 'string' ? { value: it, label: it } : it;
            const on = item.value === active;
            return (
              <button key={item.value} onClick={() => onNavigate && onNavigate(item.value)}
                style={{ appearance: 'none', background: 'none', border: 0, padding: 0, cursor: 'pointer',
                  fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
                  letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase',
                  color: on ? 'var(--text-primary)' : 'var(--text-muted)', transition: 'var(--transition-ui)' }}>
                {item.label}
              </button>
            );
          })}
          {cta ? <Button size="sm" onClick={cta.onClick}>{cta.label}</Button> : null}
        </nav>
      </div>
    </header>
  );
}
