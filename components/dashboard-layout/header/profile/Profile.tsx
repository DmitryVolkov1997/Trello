'use client'
import { useProfile } from '@/hooks/use-profile'
import { ProfileFallback } from './ProfileFallback'
import { Skeleton } from './Skeleton'

export const Profile = () => {
  const { data, isPending } = useProfile()

  if (isPending) {
    return <Skeleton />
  }

  if (!data) {
    return <ProfileFallback />
  }

  const name = data.user.name?.trim()
  const email = data.user.email
  const initial = name?.[0]?.toLocaleUpperCase() ?? email?.[0]?.toLocaleUpperCase() ?? '?'

  return (
    <div className='flex min-w-0 items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.035] px-3 py-2 transition-colors hover:bg-white/6'>
      <div className='min-w-0 text-right'>
        <p className='truncate text-sm font-semibold text-[#e5e7ef]'>{name || 'Пользователь'}</p>
        <p className='max-w-48 truncate text-xs text-[#9ca3b4]'>{email}</p>
      </div>
      <div className='grid size-10 shrink-0 place-items-center rounded-full border border-emerald-200/20 bg-linear-to-br from-emerald-300 to-teal-400 text-sm font-bold text-slate-950 shadow-md shadow-emerald-950/25'>
        {initial}
      </div>
    </div>
  )
}
