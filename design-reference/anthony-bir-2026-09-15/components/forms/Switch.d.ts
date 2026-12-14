import * as React from 'react';

/** Immediate-effect toggle. The one place the system allows a pill radius. */
export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: string;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  style?: React.CSSProperties;
}
export function Switch(props: SwitchProps): JSX.Element;
