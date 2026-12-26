import type React from 'react'
import {
  RadioButton,
  RadioField,
  type RadioFieldProps
} from 'react-aria-components'

export { RadioGroup, type RadioGroupProps } from 'react-aria-components'

export type RadioProps = Omit<RadioFieldProps, 'children'> & {
  children: React.ReactNode
}

/** A line of the register: `className` and `data-*` land on the line, the press fills it. */
export const Radio: React.FC<RadioProps> = ({ children, ...props }) => (
  <RadioField {...props}>
    <RadioButton className='choice-target'>{children}</RadioButton>
  </RadioField>
)
