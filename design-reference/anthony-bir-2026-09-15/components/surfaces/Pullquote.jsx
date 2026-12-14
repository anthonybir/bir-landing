import React from 'react';

export function Pullquote({ children, attribution, align = 'left', size = 'md', style, ...rest }) {
  const sizes = { sm: 'var(--text-subtitle)', md: 'var(--text-display-3)', lg: 'var(--text-display-2)' };
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-5)',
      alignItems: align === 'center' ? 'center' : 'flex-start', textAlign: align, ...style }} {...rest}>
      <blockquote style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-light)',
        fontSize: sizes[size], lineHeight: 'var(--leading-display)', letterSpacing: 'var(--track-display)',
        color: 'var(--text-primary)', maxWidth: 'var(--measure-narrow)', textWrap: 'pretty' }}>{children}</blockquote>
      <hr style={{ border: 0, height: 1, width: 72, background: 'var(--border-rule)', margin: 0 }} />
      {attribution ? <figcaption style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)',
        fontSize: 'var(--text-eyebrow)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase',
        color: 'var(--text-muted)' }}>{attribution}</figcaption> : null}
    </figure>
  );
}
