import type { ComponentPropsWithoutRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-emerald-400 text-slate-950 shadow-md shadow-emerald-950/20 hover:bg-emerald-300 focus-visible:ring-emerald-300/25',
  secondary:
    'border border-white/10 bg-white/[0.06] text-[#e5e7ef] hover:border-white/15 hover:bg-white/[0.1] focus-visible:ring-white/15',
  ghost:
    'bg-transparent text-[#9ca3b4] hover:bg-white/[0.06] hover:text-[#e5e7ef] focus-visible:ring-white/15',
  danger:
    'bg-rose-500 text-white shadow-md shadow-rose-950/20 hover:bg-rose-400 focus-visible:ring-rose-400/25',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-9 rounded-lg px-3 py-2 text-xs',
  md: 'min-h-11 rounded-xl px-5 py-3 text-sm',
  lg: 'min-h-12 rounded-xl px-6 py-3.5 text-base',
}

export const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100 ${variantStyles[variant]} ${sizeStyles[size]} ${className ?? ''}`}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      )}
      {children}
    </button>
  )
}
