
<img src="./images/1131.png" width = "350" height = "500" alt="Firefly" align=right />

<div align="center">

# Robina
> Firefly テンプレートをベースにカスタマイズした、爽やかで美しい Astro 静的ブログテーマテンプレート
> 

</div>


---
📖 README：
**[简体中文](../README.md)** | **[繁體中文](README.zh-TW.md)** | **[English](../README.en.md)** | **[日本語](README.ja.md)** | **[Русский](README.ru.md)**

🚀 クイックガイド：

[**🍀私のブログ**](https://robina.ccwu.cc) 

[**📝ドキュメント**](https://docs-firefly.cuteleaf.cn/) /

# はじめに

😁このブログは Firefly テンプレートを使用しており、カスタマイズを続けています



⚡ 静的サイト生成：Astro による超高速な読み込みと SEO 最適化

🎨 モダンなデザイン：すっきり美しいインターフェース、テーマカラーをカスタマイズ可能

📱 モバイル対応：完全なレスポンシブ体験、モバイル向けに特別最適化

🔧 高い設定性：ほとんどの機能モジュールを設定ファイルからカスタマイズ可能

<img alt="firefly" src="./images/1.webp" />
<img alt="Lighthouse" src="./images/Lighthouse.png" />

>[!TIP]
>
>Firefly は Astro フレームワークと Fuwari テンプレートをベースに開発された、技術愛好家やコンテンツ制作者向けの爽やかで美しいモダンな個人ブログテーマテンプレートです。最新の Web 技術スタックを組み合わせ、豊富な機能モジュールと高いカスタマイズ性を備えたインターフェースにより、プロフェッショナルで美しい個人ブログを簡単に構築できます。
>
>主要なレイアウトでは、左右のデュアルサイドバー、記事グリッド（多列）レイアウト、メイソンリー（段違いグリッド）レイアウトを革新的に追加しました。
>
>サイト統計、カレンダー、目次、音楽プレイヤー、クイックカテゴリナビゲーションなどのウィジェットを追加し、サイドバーとページ全体のレイアウトをより豊かにしています。
>
>シェアポスター、関連記事おすすめ、ランダム記事などのコンポーネントも追加し、記事ページの内容を充実させています。
>
>**Firefly の上記コンポーネント設計および関連コードを参考にしたり使用したりする場合は、出典が Firefly であることを明記してください。**
>
>Firefly はオリジナル Fuwari のレイアウトも保持しており、設定ファイルでお好みに応じて自由に切り替えられます。
>
>**レイアウト設定とデモの詳細はこちら：[Firefly レイアウトシステム詳解](https://firefly.cuteleaf.cn/posts/firefly-layout-system/)**
>
>Firefly は i18n 多言語 UI に対応していますが、簡体字中国語以外は AI 翻訳による変換です。誤りを見つけた場合は [Pull Request](https://github.com/CuteLeaf/Firefly/pulls) からの修正をお歓迎します。

## ✨ 機能

### コア機能

- [x] **Astro + Tailwind CSS** - モダンな技術スタックによる超高速静的サイト生成
- [x] **スムーズなアニメーション** - Swup ページ遷移アニメーションによる滑らかな閲覧体験
- [x] **レスポンシブデザイン** - デスクトップ、タブレット、モバイルに完全対応
- [x] **多言語対応** - i18n 国際化、UI は簡体字中国語・繁体字中国語・英語・日本語・ロシア語に対応
- [x] **全文検索** - Pagefind によるクライアントサイド検索、記事本文のインデックス対応

### カスタマイズ
- [x] **動的サイドバー** - 片側サイドバー／両側サイドバーを設定可能
- [x] **記事レイアウト** - リスト（1 列）、グリッド（多列／メイソンリー）レイアウトを設定可能
- [x] **フォント管理** - カスタムフォント対応、豊富なフォントセレクター
- [x] **フッター設定** - HTML コンテンツの注入による完全カスタマイズ
- [x] **ライト／ダークモード** - ライト・ダーク・システム連動の 3 モード
- [x] **ナビゲーションバーカスタマイズ** - ロゴ、タイトル、リンクを自由に設定
- [x] **壁紙モード切り替え** - バナー壁紙、全画面透過壁紙、単色背景
- [x] **テーマカラーカスタマイズ** - 360° 色相調整

便利な機能や改善案があれば、[Pull Request](https://github.com/CuteLeaf/Firefly/pulls) をお送りください

## 🚀 クイックスタート

### 動作環境

- Node.js ≥ 22
- pnpm ≥ 9

1. **ブログを設定する：**
   - `src/config/` ディレクトリ内の設定ファイルを編集してブログをカスタマイズします

2. **開発サーバーを起動する：**
   ```bash
   pnpm dev
   ```
   ブログは `http://localhost:4321` で利用できます

### ホスティング・デプロイ
- **([公式ガイド](https://docs.astro.build/ja/guides/deploy/)) を参考に、Vercel、Netlify、Cloudflare Pages、EdgeOne Pages などへデプロイしてください。**
- **Vercel**、**Netlify** などの主要プラットフォームでは自動デプロイに対応し、環境に応じて適切なアダプターが選択されます。

   フレームワークプリセット： `Astro`

   ルートディレクトリ： `./`

   出力ディレクトリ： `dist`

   ビルドコマンド： `pnpm run build`

   インストールコマンド： `pnpm install`

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CuteLeaf/Firefly&project-name=Firefly&repository-name=Firefly)
   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/CuteLeaf/Firefly)

## 📖 設定ガイド

> 📚 **詳細な設定ドキュメント**：完全な設定ガイドは [Firefly 使用文档](https://docs-firefly.cuteleaf.cn/) をご覧ください

### サイト言語の設定

ブログのデフォルト言語を設定するには、`src/config/siteConfig.ts` を編集します：

```typescript
// 定義サイト語言
const SITE_LANG = "zh_CN";
```

**対応言語コード：**
- `zh_CN` - 簡体字中国語
- `zh_TW` - 繁体字中国語
- `en` - 英語
- `ja` - 日本語
- `ru` - ロシア語

### 設定ファイル構成

```
src/
├── config/
│   ├── index.ts              # 設定インデックス
│   ├── siteConfig.ts         # サイト基本設定
│   ├── backgroundWallpaper.ts # 背景壁紙設定
│   ├── profileConfig.ts      # プロフィール設定
│   ├── commentConfig.ts      # コメントシステム設定
│   ├── announcementConfig.ts # お知らせ設定
│   ├── licenseConfig.ts      # ライセンス設定
│   ├── footerConfig.ts       # フッター設定
│   ├── FooterConfig.html     # フッター HTML 内容
│   ├── expressiveCodeConfig.ts # コードハイライト設定
│   ├── sakuraConfig.ts       # 桜エフェクト設定
│   ├── fontConfig.ts         # フォント設定
│   ├── sidebarConfig.ts      # サイドバーレイアウト設定
│   ├── navBarConfig.ts       # ナビゲーションバー設定
│   ├── musicConfig.ts        # 音楽プレイヤー設定
│   ├── pioConfig.ts          # 看板娘設定
│   ├── adConfig.ts           # 広告設定
│   ├── friendsConfig.ts      # 友鏈設定
│   ├── galleryConfig.ts      # ギャラリー設定
│   ├── sponsorConfig.ts      # スポンサー設定
│   └── coverImageConfig.ts  # 記事カバー画像設定
```

## ⚙️ 記事 Frontmatter

```yaml
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new Astro blog.
image: ./cover.jpg  # または "api" でランダムカバー画像を有効化
tags: [Foo, Bar]
category: Front-end
draft: false
lang: zh-CN      # 記事の言語が `siteConfig.ts` のサイト言語と異なる場合のみ設定
pinned: false    # ピン留め
comment: true    # コメントを許可するか
---
```

## 🧩 Markdown 拡張構文

Astro 標準対応の [GitHub Flavored Markdown](https://github.github.com/gfm/) に加え、以下の拡張機能を利用できます：

- アドモニション（Admonitions） - GitHub、Obsidian、VitePress の 3 スタイルに対応 ([プレビューと使い方](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- GitHub リポジトリカード ([プレビューと使い方](https://firefly.cuteleaf.cn/posts/markdown-extended/))
- Expressive Code による拡張コードブロック ([プレビュー](http://firefly.cuteleaf.cn/posts/code-examples/) / [ドキュメント](https://expressive-code.com/))

## 🧞 コマンド

以下のコマンドはすべてプロジェクトルートで実行してください：

| Command                    | Action                                     |
| :------------------------- | :----------------------------------------- |
| `pnpm install`             | 依存パッケージをインストール               |
| `pnpm dev`                 | `localhost:4321` で開発サーバーを起動      |
| `pnpm build`               | サイトを `./dist/` にビルド                |
| `pnpm preview`             | ビルド済みサイトをローカルでプレビュー     |
| `pnpm check`               | コードのエラーをチェック                   |
| `pnpm format`              | Biome でコードをフォーマット               |
| `pnpm new-post <filename>` | 新しい記事を作成                           |
| `pnpm astro ...`           | `astro add`、`astro check` などを実行      |
| `pnpm astro --help`        | Astro CLI のヘルプを表示                   |
| `pnpm note "text"`         | 随心記（一言メモ）                         |

## 🙏 謝辞

Firefly のおかげで自分のブログを持つことができました。心から感謝します。

[saicaca](https://github.com/saicaca) 氏が開発した [fuwari](https://github.com/saicaca/fuwari) テンプレートにも深く感謝します。Firefly はこのテンプレートをベースに開発されています。

流螢（Firefly）に関する一部の画像素材の著作権は、ゲーム [《崩壊：スターレイル》](https://sr.mihoyo.com/) の開発元 [ミホヨ](https://www.mihoyo.com/) に帰属します。

原神に関する一部の画像素材の著作権は、ゲーム [《原神》](https://www.yuanshen.com) の開発元 [ミホヨ](https://www.mihoyo.com/) に帰属します。

### 技術スタック

- [Astro](https://astro.build) 
- [Tailwind CSS](https://tailwindcss.com) 
- [Iconify](https://iconify.design)

### インスピレーションを受けたプロジェクト

- [fuwari](https://github.com/saicaca/fuwari)
- [hexo-theme-shoka](https://github.com/amehime/hexo-theme-shoka)
- [astro-koharu](https://github.com/cosZone/astro-koharu)
- [Mizuki](https://github.com/matsuzaka-yuki/Mizuki)

### その他の参考
- ブロガー `霞葉` 氏の [Bangumi 收藏](https://kasuha.com/posts/fuwari-enhance-ep2/) ページコンポーネント
- Bilibili クリエイター `公公的日常` 氏のデフォルメ [流螢看板娘 Spine データ](https://www.bilibili.com/video/BV1fuVzzdE5y) 

## 📝 ライセンス

本プロジェクトは [MIT license](https://mit-license.org/) の下でオープンソースとして公開されています。詳細は [LICENSE](../LICENSE) ファイルをご覧ください。

元々 [saicaca/fuwari](https://github.com/saicaca/fuwari) から Fork しており、原作者の貢献に感謝いたします。

**著作権表示：**
- Copyright (c) 2024 [saicaca](https://github.com/saicaca) - [fuwari](https://github.com/saicaca/fuwari)
- Copyright (c) 2025 [CuteLeaf](https://github.com/CuteLeaf) - [Firefly](https://github.com/CuteLeaf/Firefly) 

MIT ライセンスに基づき、上記の著作権表示を保持する限り、コードを自由に使用・改変・配布できます。

## 🍀 コントリビューター

本プロジェクトに貢献してくださった皆様に感謝します。ご質問やご提案があれば、[Issue](https://github.com/CuteLeaf/Firefly/issues) または [Pull Request](https://github.com/CuteLeaf/Firefly/pulls) をお送りください。

><a href="https://github.com/CuteLeaf/Firefly/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=CuteLeaf/Firefly" />
></a>

元プロジェクト [fuwari](https://github.com/saicaca/fuwari) に貢献してくださった皆様にも感謝します。本プロジェクトの基盤となりました。

><a href="https://github.com/saicaca/fuwari/graphs/contributors">
>  <img src="https://contrib.rocks/image?repo=saicaca/fuwari" />
></a>


<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->
