import * as React from 'react';

/** Centred modal over a blurred ink scrim. */
export interface DialogProps {
  open?: boolean;
  title?: string;
  eyebrow?: string;
  children?: React.ReactNode;
  /** Buttons, right-aligned. */
  footer?: React.ReactNode;
  onClose?: () => void;
  /** @default 480 */
  width?: number;
  style?: React.CSSProperties;
}
export function Dialog(props: DialogProps): JSX.Element | null;
