
<img src="./images/1131.png" width = "350" height = "500" alt="Firefly" align=right />

<div align="center">

# Robina
> 一款清新美觀的 Astro 靜態部落格主題範本，基於 Firefly 範本改造
> 

</div>


---
📖 README：
**[简体中文](../README.md)** | **[繁體中文](README.zh-TW.md)** | **[English](../README.en.md)** | **[日本語](README.ja.md)** | **[Русский](README.ru.md)**

🚀 快速指南：

[**🍀我的部落格**](https://robina.ccwu.cc) 

[**📝使用文件**](https://docs-firefly.cuteleaf.cn/) /

# 簡介

😁本部落格套用了 Firefly 範本，並持續自訂中



⚡ 靜態網站產生：基於 Astro 的超快載入速度與 SEO 最佳化

🎨 現代化設計：簡潔美觀的介面，支援自訂主題色

📱 行動裝置友善：完美的響應式體驗，針對行動端特別最佳化

🔧 高度可設定：大部分功能模組皆可透過設定檔自訂

<img alt="firefly" src="./images/1.webp" />
<img alt="Lighthouse" src="./images/Lighthouse.png" />

>[!TIP]
>
>Firefly 是一款以 Astro 框架及 Fuwari 範本為基礎開發的清新美觀、現代化個人部落格主題範本，專為技術愛好者與內容創作者設計。此主題融合現代 Web 技術棧，提供豐富的功能模組與高度可自訂的介面，讓您能輕鬆打造出專業又美觀的個人部落格網站。
>
>在重要版面配置上，Firefly 創新地加入了左右雙側邊欄、文章網格（多欄）版面配置，以及瀑布流版面配置。
>
>另外新增了網站統計、日曆、文章目錄、音樂播放器、快速分類導覽等小工具，讓側邊欄與整體頁面配置更加豐富。
>
>同時也新增了分享海報、相關文章推薦、隨機文章等元件，讓文章頁面內容更充實。
>
>**若您參考或使用了 Firefly 上述的元件設計及相關程式碼，請註明出自 Firefly。**
>
>Firefly 也保留了原版 Fuwari 的版面配置，可依個人喜好在設定檔中自由切換。
>
>**更多版面配置與展示請見：[Firefly 版面系統詳解](https://firefly.cuteleaf.cn/posts/firefly-layout-system/)**
>
>Firefly 支援 i18n 多語言 UI，但除簡體中文外，其餘語言皆為 AI 翻譯轉換，若有錯誤歡迎提交 [Pull Request](https://github.com/CuteLeaf/Firefly/pulls) 修正。

## ✨ 功能特色

### 核心功能

- [x] **Astro + Tailwind CSS** - 基於現代技術棧的超快靜態網站產生
- [x] **流暢動畫** - Swup 頁面過渡動畫，提供絲滑的瀏覽體驗
- [x] **響應式設計** - 完美適配桌面、平板與行動裝置
- [x] **多語言支援** - i18n 國際化，UI 支援簡體中文、繁體中文、英文、日文、俄文
- [x] **全文搜尋** - 基於 Pagefind 的用戶端搜尋，支援文章內容索引

### 個人化
- [x] **動態側邊欄** - 支援設定單側邊欄、雙側邊欄
- [x] **文章版面配置** - 支援（單欄）列表、網格（多欄／瀑布流）版面配置
- [x] **字型管理** - 支援自訂字型，豐富的字型選擇器
- [x] **頁尾設定** - HTML 內容注入，完全自訂
- [x] **亮暗色模式** - 支援亮色／暗色／跟隨系統三種模式
- [x] **導覽列自訂** - Logo、標題、連結全面自訂
- [x] **桌布模式切換** - 橫幅桌布、全螢幕透明桌布、純色背景
- [x] **主題色自訂** - 360° 色相調整

若您有好用的功能或最佳化建議，請提交 [Pull Request](https://github.com/CuteLeaf/Firefly/pulls)

## 🚀 快速開始

### 環境需求

- Node.js ≥ 22
- pnpm ≥ 9

1. **設定部落格：**
   - 編輯 `src/config/` 目錄下的設定檔以自訂部落格設定

2. **啟動開發伺服器：**
   ```bash
   pnpm dev
   ```
   部落格將於 `http://localhost:4321` 可用

### 平台託管部署
- **參考[官方指南](https://docs.astro.build/zh-tw/guides/deploy/)將部落格部署至 Vercel、Netlify、Cloudflare Pages、EdgeOne Pages 等。**
- **Vercel**、**Netlify** 等主流平台自動部署，會依環境自動選擇適配器。

   框架預設： `Astro`

   根目錄： `./`

   輸出目錄： `dist`

   建置指令： `pnpm run build`

   安裝指令： `pnpm install`

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CuteLeaf/Firefly&project-name=Firefly&repository-name=Firefly)
   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/CuteLeaf/Firefly)

## 📖 設定說明

> 📚 **詳細設定文件**：請見 [Firefly 使用文件](https://docs-firefly.cuteleaf.cn/) 取得完整設定指南

### 設定網站語言

若要設定部落格的預設語言，請編輯 `src/config/siteConfig.ts` 檔案：

```typescript
// 定義網站語言
const SITE_LANG = "zh_CN";
```

**支援的語言代碼：**
- `zh_CN` - 簡體中文
- `zh_TW` - 繁體中文
- `en` - 英文
- `ja` - 日文
- `ru` - 俄文

### 設定檔結構

```
src/
├── config/
│   ├── index.ts              # 設定索引檔
│   ├── siteConfig.ts         # 網站基礎設定
│   ├── backgroundWallpaper.ts # 背景桌布設定
│   ├── profileConfig.ts      # 使用者資料設定
│   ├── commentConfig.ts      # 留言系統設定
│   ├── announcementConfig.ts # 公告設定
│   ├── licenseConfig.ts      # 授權設定
│   ├── footerConfig.ts       # 頁尾設定
│   ├── FooterConfig.html     # 頁尾 HTML 內容
│   ├── expressiveCodeConfig.ts # 程式碼 Highlight 設定
│   ├── sakuraConfig.ts       # 櫻花特效設定
│   ├── fontConfig.ts         # 字型設定
│   ├── sidebarConfig.ts      # 側邊欄版面配置
│   ├── navBarConfig.ts       # 導覽列設定
│   ├── musicConfig.ts        # 音樂播放器設定
│   ├── pioConfig.ts          # 看板娘設定
│   ├── adConfig.ts           # 廣告設定
│   ├── friendsConfig.ts      # 友鏈設定
│   ├── galleryConfig.ts      # 相簿設定
│   ├── sponsorConfig.ts      # 贊助設定
│   └── coverImageConfig.ts  # 文章封面圖設定
```

## ⚙️ 文章 Frontmatter

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg  # 或使用 "api" 啟用隨機封面圖
tags: [Foo, Bar]
category: Front-end
draft: false
lang: zh-CN      # 僅當文章語言與 `siteConfig.ts` 中的網站語言不同時需要設定
pinned: false    # 置頂
comment: true    # 是否允許留言
---
```

## 🧩 Markdown 擴充語法

除了 Astro 預設支援的 [GitHub Flavored Markdown](https://github.github.com/gfm/) 之外，還包含以下額外的 Markdown 功能：

- 提醒區塊（Admonitions） - 支援 GitHub、Obsidian、VitePress 三種風格主題設定 ([預覽與用法](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- GitHub 儲存庫卡片 ([預覽與用法](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- 基於 Expressive Code 的增強程式碼區塊 ([預覽](http://firefly.cuteleaf.cn/posts/code-examples/) / [文件](https://expressive-code.com/))

## 🧞 指令

下列指令皆需於專案根目錄執行：

| Command                    | Action                                 |
| :------------------------- | :------------------------------------- |
| `pnpm install`             | 安裝相依套件                           |
| `pnpm dev`                 | 於 `localhost:4321` 啟動本機開發伺服器 |
| `pnpm build`               | 建置網站至 `./dist/`                   |
| `pnpm preview`             | 本機預覽已建置的網站                   |
| `pnpm check`               | 檢查程式碼中的錯誤                     |
| `pnpm format`              | 使用 Biome 格式化程式碼                |
| `pnpm new-post <filename>` | 建立新文章                             |
| `pnpm astro ...`           | 執行 `astro add`、`astro check` 等指令 |
| `pnpm astro --help`        | 顯示 Astro CLI 說明                    |
| `pnpm note "text"`         | 隨心記                                 |

## 🙏 致謝

非常感謝 Firefly 讓我可以擁有自己的部落格

非常感謝 [saicaca](https://github.com/saicaca) 開發的 [fuwari](https://github.com/saicaca/fuwari) 範本，Firefly 即基於此範本二次開發

流螢部分相關圖片素材版權歸遊戲 [《崩壞：星穹鐵道》](https://sr.mihoyo.com/) 開發商 [米哈遊](https://www.mihoyo.com/) 所有

原神部分相關圖片素材版權歸遊戲 [《原神》](https://www.yuanshen.com) 開發商 [米哈遊](https://www.mihoyo.com/) 所有

### 技術棧

- [Astro](https://astro.build) 
- [Tailwind CSS](https://tailwindcss.com) 
- [Iconify](https://iconify.design)

### 靈感專案

- [fuwari](https://github.com/saicaca/fuwari)
- [hexo-theme-shoka](https://github.com/amehime/hexo-theme-shoka)
- [astro-koharu](https://github.com/cosZone/astro-koharu)
- [Mizuki](https://github.com/matsuzaka-yuki/Mizuki)

### 其他參考
- 博主 `霞葉` 的 [Bangumi 收藏](https://kasuha.com/posts/fuwari-enhance-ep2/) 頁面元件
- 嗶哩嗶哩 UP 主 `公公的日常` 的 Q 版 [流螢看板娘 Spine 切片資料](https://www.bilibili.com/video/BV1fuVzzdE5y) 

## 📝 授權條款

本專案遵循 [MIT license](https://mit-license.org/) 開源授權，詳細內容請見 [LICENSE](../LICENSE) 檔案

最初 Fork 自 [saicaca/fuwari](https://github.com/saicaca/fuwari)，感謝原作者的貢獻

**版權聲明：**
- Copyright (c) 2024 [saicaca](https://github.com/saicaca) - [fuwari](https://github.com/saicaca/fuwari)
- Copyright (c) 2025 [CuteLeaf](https://github.com/CuteLeaf) - [Firefly](https://github.com/CuteLeaf/Firefly) 

依據 MIT 開源授權，您可以自由使用、修改、散發程式碼，但需保留上述版權聲明。

## 🍀 貢獻者

感謝以下貢獻者對本專案做出的貢獻，若有問題或建議，請提交 [Issue](https://github.com/CuteLeaf/Firefly/issues) 或 [Pull Request](https://github.com/CuteLeaf/Firefly/pulls)。

><a href="https://github.com/CuteLeaf/Firefly/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=CuteLeaf/Firefly" />
></a>

感謝以下貢獻者對原專案 [fuwari](https://github.com/saicaca/fuwari) 做出的貢獻，為本專案奠定了基礎。

><a href="https://github.com/saicaca/fuwari/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=saicaca/fuwari" />
></a>


<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->
