import React from 'react';

const tones = {
  neutral: { color: 'var(--text-secondary)', background: 'var(--surface-sunken)', border: '1px solid transparent' },
  ink: { color: 'var(--accent-on-ink)', background: 'var(--surface-ink)', border: '1px solid var(--surface-ink)' },
  outline: { color: 'var(--text-primary)', background: 'transparent', border: '1px solid var(--border-rule)' },
  success: { color: 'var(--status-success)', background: 'var(--status-success-surface)', border: '1px solid transparent' },
  warning: { color: 'var(--status-warning)', background: 'var(--status-warning-surface)', border: '1px solid transparent' },
  danger: { color: 'var(--status-danger)', background: 'var(--status-danger-surface)', border: '1px solid transparent' },
  info: { color: 'var(--status-info)', background: 'var(--status-info-surface)', border: '1px solid transparent' }
};

export function Badge({ children, tone = 'neutral', style, ...rest }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px',
      fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-caps)', textTransform: 'uppercase', borderRadius: 'var(--radius-xs)',
      ...tones[tone], ...style }} {...rest}>{children}</span>
  );
}
