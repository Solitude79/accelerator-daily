import { siteConfig } from '@/shared/config'
import type { SocialLink } from './types'

export const socials: SocialLink[] = [
  { label: 'GitHub', short: 'GH', href: siteConfig.contacts.github.url },
  { label: 'Telegram', short: 'TG', href: siteConfig.contacts.telegram.url },
  { label: 'LinkedIn', short: 'IN', href: 'https://linkedin.com' },
  { label: 'Behance', short: 'BE', href: 'https://behance.net' },
]
