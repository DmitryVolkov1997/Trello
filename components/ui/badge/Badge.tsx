import type { Priority } from '@/types/task.types'

type BadgeProps = {
  priority: Priority
  className?: string
}

const priorityStyles: Record<Priority, string> = {
  low: 'border-emerald-300/20 bg-emerald-300/10 text-emerald-200',
  medium: 'border-amber-300/20 bg-amber-300/10 text-amber-200',
  high: 'border-rose-300/20 bg-rose-300/10 text-rose-200',
}

const priorityLabels: Record<Priority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const Badge = ({ priority, className }: BadgeProps) => {
  return (
    <span
      aria-label={`Приоритет: ${priorityLabels[priority]}`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none ${priorityStyles[priority]} ${className ?? ''}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {priorityLabels[priority]}
    </span>
  )
}
