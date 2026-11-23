# Николай Бабушников — визитка на Vue 3 + TypeScript

Одностраничный сайт-визитка в пастельно-зелёной палитре, построенный по методологии **Feature-Sliced Design**.

## Стек

- **Vue 3** (Composition API, `<script setup lang="ts">`)
- **TypeScript** (строгий режим, проверка через `vue-tsc`)
- **Vite** — сборка и dev-сервер
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **FSD** — слои `app → pages → widgets → features → entities → shared`

## Запуск

```bash
npm install
npm run dev         # http://localhost:5173
npm run type-check  # проверка типов (vue-tsc)
npm run build       # проверка типов + production-сборка в dist/
npm run preview     # локальный предпросмотр сборки
```

## Деплой

Сайт автоматически собирается и публикуется на GitHub Pages при пуше в `main`
(workflow `.github/workflows/deploy.yml`).

- Публичный адрес: <https://solitude79.github.io/accelerator-daily/>
- Первый запуск: **Settings → Pages → Source → GitHub Actions**.
- Ручной запуск: **Actions → Deploy to GitHub Pages → Run workflow**.

## Структура (FSD)

```
src/
├── app/                          # инициализация приложения
│   ├── App.vue                   # корневой layout: Header + Page + Footer
│   ├── main.ts                   # точка входа
│   └── styles/style.css          # подключение Tailwind + базовые стили
│
├── pages/                        # страницы
│   └── home/
│       └── ui/HomePage.vue       # композиция секций-виджетов
│
├── widgets/                      # самостоятельные блоки страницы
│   ├── site-header/              # шапка: бренд, меню, CTA, мобильное меню
│   ├── hero-section/             # первый экран: заголовок, CTA, карточка профиля
│   ├── about-section/            # «О себе» — 3 преимущества
│   ├── skills-section/           # навыки с прогресс-барами
│   ├── projects-section/         # сетка проектов
│   ├── contact-section/          # контакты + форма
│   └── site-footer/              # подвал: бренд, навигация, соцсети
│
├── features/                     # пользовательские сценарии
│   ├── mobile-nav/               # composable + кнопка + drawer мобильного меню
│   └── contact-form/             # composable формы + UI отправки сообщения
│
├── entities/                     # бизнес-сущности с их моделью и UI
│   ├── profile/                  # профиль: карточка и статистика
│   ├── project/                  # проект: тип, список, карточка
│   ├── skill/                    # навык: тип, группы, карточка с прогрессом
│   └── contact/                  # контакты и соцсети: данные, ссылки, кнопки
│
├── shared/                       # переиспользуемая база
│   ├── config/                   # siteConfig (имя, контакты), navLinks
│   ├── types/                    # общие типы (NavLink)
│   └── ui/                       # AppContainer, SectionHeading
│
└── vite-env.d.ts
```

Каждый слайс имеет публичный API — `index.ts` в корне слайса. Импорты идут только через
barrel-файлы и алиас `@/` (например, `@/entities/project`), без залезания во внутреннюю
структуру (`/model`, `/ui`).

## Правила слоёв

- Слой может импортировать только слои **ниже** себя: `app → pages → widgets → features → entities → shared`.
- Импорты внутри одного слоя — только через публичный API слайса.
- `shared` не знает ни о чём выше; данные о человеке лежат в одном месте — `shared/config/site.ts`,
  поэтому имя, инициалы и контакты меняются в одном файле и подхватываются шапкой, hero, контактами и подвалом.

## Что можно поменять под себя

- **Имя, должность, контакты** — `shared/config/site.ts` (и `<title>` / `<meta>` в `index.html`).
- **Навигация** — `shared/config/navigation.ts`.
- **Навыки** — `entities/skill/model/skills.ts`.
- **Проекты** — `entities/project/model/projects.ts`.
- **Преимущества** — `widgets/about-section/model/advantages.ts`.
- **Соцсети** — `entities/contact/model/socials.ts`.
- **Цвета** — классы `emerald-*` / `stone-*` (палитра Tailwind).

Форма обратной связи работает в демо-режиме (без бэкенда) — логика в
`features/contact-form/model/useContactForm.ts`.
