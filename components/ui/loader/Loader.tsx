type LoaderProps = {
  label?: string
  className?: string
}

export const Loader = ({
  label = 'Загрузка…',
  className,
}: LoaderProps) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-40 flex-col items-center justify-center gap-4 ${className ?? ''}`}
    >
      <span className="relative grid size-11 place-items-center" aria-hidden="true">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-white/10 border-t-emerald-300" />
        <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.7)]" />
      </span>
      <span className="text-sm font-medium text-[#9ca3b4]">{label}</span>
    </div>
  )
}
