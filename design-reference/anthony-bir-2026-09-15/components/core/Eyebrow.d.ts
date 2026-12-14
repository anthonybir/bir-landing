import * as React from 'react';

/** Wide-tracked uppercase label — the brand's most recognisable typographic device. */
export interface EyebrowProps {
  children?: React.ReactNode;
  /** @default "muted" */
  tone?: 'muted' | 'ink' | 'inverse';
  /** Tracking preset. @default "eyebrow" */
  spacing?: 'eyebrow' | 'caps' | 'signature';
  /** @default "div" */
  as?: keyof JSX.IntrinsicElements;
  style?: React.CSSProperties;
}
export function Eyebrow(props: EyebrowProps): JSX.Element;
