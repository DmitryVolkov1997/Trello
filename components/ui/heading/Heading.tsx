import type { ComponentPropsWithoutRef } from 'react'

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

type HeadingProps = ComponentPropsWithoutRef<'h1'> & {
  as?: HeadingTag
}

const headingStyles: Record<HeadingTag, string> = {
  h1: 'bg-gradient-to-r from-white via-[#e5e7ef] to-emerald-200 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl',
  h2: 'text-3xl font-semibold text-[#e5e7ef] sm:text-4xl',
  h3: 'text-2xl font-semibold text-[#e5e7ef]',
  h4: 'text-xl font-semibold text-[#e5e7ef]',
  h5: 'text-lg font-medium text-slate-200',
  h6: 'text-base font-medium tracking-wide text-slate-300'
}

export const Heading = ({
  as: Tag = 'h2',
  className,
  children,
  ...rest
}: HeadingProps) => {
  return (
    <Tag
      className={`leading-tight tracking-tight ${headingStyles[Tag]} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
