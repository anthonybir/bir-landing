import * as React from 'react';

/** Selectable / removable keyword chip — used for disciplines, filters, topics. */
export interface TagProps {
  children?: React.ReactNode;
  selected?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  /** Renders a dismiss glyph when provided. */
  onRemove?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function Tag(props: TagProps): JSX.Element;
