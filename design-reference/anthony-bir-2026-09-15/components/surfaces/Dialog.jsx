import React from 'react';
import { IconButton } from '../core/IconButton.jsx';

export function Dialog({ open = false, title, eyebrow, children, footer, onClose, width = 480, style, ...rest }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'var(--overlay-scrim)',
      backdropFilter: 'var(--blur-veil)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 'var(--space-5)', zIndex: 60 }}>
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true"
        style={{ width, maxWidth: '100%', background: 'var(--surface-raised)', border: '1px solid var(--border-hairline)',
          borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-soft-hover), var(--shadow-lg)', padding: 'var(--space-7)',
          display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', ...style }} {...rest}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-5)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {eyebrow ? <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
              letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{eyebrow}</span> : null}
            {title ? <h3 style={{ fontSize: 'var(--text-subtitle)' }}>{title}</h3> : null}
          </div>
          {onClose ? <IconButton name="x" label="Close" variant="ghost" size="sm" onClick={onClose} /> : null}
        </div>
        <div style={{ font: 'var(--type-body)', color: 'var(--text-secondary)' }}>{children}</div>
        {footer ? <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>{footer}</div> : null}
      </div>
    </div>
  );
}
