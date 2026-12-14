import * as React from 'react';

/** Display-serif quote with the signature 72px rule and tracked caps attribution. */
export interface PullquoteProps {
  children?: React.ReactNode;
  attribution?: string;
  /** @default "left" */
  align?: 'left' | 'center';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}
export function Pullquote(props: PullquoteProps): JSX.Element;
