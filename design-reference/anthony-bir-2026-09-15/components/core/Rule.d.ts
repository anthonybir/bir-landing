import * as React from 'react';

/** The identity's hairline divider — a short centred rule sits under every signature lockup. */
export interface RuleProps {
  /** Pixel length, or "full" for 100%. @default 72 */
  width?: number | 'full';
  /** @default "rule" */
  tone?: 'hairline' | 'rule' | 'strong';
  /** @default "left" */
  align?: 'left' | 'center';
  vertical?: boolean;
  style?: React.CSSProperties;
}
export function Rule(props: RuleProps): JSX.Element;
