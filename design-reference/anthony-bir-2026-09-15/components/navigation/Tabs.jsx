import React from 'react';

export function Tabs({ items = [], value, onChange, style, ...rest }) {
  const [internal, setInternal] = React.useState(items[0] && (items[0].value || items[0]));
  const active = value === undefined ? internal : value;
  const select = (v) => { if (value === undefined) setInternal(v); onChange && onChange(v); };
  return (
    <div role="tablist" style={{ display: 'inline-flex', gap: 4, padding: 4, background: 'var(--surface-sunken)',
      border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-soft-inset)', ...style }} {...rest}>
      {items.map((it) => {
        const item = typeof it === 'string' ? { value: it, label: it } : it;
        const on = item.value === active;
        return (
          <button key={item.value} role="tab" aria-selected={on} onClick={() => select(item.value)}
            style={{ appearance: 'none', border: '1px solid ' + (on ? 'var(--border-hairline)' : 'transparent'),
              background: on ? 'var(--surface-card)' : 'transparent', boxShadow: on ? 'var(--shadow-soft)' : 'none',
              borderRadius: 'var(--radius-xs)', padding: '9px 18px', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-eyebrow)',
              letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase',
              color: on ? 'var(--text-primary)' : 'var(--text-muted)', transition: 'var(--transition-ui)' }}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
