import React from 'react';

export function Checkbox({ checked, defaultChecked, label, disabled = false, onChange, style, ...rest }) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = checked === undefined ? internal : checked;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
      <input type="checkbox" checked={on} disabled={disabled}
        onChange={(e) => { if (checked === undefined) setInternal(e.target.checked); onChange && onChange(e); }}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
      <span style={{ width: 17, height: 17, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: '1px solid ' + (on ? 'var(--surface-ink)' : 'var(--border-rule)'),
        background: on ? 'var(--surface-ink)' : 'var(--surface-page)',
        boxShadow: on ? 'var(--shadow-soft)' : 'var(--shadow-soft-inset)',
        borderRadius: 'var(--radius-xs)', transition: 'var(--transition-ui)' }}>
        {on ? <i className="ph-light ph-check" style={{ fontSize: 11, color: 'var(--accent-on-ink)' }} /> : null}
      </span>
      {label ? <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{label}</span> : null}
    </label>
  );
}
