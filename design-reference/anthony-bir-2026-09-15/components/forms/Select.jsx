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

export function Select({ value, defaultValue, options = [], placeholder, disabled = false, invalid = false, onChange, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <span style={{ position: 'relative', display: 'block' }}>
      <select value={value} defaultValue={defaultValue} disabled={disabled} onChange={onChange}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ ...controlStyle(focus, invalid), appearance: 'none', paddingRight: 38, cursor: 'pointer', opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
      <i className="ph-light ph-caret-down" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
        fontSize: 14, color: 'var(--text-muted)', pointerEvents: 'none' }} />
    </span>
  );
}
