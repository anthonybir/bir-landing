import * as React from 'react';

/** Wrapper for the Phosphor Icons Light webfont — the system's only glyph set. */
export interface IconProps {
  /** Phosphor name without prefix: "arrow-right", "envelope-simple", "compass". */
  name: string;
  /** Pixel size. @default 16 */
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}
export function Icon(props: IconProps): JSX.Element;
