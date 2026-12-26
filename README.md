# Aeronix

Багатосторінковий сайт компанії Aeronix (промислові дрони, LiDAR-геодезія та автономний аеромоніторинг) на React 19, Vite, Tailwind CSS v4 та `shadcn/ui`.

## Вимоги

- Node.js (рекомендовано LTS)
- npm (або Bun — у репозиторії наявні `package-lock.json` та `bun.lock`)

## Швидкий старт

```sh
npm install
npm run dev
```

## Команди

| Команда | Призначення |
| --- | --- |
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run build` | Перевірка TypeScript (`tsc -b`) та production-збірка у `dist/` |
| `npm run lint` | Перевірка коду через ESLint |
| `npm run preview` | Локальний перегляд production-збірки |

## Структура проєкту

```text
public/
  llms.txt, pricing.md, robots.txt, sitemap.xml
  assets/                # Фото, фавікон та логотипи партнерів
src/
  components/
    blog/                # Компоненти блогу
    forms/               # Компоненти форм
    layout/              # Navbar, Footer
    sections/            # Секції сторінок (Hero, Compliance, WhyAeronix, IndustriesStrip тощо)
    ui/                  # shadcn/ui примітиви
  data/                  # Дані сайту, послуг і статей
  hooks/                 # Користувацькі хуки
  lib/                   # Утиліти
  pages/                 # Home, About, ServiceDetail, Pricing, Blog, BlogDetail, Contact, NotFound
  utils/                 # Допоміжні функції
  index.css              # Токени (`#6366f1` на темній графітовій базі `#090a0d`, шрифт Manrope)
```

## Перед продакшеном

- Усі форми відправляються в **демо-режимі** (імітація запиту `450 мс` і локальний стан успіху без реального мережевого запиту).
- Оновіть домен `aeronix.ua` у SEO/GEO-файлах (`public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `index.html`) та замініть тестові контакти.
