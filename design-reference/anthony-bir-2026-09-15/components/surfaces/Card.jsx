import React from 'react';

export function Card({ children, tone = 'paper', ground = 'paper', interactive = false, padding = 'var(--space-6)', style, onClick, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const onInk = ground === 'ink';
  const soft = onInk ? 'var(--shadow-soft-ink)' : 'var(--shadow-soft)';
  const softHover = onInk ? 'var(--shadow-soft-ink-hover)' : 'var(--shadow-soft-hover)';
  const tones = {
    paper: { background: 'var(--surface-card)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)', boxShadow: soft },
    raised: { background: 'var(--surface-raised)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)', boxShadow: soft },
    sunken: { background: 'var(--surface-sunken)', color: 'var(--text-primary)', border: '1px solid transparent', boxShadow: onInk ? 'var(--shadow-soft-ink-inset)' : 'var(--shadow-soft-inset)' },
    ink: { background: 'var(--surface-ink)', color: 'var(--accent-on-ink)', border: '1px solid var(--ink-700)', boxShadow: soft }
  };
  const lift = interactive && hover && tone !== 'sunken';
  return (
    <div onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ padding, borderRadius: 'var(--radius-sm)', transition: 'var(--transition-ui)',
        cursor: interactive ? 'pointer' : 'default', ...tones[tone],
        ...(lift ? { borderColor: tone === 'ink' ? 'var(--ink-600)' : 'var(--border-rule)', boxShadow: softHover, transform: 'translateY(-1px)' } : null),
        ...style }} {...rest}>{children}</div>
  );
}
