import { siteConfig } from '@/shared/config'
import type { Profile, ProfileStat } from './types'

export const profile: Profile = {
  name: siteConfig.name,
  role: 'Vue.js / Tailwind CSS Specialist',
  location: `${siteConfig.location} (Удаленно)`,
  techStack: ['Vue 3', 'Vite', 'Tailwind v4', 'Pinia', 'JavaScript / TS'],
}

export const profileStats: ProfileStat[] = [
  { value: '4+', label: 'года опыта' },
  { value: '30+', label: 'проектов' },
  { value: '100%', label: 'чистый код' },
]
