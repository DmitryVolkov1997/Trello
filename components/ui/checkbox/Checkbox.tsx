import type { ComponentPropsWithRef } from 'react'

type CheckboxProps = ComponentPropsWithRef<'input'>

export const Checkbox = ({ ref, className, ...rest }: CheckboxProps) => {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={`size-4 shrink-0 cursor-pointer rounded border border-white/20 bg-[#151925] accent-teal-300 transition-colors hover:border-teal-300/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/20 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10131c] disabled:cursor-not-allowed disabled:opacity-50 ${className ?? ''}`}
      {...rest}
    />
  )
}
