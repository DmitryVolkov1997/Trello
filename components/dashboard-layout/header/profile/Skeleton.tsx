export const Skeleton = () => {
  return (
    <div
      role="status"
      aria-label="Загрузка профиля"
      className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/3 px-3 py-2"
    >
      <div className="space-y-2">
        <div className="ml-auto h-3 w-24 animate-pulse rounded bg-white/10" />
        <div className="ml-auto h-2.5 w-32 animate-pulse rounded bg-white/6" />
      </div>
      <div className="size-10 animate-pulse rounded-full bg-emerald-300/15" />
    </div>
  )
}
