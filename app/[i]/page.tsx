import type { Metadata } from 'next'
import { Statictics } from './Statictics'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Dashboard Page'
}

export default function DashboardPage() {
  return (
    <main>
      <Statictics />
    </main>
  )
}
