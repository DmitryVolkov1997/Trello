export const ProfileFallback = () => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/3 px-3 py-2">
      <span className="text-sm text-[#9ca3b4]">Профиль недоступен</span>
      <div className="grid size-10 place-items-center rounded-full bg-white/6 text-sm font-semibold text-slate-300">
        ?
      </div>
    </div>
  )
}
