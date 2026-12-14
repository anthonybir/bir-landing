import * as React from 'react';

export interface FooterLink { label: string; href?: string }

/** Page footer: signet, the identity line, and a short link row. */
export interface SiteFooterProps {
  /** @default "Builder of people, ideas and a brighter tomorrow" */
  tagline?: string;
  links?: FooterLink[];
  base?: string;
  style?: React.CSSProperties;
}
export function SiteFooter(props: SiteFooterProps): JSX.Element;
