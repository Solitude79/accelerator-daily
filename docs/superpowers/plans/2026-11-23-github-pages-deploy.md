# GitHub Pages Deployment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Автоматически публиковать сборку визитки на GitHub Pages по адресу `https://solitude79.github.io/accelerator-daily/`.

**Architecture:** GitHub Actions собирает проект на Node.js 22 и выгружает `dist/` как Pages-артефакт. Vite настроен на относительный `base`, чтобы ассеты работали из подпапки репозитория.

**Tech Stack:** Vite 8, Vue 3, TypeScript, GitHub Actions (`actions/checkout`, `actions/setup-node`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`).

**Spec:** `docs/superpowers/specs/2026-11-23-github-pages-deploy-design.md`

## Global Constraints

- Репозиторий: `Solitude79/accelerator-daily`, ветка деплоя — `main`.
- Публичный URL: `https://solitude79.github.io/accelerator-daily/`.
- `base: './'` — обязательно; `dist/` не коммитится.
- Node.js в CI — 22, установка зависимостей — `npm ci`.
- `npm run build` должен проходить без ошибок типов.

## Review Focus

- Favicon и ассеты должны резолвиться из `/accelerator-daily/`, а не из корня домена.
- Workflow должен иметь права `pages: write` и `id-token: write`, иначе деплой упадёт.
- Сборка не должна ломаться на предупреждениях TypeScript (`vue-tsc`).

---

### Task 1: Относительный base и проверка сборки

**Files:**
- Modify: `vite.config.ts:8-18`
- Test: проверка `dist/index.html` после сборки

**Interfaces:**
- Produces: `base: './'` в конфиге Vite — на него опирается Task 2 (артефакт должен работать из подпапки).

- [ ] **Step 1: Добавить `base: './'` в `vite.config.ts`**

В объект `defineConfig` рядом с `plugins`:

```ts
  // GitHub Pages: сайт живёт в подпапке репозитория, поэтому пути относительные
  base: './',
```

- [ ] **Step 2: Собрать проект**

Run: `npm run build`
Expected: `vue-tsc` без ошибок, `vite build` завершается `✓ built in ...`, в `dist/` есть `index.html` и `assets/`.

- [ ] **Step 3: Проверить относительные пути в `dist/index.html`**

Run: `Select-String -Path dist/index.html -Pattern 'href="\./|src="\./'`
Expected: найдены строки с `./assets/...` и `./favicon.svg`; абсолютных `"/assets/` и `"/favicon.svg` нет.

- [ ] **Step 4: Commit**

```bash
git add vite.config.ts
git commit -m "build: use relative base for GitHub Pages"
```

---

### Task 2: Workflow деплоя на GitHub Pages

**Files:**
- Create: `.github/workflows/deploy.yml`

**Interfaces:**
- Consumes: `base: './'` из Task 1.
- Produces: workflow `Deploy to GitHub Pages`, публикующий `dist/` на каждом пуше в `main`.

- [ ] **Step 1: Создать `.github/workflows/deploy.yml`**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Проверить YAML локально**

Run: `Get-Content .github/workflows/deploy.yml`
Expected: отступы согласованы, `path: dist`, блок `permissions` содержит `pages: write` и `id-token: write`.

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: deploy to GitHub Pages on push to main"
```

---

### Task 3: Раздел про деплой в README

**Files:**
- Modify: `README.md` — новый раздел после «Запуск»

**Interfaces:**
- Consumes: URL и workflow из Task 1–2.
- Produces: документация для ручного шага включения Pages.

- [ ] **Step 1: Добавить раздел после блока «Запуск»**

```markdown
## Деплой

Сайт автоматически собирается и публикуется на GitHub Pages при пуше в `main`
(workflow `.github/workflows/deploy.yml`).

- Публичный адрес: <https://solitude79.github.io/accelerator-daily/>
- Первый запуск: **Settings → Pages → Source → GitHub Actions**.
- Ручной запуск: **Actions → Deploy to GitHub Pages → Run workflow**.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: describe GitHub Pages deployment"
```

---

### Task 4: Публикация

**Files:**
- Нет изменений кода.

**Interfaces:**
- Consumes: коммиты Task 1–3.
- Produces: работающий сайт на Pages.

- [ ] **Step 1: Отправить коммиты в GitHub**

Run: `git push origin main`
Expected: push проходит; в GitHub → Actions появляется запуск `Deploy to GitHub Pages`.

- [ ] **Step 2: Включить Pages (ручной шаг)**

В GitHub: **Settings → Pages → Source → GitHub Actions**.
Expected: источник — GitHub Actions.

- [ ] **Step 3: Проверить сайт**

Run: `Invoke-WebRequest https://solitude79.github.io/accelerator-daily/ -UseBasicParsing`
Expected: HTTP 200, в HTML подключён `./assets/index-*.js`; страница визитки открывается, стили и favicon на месте.
