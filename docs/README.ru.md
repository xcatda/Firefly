
<img src="./images/1131.png" width = "350" height = "500" alt="Firefly" align=right />

<div align="center">

# Robina
> Свежий и красивый шаблон статического блога на Astro, созданный на основе Firefly
> 

</div>


---
📖 README:
**[简体中文](../README.md)** | **[繁體中文](README.zh-TW.md)** | **[English](../README.en.md)** | **[日本語](README.ja.md)** | **[Русский](README.ru.md)**

🚀 Быстрый старт:

[**🍀Мой блог**](https://robina.ccwu.cc) 

[**📝Документация**](https://docs-firefly.cuteleaf.cn/) /

# О проекте

😁Этот блог использует шаблон Firefly и постоянно дорабатывается



⚡ Статическая генерация: сверхбыстрая загрузка и SEO-оптимизация на базе Astro

🎨 Современный дизайн: чистый и красивый интерфейс с настраиваемым цветом темы

📱 Адаптивность: безупречный отклик на мобильных устройствах с отдельной оптимизацией

🔧 Гибкая настройка: большинство модулей настраиваются через конфигурационные файлы

<img alt="firefly" src="./images/1.webp" />
<img alt="Lighthouse" src="./images/Lighthouse.png" />

>[!TIP]
>
>Firefly — это свежий, красивый и современный шаблон персонального блога, разработанный на фреймворке Astro на основе шаблона Fuwari и предназначенный для технических энтузиастов и авторов контента. Шаблон объединяет современный веб-стек, богатый набор функциональных модулей и гибкий интерфейс, позволяя легко создать профессиональный и красивый личный блог.
>
>В ключевых макетах Firefly новаторски добавил две боковые панели, сетку статей (многоколоночную раскладку) и раскладку «водопад» (masonry).
>
>Также добавлены виджеты: статистика сайта, календарь, оглавление статьи, музыкальный плеер и быстрая навигация по категориям — они делают боковую панель и страницу в целом насыщеннее.
>
>Кроме того, появились компоненты для публикации в соцсети, рекомендации похожих статей и случайные статьи, обогащающие страницу публикации.
>
>**Если вы используете или ссылаетесь на указанные выше компоненты и код Firefly, пожалуйста, укажите источник — Firefly.**
>
>Firefly также сохранил оригинальную раскладку Fuwari, переключаться между ними можно свободно в конфигурационном файле.
>
>**Подробнее о настройках макетов и примерах: [Разбор системы макетов Firefly](https://firefly.cuteleaf.cn/posts/firefly-layout-system/)**
>
>Firefly поддерживает многоязычный интерфейс i18n, но кроме упрощённого китайского все языки переведены с помощью ИИ. Если вы найдёте ошибку, приветствуется [Pull Request](https://github.com/CuteLeaf/Firefly/pulls) с исправлением.

## ✨ Возможности

### Основные функции

- [x] **Astro + Tailwind CSS** - сверхбыстрая статическая генерация на современном стеке
- [x] **Плавные анимации** - переходы между страницами через Swup для комфортного просмотра
- [x] **Адаптивный дизайн** - отлично подходит для ПК, планшетов и смартфонов
- [x] **Многоязычность** - i18n: упрощённый китайский, традиционный китайский, английский, японский, русский
- [x] **Полнотекстовый поиск** - клиентский поиск на Pagefind с индексацией содержимого статей

### Персонализация
- [x] **Динамическая боковая панель** - поддержка одной или двух панелей
- [x] **Макет статей** - список (одна колонка), сетка (несколько колонок / «водопад»)
- [x] **Управление шрифтами** - пользовательские шрифты и удобный выбор
- [x] **Настройка подвала** - вставка HTML и полная кастомизация
- [x] **Светлая и тёмная темы** - светлая, тёмная и режим «как в системе»
- [x] **Настройка навигации** - логотип, заголовок и ссылки полностью настраиваются
- [x] **Режимы фона** - баннер, прозрачный полноэкранный фон и однотонный фон
- [x] **Настройка цвета темы** - регулировка оттенка в диапазоне 360°

Если у вас есть полезные функции или улучшения, отправьте [Pull Request](https://github.com/CuteLeaf/Firefly/pulls)

## 🚀 Быстрый старт

### Требования

- Node.js ≥ 22
- pnpm ≥ 9

1. **Настройте блог:**
   - Отредактируйте файлы в каталоге `src/config/`, чтобы настроить блог

2. **Запустите сервер разработки:**
   ```bash
   pnpm dev
   ```
   Блог будет доступен по адресу `http://localhost:4321`

### Развёртывание на хостинге
- **Следуйте [официальному руководству](https://docs.astro.build/ru/guides/deploy/), чтобы разместить блог на Vercel, Netlify, Cloudflare Pages, EdgeOne Pages и других платформах.**
- **Vercel**, **Netlify** и другие популярные платформы поддерживают авторазвёртывание и автоматически выбирают подходящий адаптер под окружение.

   Пресет фреймворка: `Astro`

   Корневой каталог: `./`

   Каталог вывода: `dist`

   Команда сборки: `pnpm run build`

   Команда установки: `pnpm install`

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CuteLeaf/Firefly&project-name=Firefly&repository-name=Firefly)
   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/CuteLeaf/Firefly)

## 📖 Руководство по настройке

> 📚 **Подробная документация**: полное руководство доступно в [Firefly 使用文档](https://docs-firefly.cuteleaf.cn/)

### Язык сайта

Чтобы задать язык блога по умолчанию, отредактируйте `src/config/siteConfig.ts`:

```typescript
// 定義サイト語言
const SITE_LANG = "zh_CN";
```

**Поддерживаемые коды языков:**
- `zh_CN` - упрощённый китайский
- `zh_TW` - традиционный китайский
- `en` - английский
- `ja` - японский
- `ru` - русский

### Структура файлов конфигурации

```
src/
├── config/
│   ├── index.ts              # Индекс конфигурации
│   ├── siteConfig.ts         # Основные настройки сайта
│   ├── backgroundWallpaper.ts # Настройки фоновых обоев
│   ├── profileConfig.ts      # Профиль автора
│   ├── commentConfig.ts      # Система комментариев
│   ├── announcementConfig.ts # Объявления
│   ├── licenseConfig.ts      # Лицензия
│   ├── footerConfig.ts       # Подвал
│   ├── FooterConfig.html     # HTML-содержимое подвала
│   ├── expressiveCodeConfig.ts # Подсветка кода
│   ├── sakuraConfig.ts       # Эффект лепестков сакуры
│   ├── fontConfig.ts         # Шрифты
│   ├── sidebarConfig.ts      # Раскладка боковой панели
│   ├── navBarConfig.ts       # Навигационная панель
│   ├── musicConfig.ts        # Музыкальный плеер
│   ├── pioConfig.ts          # Персонаж-маскот
│   ├── adConfig.ts           # Реклама
│   ├── friendsConfig.ts      # Ссылки на друзей
│   ├── galleryConfig.ts      # Галерея
│   ├── sponsorConfig.ts      # Поддержка автора
│   └── coverImageConfig.ts  # Обложки статей
```

## ⚙️ Frontmatter статьи

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg  # или "api" для случайной обложки
tags: [Foo, Bar]
category: Front-end
draft: false
lang: zh-CN      # Указывается только если язык статьи отличается от языка сайта в `siteConfig.ts`
pinned: false    # Закрепить статью
comment: true    # Разрешить комментарии
---
```

## 🧩 Расширенный синтаксис Markdown

Помимо [GitHub Flavored Markdown](https://github.github.com/gfm/), поддерживаемого Astro по умолчанию, доступны дополнительные возможности:

- Блоки примечаний (Admonitions) - стили GitHub, Obsidian и VitePress ([пример и использование](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- Карточки репозиториев GitHub ([пример и использование](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- Улучшенные блоки кода на основе Expressive Code ([пример](http://firefly.cuteleaf.cn/posts/code-examples/) / [документация](https://expressive-code.com/))

## 🧞 Команды

Все команды выполняются в корневом каталоге проекта:

| Command                    | Action                                              |
| :------------------------- | :-------------------------------------------------- |
| `pnpm install`             | Установить зависимости                              |
| `pnpm dev`                 | Запустить локальный сервер на `localhost:4321`      |
| `pnpm build`               | Собрать сайт в `./dist/`                            |
| `pnpm preview`             | Локальный просмотр собранного сайта                 |
| `pnpm check`               | Проверить код на ошибки                             |
| `pnpm format`              | Отформатировать код с помощью Biome                 |
| `pnpm new-post <filename>` | Создать новую статью                                |
| `pnpm astro ...`           | Выполнить `astro add`, `astro check` и др.          |
| `pnpm astro --help`        | Показать справку Astro CLI                          |
| `pnpm note "text"`         | Быстрая заметка                                     |

## 🙏 Благодарности

Огромное спасибо Firefly за возможность вести собственный блог.

Огромное спасибо [saicaca](https://github.com/saicaca) за шаблон [fuwari](https://github.com/saicaca/fuwari), на основе которого разработан Firefly.

Часть графических материалов Firefly принадлежит игре [《崩坏：星穹铁道》](https://sr.mihoyo.com/) и защищена авторскими правами разработчика [miHoYo](https://www.mihoyo.com/).

Часть графических материалов Genshin Impact защищена авторскими правами разработчика [miHoYo](https://www.mihoyo.com/) игры [《原神》](https://www.yuanshen.com).

### Технологический стек

- [Astro](https://astro.build) 
- [Tailwind CSS](https://tailwindcss.com) 
- [Iconify](https://iconify.design)

### Проекты-источники вдохновения

- [fuwari](https://github.com/saicaca/fuwari)
- [hexo-theme-shoka](https://github.com/amehime/hexo-theme-shoka)
- [astro-koharu](https://github.com/cosZone/astro-koharu)
- [Mizuki](https://github.com/matsuzaka-yuki/Mizuki)

### Другие материалы
- Компонент страницы [Bangumi 收藏](https://kasuha.com/posts/fuwari-enhance-ep2/) блогера `霞葉`
- Данные Spine для чиби-маскота [流萤看板娘](https://www.bilibili.com/video/BV1fuVzzdE5y) от автора Bilibili `公公的日常` 

## 📝 Лицензия

Проект распространяется с открытым исходным кодом по лицензии [MIT license](https://mit-license.org/). Подробности в файле [LICENSE](../LICENSE).

Первоначально был создан как форк [saicaca/fuwari](https://github.com/saicaca/fuwari) — спасибо автору за вклад.

**Уведомление об авторских правах:**
- Copyright (c) 2024 [saicaca](https://github.com/saicaca) - [fuwari](https://github.com/saicaca/fuwari)
- Copyright (c) 2025 [CuteLeaf](https://github.com/CuteLeaf) - [Firefly](https://github.com/CuteLeaf/Firefly) 

По лицензии MIT вы можете свободно использовать, изменять и распространять код при сохранении указанного выше уведомления об авторских правах.

## 🍀 Участники

Спасибо всем участникам, внесшим вклад в этот проект. Если у вас есть вопросы или предложения, отправьте [Issue](https://github.com/CuteLeaf/Firefly/issues) или [Pull Request](https://github.com/CuteLeaf/Firefly/pulls).

><a href="https://github.com/CuteLeaf/Firefly/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=CuteLeaf/Firefly" />
></a>

Также спасибо участникам оригинального проекта [fuwari](https://github.com/saicaca/fuwari), заложившего основу для этого проекта.

><a href="https://github.com/saicaca/fuwari/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=saicaca/fuwari" />
></a>


<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->
