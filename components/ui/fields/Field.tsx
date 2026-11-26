import { useId, type ComponentPropsWithRef } from 'react'

type FieldProps = ComponentPropsWithRef<'input'> & {
  label: string
  state?: 'error' | 'success'
}

export const Field = ({
  id,
  name,
  ref,
  label,
  state,
  className,
  ...rest
}: FieldProps) => {
  const generatedId = useId()
  const inputId = id ?? name ?? generatedId

  const stateStyles =
    state === 'error'
      ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/10'
      : state === 'success'
        ? 'border-emerald-400/60 focus:border-emerald-300 focus:ring-emerald-300/10'
        : 'border-white/10 focus:border-teal-300/70 focus:ring-teal-300/10'

  return (
    <div className="grid w-full gap-2">
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-slate-300"
      >
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        ref={ref}
        aria-invalid={state === 'error'}
        data-state={state}
        className={`w-full rounded-xl border bg-[#151925]/80 px-4 py-3 text-sm text-[#e5e7ef] shadow-sm outline-none transition duration-200 placeholder:text-[#9ca3b4]/60 focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 ${stateStyles} ${className ?? ''}`}
        {...rest}
      />
    </div>
  )
}
