import { siteConfig } from '@/shared/config'
import type { ContactChannel } from './types'

export const contacts: ContactChannel[] = [
  {
    icon: '✉️',
    label: 'Email',
    value: siteConfig.contacts.email,
    href: `mailto:${siteConfig.contacts.email}`,
  },
  {
    icon: '💬',
    label: 'Telegram',
    value: siteConfig.contacts.telegram.handle,
    href: siteConfig.contacts.telegram.url,
  },
  {
    icon: '💼',
    label: 'GitHub',
    value: siteConfig.contacts.github.handle,
    href: siteConfig.contacts.github.url,
  },
  {
    icon: '📍',
    label: 'Локация',
    value: siteConfig.location,
    href: '#',
  },
]
