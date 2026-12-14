import * as React from 'react';

/**
 * Soft paper-on-paper container. Hairline border plus a whisper extrusion; deeper on hover.
 * @startingPoint section="Surfaces" subtitle="Cards, pull quotes and dialogs" viewport="700x320"
 */
export interface CardProps {
  children?: React.ReactNode;
  /** @default "paper" */
  tone?: 'paper' | 'raised' | 'sunken' | 'ink';
  /** Surface the card sits on; picks the shadow set. @default "paper" */
  ground?: 'paper' | 'ink';
  /** Adds hover lift and pointer cursor. */
  interactive?: boolean;
  /** Any CSS length. @default "var(--space-6)" */
  padding?: string;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
export function Card(props: CardProps): JSX.Element;
