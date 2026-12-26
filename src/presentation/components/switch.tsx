import type React from 'react'
import {
  SwitchButton,
  type SwitchButtonProps,
  SwitchField,
  type SwitchFieldProps
} from 'react-aria-components'

export type SwitchProps = Omit<SwitchFieldProps, 'children' | 'className'> &
  Pick<SwitchButtonProps, 'children' | 'className'>

/** A switch whose whole content takes the press; `className` styles that press. */
export const Switch: React.FC<SwitchProps> = ({
  children,
  className,
  ...props
}) => (
  <SwitchField {...props}>
    <SwitchButton className={className}>{children}</SwitchButton>
  </SwitchField>
)
