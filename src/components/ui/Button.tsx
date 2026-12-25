import type { ComponentProps } from 'react'

type Variant = 'solid' | 'line'

const classes = (variant: Variant) => `btn ${variant === 'line' ? 'btn-line' : ''}`

export function Button({ variant = 'solid', ...props }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type="button" className={classes(variant)} {...props} />
}

export function ButtonLink({ variant = 'solid', ...props }: ComponentProps<'a'> & { variant?: Variant }) {
  return <a className={classes(variant)} {...props} />
}
