import type { Project } from './types'

export const projects: Project[] = [
  {
    emoji: '🛒',
    tag: 'E-commerce',
    title: 'GreenMarket',
    description:
      'Магазин органических продуктов с корзиной, фильтрами и оплатой. Полностью адаптивный интерфейс и быстрая загрузка.',
    tech: ['Vue 3', 'Pinia', 'Tailwind', 'REST API'],
  },
  {
    emoji: '📊',
    tag: 'Dashboard',
    title: 'EcoMetrics',
    description:
      'Панель аналитики с интерактивными графиками, тёмной темой и экспортом отчетов в реальном времени.',
    tech: ['Vue 3', 'TypeScript', 'Chart.js', 'Vite'],
  },
  {
    emoji: '🌿',
    tag: 'Landing',
    title: 'Botanica Studio',
    description:
      'Промо-страница дизайн-студии с плавными анимациями появления и параллакс-эффектами при скролле.',
    tech: ['Vue 3', 'Tailwind', 'GSAP'],
  },
  {
    emoji: '📝',
    tag: 'SaaS',
    title: 'TaskFlow',
    description:
      'Канбан-доска для команд с drag-and-drop, ролями пользователей и синхронизацией между вкладками.',
    tech: ['Vue 3', 'Pinia', 'WebSocket'],
  },
  {
    emoji: '🎓',
    tag: 'EdTech',
    title: 'LinguaPath',
    description:
      'Платформа для изучения языков с интерактивными карточками, прогрессом и системой достижений.',
    tech: ['Vue 3', 'Vue Router', 'Tailwind'],
  },
  {
    emoji: '🎵',
    tag: 'Media',
    title: 'SoundLeaf',
    description:
      'Веб-плеер с плейлистами, визуализацией аудио и офлайн-режимом через Service Worker.',
    tech: ['Vue 3', 'Web Audio API', 'PWA'],
  },
]
