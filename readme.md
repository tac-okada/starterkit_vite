# Vite Static Site Starter Kit 仕様書



# 1. 基本方針

## Vite管理対象

Viteは以下を担当する。

* JavaScript
* SCSS
* CSS生成
* 開発サーバー
* 本番ビルド


## 画像管理方針

画像はViteのアセット管理を使用しない。

画像は以下の流れで管理する。

```
src/**/images
      ↓
画像最適化処理
      ↓
public/images
      ↓
vite build
      ↓
dist/images
```

画像はsrcに配置されたものを最適化し、publicへパブリッシュする方式。

※そのまま使用する画像を直接publicに配置することも可能。

理由：

* HTMLからのパス管理を単純化
* 制作時の画像管理を分かりやすくする
* Sharpによる画像最適化を行うため



# 2. ディレクトリ構成

```
project

├ src
│  ├ Vite管理される（javascript、scss）
│  └ 画像最適化前の素材
│
├ public
│  ├ Vite管理しない固定ファイル
│  └ 最適化後の画像、直接使用する画像、動画ファイルなど
│
├ scripts
│  └ optimize-images.js（画像最適化用JS）
│
├ dist
│  └ 成果物
│
├ vite.config.js
└ package.json
```



# 3. 各ディレクトリの役割

## src

開発用ファイル。

編集対象。


## public

公開用静的ファイル置き場。

最適化画像の配置先。


## dist

本番成果物。

`npm run build` により生成される。

サーバーへアップロードするファイル。



# 4. JavaScript管理

JavaScriptはVite管理。

配置：

```
src/**/scripts
```

例：

```
src/sample/modal/scripts/appModal.js
```

HTMLでの読み込み：

```html
<script type="module" src="/src/sample/modal/scripts/appModal.js"></script>
```

Viteが以下を処理する。

* import解決
* バンドル
* minify



# 5. SCSS管理

SCSSはHTMLの`<link>`から読み込む。JSからのimportは行わない。

配置：

```
src/**/styles
```

HTMLでの読み込み（`<head>`内）：

```html
<link rel="stylesheet" href="/src/styles/base.scss">
<link rel="stylesheet" href="/src/sample/clippath/styles/clippath.scss">
```

Tailwindを使うページは、SCSSとは別ファイルのまま追加する。

```html
<link rel="stylesheet" href="/src/styles/tailwind/_base.css">
```

ViteがSCSSを処理しCSSを生成する。JSを使わないページは、JSファイルが不要。

※出力されるCSSの`<link>`の順序は、ソースの記述順と一致しない場合がある（Tailwindは`@layer`を使うため、通常のCSSが優先される）。



# 6. 画像管理

## 基本ルール

画像は各ページ・機能単位で管理する。

配置：

```
src/**/images
```

例：

```
src/sample/sample.jpg
```



## 画像公開パス

HTMLでは：

```html
<img src="/images/modal.webp" alt="">
```

の形式で使用する。

Viteで管理しないので、`/src/` は使用しない。



# 7. 画像最適化仕様

画像追加・変更時のみ実行する。

```
npm run img
```

処理内容：

| 元画像        | 処理          |
| ---------- | ----------- |
| jpg / jpeg | webp・avif生成 |
| png        | webp・avif生成 |
| gif        | コピー         |
| svg        | コピー         |

最適化後、publicへパブリッシュされる。

# 8. npm scripts

```json
{
  "scripts": {
    "dev": "vite",
    "img": "node scripts/optimize-images.js",
    "build": "npm run img && vite build",
    "preview": "vite preview"
  }
}
```



# 9. 開発フロー

## 通常開発

```
npm run dev
```

のみでOK。

画像処理は実行しない。


## 画像追加・変更時

```
npm run img
```

を手動で実行。

`src/**/images` の画像を `public/images` へ反映する。


## 本番ビルド

```
npm run build
```

処理：

1. 画像最適化
2. Vite build

成果物：

```
dist/
```

サーバーへアップロードする。



# 10. 設計思想

Web制作現場で扱いやすいことを優先する。

役割分担：

| 項目         | 管理             |
| ---------- | -------------- |
| HTML       | Vite           |
| JavaScript | Vite           |
| SCSS       | Vite           |
| 画像         | Sharp + public |
| 成果物        | dist           |

Viteの標準機能を活用しながら、静的サイト制作に適したシンプルな管理構成とする。
