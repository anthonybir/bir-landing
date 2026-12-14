import React from 'react';

export function Tag({ children, onRemove, selected = false, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px',
        fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-caption)',
        letterSpacing: 'var(--track-caps)', textTransform: 'uppercase',
        borderRadius: 'var(--radius-xs)', cursor: onClick ? 'pointer' : 'default',
        transition: 'var(--transition-ui)',
        border: '1px solid ' + (selected ? 'var(--border-strong)' : hover ? 'var(--border-rule)' : 'var(--border-hairline)'),
        background: selected ? 'var(--surface-ink)' : 'var(--surface-card)',
        boxShadow: selected ? 'inset 2px 2px 5px rgba(8,12,17,.6),inset -2px -2px 5px rgba(70,90,110,.35)' : hover && onClick ? 'var(--shadow-soft-hover)' : 'var(--shadow-soft)',
        color: selected ? 'var(--accent-on-ink)' : 'var(--text-secondary)', ...style }} {...rest}>
      {children}
      {onRemove ? <i className="ph-light ph-x" style={{ fontSize: 11, cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); onRemove(e); }} /> : null}
    </span>
  );
}
