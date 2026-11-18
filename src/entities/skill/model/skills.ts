import type { SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Core',
    icon: '⚡',
    items: [
      { name: 'Vue 3 / Composition API', level: 95 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Pinia / Vuex', level: 90 },
    ],
  },
  {
    title: 'Стили и Верстка',
    icon: '🎨',
    items: [
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5 / Semantic Web', level: 95 },
      { name: 'CSS3 / SASS / BEM', level: 90 },
      { name: 'Adaptive & Responsive', level: 95 },
    ],
  },
  {
    title: 'Инструменты & Инфраструктура',
    icon: '🛠️',
    items: [
      { name: 'Vite / Webpack', level: 88 },
      { name: 'Git / GitHub / GitLab', level: 90 },
      { name: 'REST API / Axios', level: 92 },
      { name: 'Figma to Code', level: 85 },
    ],
  },
]
