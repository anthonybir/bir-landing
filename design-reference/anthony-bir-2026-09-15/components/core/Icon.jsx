import React from 'react';

/** Phosphor Icons (Light weight) glyph. Requires the Phosphor Light stylesheet on the page. */
export function Icon({ name, size = 16, color = 'currentColor', style, ...rest }) {
  return <i className={'ph-light ph-' + name} style={{ fontSize: size, lineHeight: 1, color, display: 'inline-block', ...style }} {...rest} />;
}
