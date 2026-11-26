import { NO_INDEX_PAGE } from '@/config/seo.config'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'HOME',
  ...NO_INDEX_PAGE
}

export default function Home() {
  redirect('/auth')
}
// user.service.ts, add type for user in auth.types.ts(UserForm)
