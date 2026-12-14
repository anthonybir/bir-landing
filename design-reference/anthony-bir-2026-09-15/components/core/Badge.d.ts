import * as React from 'react';

/** Small uppercase status marker. */
export interface BadgeProps {
  children?: React.ReactNode;
  /** @default "neutral" */
  tone?: 'neutral' | 'ink' | 'outline' | 'success' | 'warning' | 'danger' | 'info';
  style?: React.CSSProperties;
}
export function Badge(props: BadgeProps): JSX.Element;
