import React from 'react';

export function Eyebrow({ children, tone = 'muted', spacing = 'eyebrow', as = 'div', style, ...rest }) {
  const Tag = as;
  return (
    <Tag style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)',
      fontSize: 'var(--text-eyebrow)', lineHeight: 1.4, textTransform: 'uppercase',
      letterSpacing: spacing === 'signature' ? 'var(--track-signature)' : spacing === 'caps' ? 'var(--track-caps)' : 'var(--track-eyebrow)',
      color: tone === 'ink' ? 'var(--text-primary)' : tone === 'inverse' ? 'var(--accent-on-ink)' : 'var(--text-muted)',
      ...style }} {...rest}>{children}</Tag>
  );
}
