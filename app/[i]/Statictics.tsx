'use client'
import { Heading } from '@/components/ui/heading/Heading'
import { Loader } from '@/components/ui/loader/Loader'
import { useProfile } from '@/hooks/use-profile'

export const Statictics = () => {
  const { data, isPending } = useProfile()

  if (isPending) {
    return (
      <div className='mt-6 rounded-2xl border border-white/8 bg-[#141822]/60 p-4 sm:p-6'>
        <Loader label='Загружаем статистику…' />
      </div>
    )
  }

  if (!data?.statistics.length) {
    return (
      <div className='mt-6 rounded-2xl border border-white/8 bg-[#141822]/70 px-6 py-10 text-center shadow-lg shadow-black/10'>
        <Heading as='h3' className='text-[#e5e7ef]'>
          Пока нет статистики
        </Heading>
        <p className='mt-2 text-sm text-[#9ca3b4]'>Здесь появятся ваши показатели.</p>
      </div>
    )
  }

  return (
    <section aria-label='Статистика' className='mt-6'>
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        {data.statistics.map((item, index) => (
          <article
            key={`${item.label}-${index}`}
            className='group relative isolate overflow-hidden rounded-2xl border border-white/8 bg-[#141822]/75 p-5 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300/20 hover:bg-[#171d29] motion-reduce:transition-none'
          >
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-10 -top-12 -z-10 size-32 rounded-full bg-emerald-300/[0.07] blur-3xl transition group-hover:bg-emerald-300/12'
            />
            <div className='flex items-center gap-2'>
              <span
                aria-hidden='true'
                className='size-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.55)]'
              />
              <p className='text-xs font-semibold uppercase tracking-[0.14em] text-[#9ca3b4]'>
                {item.label}
              </p>
            </div>
            <p className='mt-5 wrap-break-word text-3xl font-bold tracking-tight text-[#e5e7ef] sm:text-4xl'>
              {item.value}
            </p>
            <div className='mt-5 h-px w-full bg-linear-to-r from-emerald-300/30 via-white/6 to-transparent' />
          </article>
        ))}
      </div>
    </section>
  )
}
