import React from 'react';

export function Field({ label, hint, error, required = false, children, style, ...rest }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8, ...style }} {...rest}>
      {label ? (
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
          letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          {label}{required ? <span style={{ color: 'var(--status-danger)' }}> *</span> : null}
        </span>
      ) : null}
      {children}
      {error ? <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-body-sm)', color: 'var(--status-danger)' }}>{error}</span>
        : hint ? <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-body-sm)', color: 'var(--text-muted)' }}>{hint}</span> : null}
    </label>
  );
}
