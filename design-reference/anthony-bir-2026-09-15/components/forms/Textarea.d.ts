import * as React from 'react';

/** Multi-line text input, matching Input's debossed soft treatment. */
export interface TextareaProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  /** @default 4 */
  rows?: number;
  invalid?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  style?: React.CSSProperties;
}
export function Textarea(props: TextareaProps): JSX.Element;
