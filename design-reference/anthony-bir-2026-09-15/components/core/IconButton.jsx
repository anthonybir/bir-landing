import React from 'react';
import { Icon } from './Icon.jsx';

export function IconButton({ name, label, variant = 'secondary', size = 'md', onClick, disabled = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const dim = size === 'sm' ? 30 : size === 'lg' ? 48 : 38;
  const variants = {
    secondary: { background: 'var(--surface-card)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline)', boxShadow: 'var(--shadow-soft)' },
    primary: { background: 'var(--surface-ink)', color: 'var(--accent-on-ink)', border: '1px solid var(--surface-ink)', boxShadow: 'var(--shadow-soft)' },
    ghost: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid transparent' }
  };
  return (
    <button aria-label={label} onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}
      style={{ width: dim, height: dim, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-xs)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
        transition: 'var(--transition-ui)', ...variants[variant],
        ...(hover && !disabled ? { borderColor: variant === 'primary' ? 'var(--ink-900)' : 'var(--border-strong)', background: variant === 'primary' ? 'var(--ink-900)' : variant === 'ghost' ? 'transparent' : 'var(--surface-card)', color: variant === 'primary' ? 'var(--accent-on-ink)' : 'var(--ink-900)', boxShadow: variant === 'ghost' ? 'none' : 'var(--shadow-soft-hover)' } : null),
        ...(press && !disabled ? (variant === 'ghost' ? { transform: 'translateY(1px)' } : { boxShadow: variant === 'primary' ? 'inset 2px 2px 5px rgba(8,12,17,.7),inset -2px -2px 5px rgba(70,90,110,.35)' : 'var(--shadow-soft-inset)', background: variant === 'primary' ? 'var(--ink-900)' : 'var(--surface-page)' }) : null),
        ...style }} {...rest}>
      <Icon name={name} size={size === 'lg' ? 20 : 16} />
    </button>
  );
}
