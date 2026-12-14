import React from 'react';

const src = {
  mark: 'assets/mark.png',
  horizontal: 'assets/lockup-horizontal.png',
  stacked: 'assets/lockup-stacked.png',
  signet: 'assets/signet.png',
  'mark-reverse': 'assets/mark-reverse.png',
  'horizontal-reverse': 'assets/lockup-horizontal-reverse.png',
  'stacked-reverse': 'assets/lockup-stacked-reverse.png',
  'horizontal-ink': 'assets/lockup-horizontal-ink.png',
  'stacked-ink': 'assets/lockup-stacked-ink.png',
  'signet-alpha': 'assets/signet-alpha.png',
  'mark-ink': 'assets/mark-ink.png'
};

export function Logo({ variant = 'mark', height = 48, base = '', alt = 'Anthony Bir', style, ...rest }) {
  const file = src[variant] || src.mark;
  return <img src={(base ? base.replace(/\/$/, '') + '/' : '') + file} alt={alt}
    style={{ height, width: 'auto', maxWidth: '100%', alignSelf: 'flex-start', flexShrink: 0, objectFit: 'contain', display: 'block', ...style }} {...rest} />;
}
