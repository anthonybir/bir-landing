import * as React from 'react';

/** Square soft button holding a single Phosphor Light glyph; follows Button's extrusion states. */
export interface IconButtonProps {
  /** Phosphor icon name without prefix, e.g. "arrow-right". */
  name: string;
  /** Accessible label — required, the button has no text. */
  label: string;
  /** @default "secondary" */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function IconButton(props: IconButtonProps): JSX.Element;
