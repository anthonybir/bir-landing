import React from 'react';

const controlStyle = (focus, invalid) => ({
  width: '100%', padding: '12px 14px',
  fontFamily: 'var(--font-sans)', fontWeight: 'var(--weight-light)', fontSize: 'var(--text-body)',
  color: 'var(--text-primary)', background: focus ? 'var(--surface-raised)' : 'var(--surface-page)',
  border: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--border-focus)' : 'var(--border-hairline)'),
  // Soft: debossed at rest, rises flat on focus
  boxShadow: focus ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
  borderRadius: 'var(--radius-xs)', outline: 'none',
  transition: 'var(--transition-ui)'
});

export function Textarea({ value, defaultValue, placeholder, rows = 4, invalid = false, disabled = false, onChange, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return <textarea rows={rows} value={value} defaultValue={defaultValue} placeholder={placeholder} disabled={disabled} onChange={onChange}
    onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
    style={{ ...controlStyle(focus, invalid), lineHeight: 'var(--leading-body)', resize: 'vertical', opacity: disabled ? 0.5 : 1, ...style }} {...rest} />;
}
