import * as React from 'react';

/**
 * Single-line text input — hairline box, 2px corners, ink border on focus.
 * @startingPoint section="Forms" subtitle="Inputs, select, checkbox and switch" viewport="700x300"
 */
export interface InputProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  /** @default "text" */
  type?: 'text' | 'email' | 'tel' | 'url' | 'search' | 'password';
  invalid?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
export function Input(props: InputProps): JSX.Element;
