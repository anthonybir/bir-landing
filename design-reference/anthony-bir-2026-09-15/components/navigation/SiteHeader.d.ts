import * as React from 'react';

export interface SiteNavItem { value: string; label: string }

/** Sticky page header: mark on the left, tracked uppercase nav and optional CTA on the right. */
export interface SiteHeaderProps {
  items?: Array<string | SiteNavItem>;
  active?: string;
  onNavigate?: (value: string) => void;
  /** Path prefix to the design system root for the logo asset. */
  base?: string;
  cta?: { label: string; onClick?: () => void };
  /** @default true */
  sticky?: boolean;
  style?: React.CSSProperties;
}
export function SiteHeader(props: SiteHeaderProps): JSX.Element;
