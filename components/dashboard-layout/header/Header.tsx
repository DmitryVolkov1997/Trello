'use client'
import { Heading } from '@/components/ui/heading/Heading'
import { PAGES } from '@/config/pages-routes'
import { usePathname } from 'next/navigation'
import { Profile } from './profile/Profile'

const pagesTitles: Record<string, string> = {
  [PAGES.SETTINGS]: 'Настройки',
  [PAGES.HOME]: 'Статистика',
  [PAGES.HABITS]: 'Привычки',
  [PAGES.TASKS]: 'Задачи',
  [PAGES.TIMER]: 'Таймер'
}

export const Header = () => {
  const pathname = usePathname()
  const title = pagesTitles[pathname] || 'Панель управления'

  return (
    <header className='flex items-center justify-between border-b border-white/8 py-3'>
      <Heading as='h2'>{title}</Heading>

      <Profile />
    </header>
  )
}
