import { ReactNode, Suspense } from 'react'
import { Loader } from '../ui/loader/Loader'
import { Header } from './header/Header'
import { Sidebar } from './sidebar/Sidebar'

type DashboardLayoutProps = {
  children: ReactNode
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className='min-h-screen grid grid-cols-[1.2fr_6fr]'>
      <Sidebar />
      <main className='min-h-screen px-5'>
        <Suspense fallback={<Loader />}>
          <Header />
        </Suspense>
        {children}
      </main>
    </div>
  )
}
