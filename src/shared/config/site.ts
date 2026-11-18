export interface SiteContactHandle {
  /** Отображаемое значение (например, @username) */
  handle: string
  /** Ссылка на профиль */
  url: string
}

export interface SiteConfig {
  /** Полное имя, используется в шапке, карточке профиля и подвале */
  name: string
  /** Инициалы для логотипа */
  initials: string
  /** Должность */
  role: string
  /** Город и формат работы */
  location: string
  /** Короткое описание для подвала */
  description: string
  contacts: {
    email: string
    telegram: SiteContactHandle
    github: SiteContactHandle
  }
}

export const siteConfig: SiteConfig = {
  name: 'Николай Бабушников',
  initials: 'НБ',
  role: 'Frontend Developer',
  location: 'Москва, Россия',
  description:
    'Создаю современные веб-интерфейсы на Vue 3 и Tailwind CSS. Открыт к сотрудничеству.',
  contacts: {
    email: 'hello@nikolay.dev',
    telegram: { handle: '@nikolay_dev', url: 'https://t.me/nikolay_dev' },
    github: { handle: 'github.com/nikolay-dev', url: 'https://github.com/nikolay-dev' },
  },
}
