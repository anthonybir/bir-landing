import * as React from 'react';

export interface SelectOption { value: string; label: string }

/** Native select in the brand's debossed soft box with a Phosphor caret. */
export interface SelectProps {
  value?: string;
  defaultValue?: string;
  options?: Array<string | SelectOption>;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  style?: React.CSSProperties;
}
export function Select(props: SelectProps): JSX.Element;
