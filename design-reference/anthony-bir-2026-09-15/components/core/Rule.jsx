import React from 'react';

export function Rule({ width = 72, tone = 'rule', align = 'left', vertical = false, style, ...rest }) {
  const color = tone === 'strong' ? 'var(--border-strong)' : tone === 'hairline' ? 'var(--border-hairline)' : 'var(--border-rule)';
  if (vertical) return <span style={{ display: 'inline-block', width: 1, height: width, background: color, ...style }} {...rest} />;
  return <hr style={{ border: 0, height: 1, background: color, width: width === 'full' ? '100%' : width,
    margin: align === 'center' ? '0 auto' : 0, ...style }} {...rest} />;
}
