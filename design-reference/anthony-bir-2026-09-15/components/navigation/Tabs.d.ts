import * as React from 'react';

export interface TabItem { value: string; label: string }

/**
 * Soft segmented tab row: debossed track, extruded active tab.
 * @startingPoint section="Navigation" subtitle="Tabs, site header and footer" viewport="700x260"
 */
export interface TabsProps {
  items?: Array<string | TabItem>;
  value?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}
export function Tabs(props: TabsProps): JSX.Element;
