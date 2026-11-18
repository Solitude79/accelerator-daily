export interface Advantage {
  icon: string
  title: string
  description: string
}

export const advantages: Advantage[] = [
  {
    icon: '🎨',
    title: 'Современный UI/UX',
    description:
      'Разрабатываю интерфейсы, которыми приятно пользоваться. Особое внимание уделяю типографике, палитре и анимациям.',
  },
  {
    icon: '⚡',
    title: 'Высокая скорость',
    description:
      'Оптимизирую бандлы и запросы. Vue 3 Composition API и Vite обеспечивают моментальный рендеринг и плавный отклик.',
  },
  {
    icon: '📱',
    title: 'Адаптивность',
    description:
      'Идеальное отображение на смартфонах, планшетах и 4K-мониторах благодаря продуманной Tailwind-верстке.',
  },
]
