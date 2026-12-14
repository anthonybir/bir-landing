import React from 'react';

const sizeMap = {
  sm: { padding: '8px 18px', fontSize: '11px', letterSpacing: 'var(--track-eyebrow)' },
  md: { padding: '13px 28px', fontSize: '12px', letterSpacing: 'var(--track-eyebrow)' },
  lg: { padding: '17px 40px', fontSize: '13px', letterSpacing: 'var(--track-eyebrow)' }
};

// Soft (whisper) extrusion: primary and secondary sit on paper, inverse sits on ink bands; ghost stays flat.
const variantMap = {
  primary: { background: 'var(--surface-ink)', color: 'var(--accent-on-ink)', border: '1px solid var(--surface-ink)', boxShadow: 'var(--shadow-soft)' },
  secondary: { background: 'var(--surface-card)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)', boxShadow: 'var(--shadow-soft)' },
  ghost: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid transparent', boxShadow: 'none' },
  inverse: { background: 'var(--paper-050)', color: 'var(--ink-800)', border: '1px solid var(--paper-050)', boxShadow: 'var(--shadow-soft-ink)' }
};

const hoverMap = {
  primary: { background: 'var(--ink-900)', borderColor: 'var(--ink-900)', boxShadow: 'var(--shadow-soft-hover)' },
  secondary: { borderColor: 'var(--border-rule)', color: 'var(--ink-900)', boxShadow: 'var(--shadow-soft-hover)' },
  ghost: { color: 'var(--ink-800)', borderColor: 'var(--border-hairline)' },
  inverse: { background: 'var(--paper-100)', borderColor: 'var(--paper-100)', boxShadow: 'var(--shadow-soft-ink-hover)' }
};

// Pressed: the extrusion inverts to a deboss. Ghost keeps the 1px nudge.
const pressMap = {
  primary: { boxShadow: 'inset 2px 2px 5px rgba(8,12,17,.7),inset -2px -2px 5px rgba(70,90,110,.35)', background: 'var(--ink-900)' },
  secondary: { boxShadow: 'var(--shadow-soft-inset)', background: 'var(--surface-page)' },
  ghost: { transform: 'translateY(1px)' },
  inverse: { boxShadow: 'var(--shadow-soft-inset)', background: 'var(--paper-200)' }
};

export function Button({ children, variant = 'primary', size = 'md', disabled = false, fullWidth = false, iconRight, iconLeft, href, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
    width: fullWidth ? '100%' : 'auto',
    fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', textTransform: 'uppercase',
    borderRadius: 'var(--radius-xs)', cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none', whiteSpace: 'nowrap',
    transition: 'var(--transition-ui)',
    opacity: disabled ? 0.4 : 1,
    ...sizeMap[size], ...variantMap[variant],
    ...(hover && !disabled ? hoverMap[variant] : null),
    ...(press && !disabled ? pressMap[variant] : null),
    ...style
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onClick={disabled ? undefined : onClick} disabled={href ? undefined : disabled} style={base}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)} {...rest}>
      {iconLeft}{children}{iconRight}
    </Tag>
  );
}
