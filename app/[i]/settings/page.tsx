import { NO_INDEX_PAGE } from '@/config/seo.config'
import type { Metadata } from 'next'
import { Settings } from './Settings'

export const metadata: Metadata = {
  title: 'Settings',
  ...NO_INDEX_PAGE
}

export default function SettingsPage() {
  return <Settings />
}
