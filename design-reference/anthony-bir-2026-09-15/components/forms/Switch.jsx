import React from 'react';

export function Switch({ checked, defaultChecked, label, disabled = false, onChange, style, ...rest }) {
  const [internal, setInternal] = React.useState(!!defaultChecked);
  const on = checked === undefined ? internal : checked;
  const toggle = () => { if (disabled) return; if (checked === undefined) setInternal(!on); onChange && onChange(!on); };
  return (
    <span onClick={toggle} style={{ display: 'inline-flex', alignItems: 'center', gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }} {...rest}>
      <span style={{ width: 40, height: 20, borderRadius: 'var(--radius-pill)', position: 'relative',
        background: on ? 'var(--surface-ink)' : 'var(--surface-sunken)',
        border: '1px solid ' + (on ? 'var(--surface-ink)' : 'var(--border-hairline)'),
        boxShadow: on ? 'inset 2px 2px 5px rgba(8,12,17,.6),inset -2px -2px 5px rgba(70,90,110,.35)' : 'var(--shadow-soft-inset)',
        transition: 'var(--transition-ui)' }}>
        <span style={{ position: 'absolute', top: 2, left: on ? 21 : 2, width: 14, height: 14,
          borderRadius: 'var(--radius-circle)', background: on ? 'var(--paper-050)' : 'var(--paper-000)',
          boxShadow: on ? '1px 1px 3px rgba(8,12,17,.5)' : 'var(--shadow-soft)',
          transition: 'left var(--duration-fast) var(--ease-standard), background var(--duration-fast) var(--ease-standard)' }} />
      </span>
      {label ? <span style={{ font: 'var(--type-body)', fontSize: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{label}</span> : null}
    </span>
  );
}
