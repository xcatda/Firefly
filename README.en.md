
<img src="./docs/images/1131.png" width = "350" height = "500" alt="Firefly" align=right />

<div align="center">

# Robina
> A fresh and elegant Astro static blog theme template, customized based on Firefly
> 

</div>


---
📖 README:
**[简体中文](README.md)** | **[繁體中文](docs/README.zh-TW.md)** | **[English](README.en.md)** | **[日本語](docs/README.ja.md)** | **[Русский](docs/README.ru.md)**

🚀 Quick Guide:

[**🍀My Blog**](https://robina.ccwu.cc) 

[**📝Documentation**](https://docs-firefly.cuteleaf.cn/) /

# Introduction

😁This blog uses the Firefly template and is constantly being customized.



⚡ Static Site Generation: Ultra-fast loading and SEO optimization powered by Astro

🎨 Modern Design: Clean and beautiful interface with customizable theme colors

📱 Mobile Friendly: Perfect responsive experience with dedicated mobile optimizations

🔧 Highly Configurable: Most feature modules can be customized via configuration files

<img alt="firefly" src="./docs/images/1.webp" />
<img alt="Lighthouse" src="./docs/images/Lighthouse.png" />

>[!TIP]
>
>Firefly is a fresh, elegant, and modern personal blog theme template developed with the Astro framework and based on the Fuwari template, designed for tech enthusiasts and content creators. It combines a modern web stack with rich feature modules and a highly customizable interface, making it easy to build a professional and beautiful personal blog.
>
>For key layouts, Firefly innovatively adds dual sidebars, article grid (multi-column) layout, and masonry layout.
>
>It also adds widgets such as site statistics, calendar, table of contents, music player, and quick category navigation, making the sidebar and overall page layout richer.
>
>Share posters, related article recommendations, random articles, and other components are also included to enrich article pages.
>
>**If you reference or use the above component designs and related code from Firefly, please credit Firefly.**
>
>Firefly also retains the original Fuwari layout, which you can freely switch between in the configuration file according to your preference.
>
>**For more layout configuration and demos, see: [Firefly Layout System Explained](https://firefly.cuteleaf.cn/posts/firefly-layout-system/)**
>
>Firefly supports i18n multilingual UI, but except for Simplified Chinese, all other languages are AI-translated. If you find any errors, feel free to submit a [Pull Request](https://github.com/CuteLeaf/Firefly/pulls) to fix them.

## ✨ Features

### Core Features

- [x] **Astro + Tailwind CSS** - Ultra-fast static site generation with a modern tech stack
- [x] **Smooth Animations** - Swup page transitions for a silky browsing experience
- [x] **Responsive Design** - Perfectly adapts to desktop, tablet, and mobile devices
- [x] **Multilingual Support** - i18n with UI in Simplified Chinese, Traditional Chinese, English, Japanese, and Russian
- [x] **Full-text Search** - Client-side search powered by Pagefind with article content indexing

### Personalization
- [x] **Dynamic Sidebar** - Supports single or dual sidebars
- [x] **Article Layout** - Supports list (single column), grid (multi-column / masonry) layouts
- [x] **Font Management** - Custom fonts with a rich font selector
- [x] **Footer Configuration** - HTML content injection for full customization
- [x] **Light / Dark Mode** - Light, dark, and system-following modes
- [x] **Navbar Customization** - Fully customizable logo, title, and links
- [x] **Wallpaper Mode Switching** - Banner wallpaper, full-screen transparent wallpaper, and solid background
- [x] **Theme Color Customization** - 360° hue adjustment

If you have useful features or optimizations, please submit a [Pull Request](https://github.com/CuteLeaf/Firefly/pulls)

## 🚀 Quick Start

### Requirements

- Node.js ≥ 22
- pnpm ≥ 9

1. **Configure your blog:**
   - Edit the configuration files in `src/config/` to customize your blog settings

2. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Your blog will be available at `http://localhost:4321`

### Hosting & Deployment
- **Refer to the [official guide](https://docs.astro.build/en/guides/deploy/) to deploy your blog to Vercel, Netlify, Cloudflare Pages, EdgeOne Pages, etc.**
- **Vercel**, **Netlify**, and other mainstream platforms support automatic deployment and select the appropriate adapter based on the environment.

   Framework preset: `Astro`

   Root directory: `./`

   Output directory: `dist`

   Build command: `pnpm run build`

   Install command: `pnpm install`

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CuteLeaf/Firefly&project-name=Firefly&repository-name=Firefly)
   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/CuteLeaf/Firefly)

## 📖 Configuration Guide

> 📚 **Detailed Documentation**: Check out the [Firefly Documentation](https://docs-firefly.cuteleaf.cn/) for a complete configuration guide

### Set Site Language

To set the default language of your blog, edit `src/config/siteConfig.ts`:

```typescript
// Define site language
const SITE_LANG = "zh_CN";
```

**Supported language codes:**
- `zh_CN` - Simplified Chinese
- `zh_TW` - Traditional Chinese
- `en` - English
- `ja` - Japanese
- `ru` - Russian

### Configuration File Structure

```
src/
├── config/
│   ├── index.ts              # Configuration index
│   ├── siteConfig.ts         # Basic site configuration
│   ├── backgroundWallpaper.ts # Background wallpaper configuration
│   ├── profileConfig.ts      # User profile configuration
│   ├── commentConfig.ts      # Comment system configuration
│   ├── announcementConfig.ts # Announcement configuration
│   ├── licenseConfig.ts      # License configuration
│   ├── footerConfig.ts       # Footer configuration
│   ├── FooterConfig.html     # Footer HTML content
│   ├── expressiveCodeConfig.ts # Code highlighting configuration
│   ├── sakuraConfig.ts       # Sakura effect configuration
│   ├── fontConfig.ts         # Font configuration
│   ├── sidebarConfig.ts      # Sidebar layout configuration
│   ├── navBarConfig.ts       # Navbar configuration
│   ├── musicConfig.ts        # Music player configuration
│   ├── pioConfig.ts          # Live2D mascot configuration
│   ├── adConfig.ts           # Ad configuration
│   ├── friendsConfig.ts      # Friend links configuration
│   ├── galleryConfig.ts      # Gallery configuration
│   ├── sponsorConfig.ts      # Sponsor configuration
│   └── coverImageConfig.ts  # Article cover image configuration
```

## ⚙️ Article Frontmatter

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg  # Or use "api" to enable random cover images
tags: [Foo, Bar]
category: Front-end
draft: false
lang: zh-CN      # Only needed when the article language differs from the site language in `siteConfig.ts`
pinned: false    # Pin to top
comment: true    # Allow comments
---
```

## 🧩 Markdown Extended Syntax

In addition to the [GitHub Flavored Markdown](https://github.github.com/gfm/) supported by Astro by default, the following extra Markdown features are included:

- Admonitions - Supports GitHub, Obsidian, and VitePress styles ([Preview & Usage](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- GitHub Repository Cards ([Preview & Usage](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- Enhanced code blocks based on Expressive Code ([Preview](http://firefly.cuteleaf.cn/posts/code-examples/) / [Docs](https://expressive-code.com/))

## 🧞 Commands

All commands must be run in the project root directory:

| Command                    | Action                                        |
| :------------------------- | :-------------------------------------------- |
| `pnpm install`             | Install dependencies                          |
| `pnpm dev`                 | Start local dev server at `localhost:4321`    |
| `pnpm build`               | Build the site to `./dist/`                   |
| `pnpm preview`             | Preview the built site locally                |
| `pnpm check`               | Check code for errors                         |
| `pnpm format`              | Format code with Biome                        |
| `pnpm new-post <filename>` | Create a new post                             |
| `pnpm astro ...`           | Run `astro add`, `astro check`, etc.          |
| `pnpm astro --help`        | Show Astro CLI help                           |
| `pnpm note "text"`         | Quick note                                    |

## 🙏 Acknowledgements

Many thanks to Firefly for letting me have my own blog.

Many thanks to [saicaca](https://github.com/saicaca) for the [fuwari](https://github.com/saicaca/fuwari) template, on which Firefly is based.

Some Firefly image assets are copyrighted by [miHoYo](https://www.mihoyo.com/), developer of [Honkai: Star Rail](https://sr.mihoyo.com/).

Some Genshin Impact image assets are copyrighted by [miHoYo](https://www.mihoyo.com/), developer of [Genshin Impact](https://www.yuanshen.com).

### Tech Stack

- [Astro](https://astro.build) 
- [Tailwind CSS](https://tailwindcss.com) 
- [Iconify](https://iconify.design)

### Inspired By

- [fuwari](https://github.com/saicaca/fuwari)
- [hexo-theme-shoka](https://github.com/amehime/hexo-theme-shoka)
- [astro-koharu](https://github.com/cosZone/astro-koharu)
- [Mizuki](https://github.com/matsuzaka-yuki/Mizuki)

### Other References
- Blogger `霞葉`'s [Bangumi Collection](https://kasuha.com/posts/fuwari-enhance-ep2/) page component
- Bilibili creator `公公的日常`'s chibi [Firefly mascot Spine animation data](https://www.bilibili.com/video/BV1fuVzzdE5y) 

## 📝 License

This project is open source under the [MIT license](https://mit-license.org/). See the [LICENSE](./LICENSE) file for details.

Originally forked from [saicaca/fuwari](https://github.com/saicaca/fuwari), thanks to the original author for their contribution.

**Copyright Notice:**
- Copyright (c) 2024 [saicaca](https://github.com/saicaca) - [fuwari](https://github.com/saicaca/fuwari)
- Copyright (c) 2025 [CuteLeaf](https://github.com/CuteLeaf) - [Firefly](https://github.com/CuteLeaf/Firefly) 

Under the MIT license, you are free to use, modify, and distribute the code, provided the above copyright notice is retained.

## 🍀 Contributors

Thanks to the following contributors for their work on this project. If you have questions or suggestions, please submit an [Issue](https://github.com/CuteLeaf/Firefly/issues) or a [Pull Request](https://github.com/CuteLeaf/Firefly/pulls).

><a href="https://github.com/CuteLeaf/Firefly/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=CuteLeaf/Firefly" />
></a>

Thanks to the following contributors for their work on the original [fuwari](https://github.com/saicaca/fuwari) project, which laid the foundation for this one.

><a href="https://github.com/saicaca/fuwari/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=saicaca/fuwari" />
></a>


<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->
