import * as React from 'react';

/**
 * The Anthony Bir identity, as supplied on the identity sheet. Four lockups only — never redraw or recolour.
 * @startingPoint section="Brand" subtitle="Mark, lockups and signet" viewport="700x220"
 */
export interface LogoProps {
  /** @default "mark" */
  variant?: 'mark' | 'horizontal' | 'stacked' | 'signet' | 'mark-reverse' | 'horizontal-reverse' | 'stacked-reverse' | 'horizontal-ink' | 'stacked-ink' | 'signet-alpha' | 'mark-ink';
  /** Rendered pixel height. @default 48 */
  height?: number;
  /** Path prefix to the design system root, e.g. "../.." from a nested page. */
  base?: string;
  alt?: string;
  style?: React.CSSProperties;
}
export function Logo(props: LogoProps): JSX.Element;
