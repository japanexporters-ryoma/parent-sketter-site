# ペアレントスケッター 公式サイト(フェーズ1)

「ペアレントスケッター_要件定義書_v2.md」(v2.1)に基づくAstro製の静的サイト(SSG)です。

## 起動・ビルド

```bash
npm install        # 初回のみ
npm run dev        # 開発サーバー(http://localhost:4321)
npm run build      # 本番ビルド(dist/ に静的ファイル出力)
```

## スタッフ(スケッター)の追加方法 ★かんたん

`src/content/staff/` に `.md` ファイルを1枚置くだけで、一覧ページと個別ページが自動生成されます。

```markdown
---
name: 田中 太郎
services: [ベビーシッター]          # ベビーシッター / 家事代行 (両方なら [ベビーシッター, 家事代行])
areas: 東京都23区
hours: 平日 9:00〜18:00
qualifications: [保育士]
intro: 一覧カードに表示される短い紹介文。
color: '#29ABE2'                   # アバターの色
order: 4                           # 表示順(小さいほど先頭)
active: true                       # false にすると非表示(退職時など)
---

## 自己紹介
個別ページに表示される本文(自由記述)。
```

削除せず非表示にしたいときは `active: false` にするだけです。

## ブログ記事の追加方法

`src/content/blog/` に `.md` を置きます。**`draft: true` の間は公開されません**。
住永さんの最終確認が済んだら `draft: false` にして公開してください(要件定義書 7.6 の承認フロー)。

```markdown
---
title: 記事タイトル(質問形を推奨)
description: 120字程度の要約(検索結果・AI引用に使われます)
pubDate: 2026-08-01
draft: true        # 住永さん確認後に false へ
---
本文(冒頭2〜3文で結論を書く)
```

## 公開前に必ずやること(TODOリスト)

- [ ] `astro.config.mjs` と `public/robots.txt` の `parentsketter.example.com` を本番ドメインに差し替え
- [ ] フォーム送信のバックエンド接続(現在はデモ:alert表示のみ)。担当者(岸本さん)への通知+自動返信メール
- [ ] ダミースタッフ3名(`src/content/staff/sample-*.md`)を実データに差し替え
- [ ] 代表プロフィール(`src/pages/author.astro`)の写真・経歴・メッセージ差し替え
- [ ] 規約4ページ+特商法表記の正式文面への差し替え(現在は構成のみのダミー)
- [ ] 「準備中」箇所の確定:対応エリア/カメラ保存期間・閲覧権限/キャンセル規定/支払い方法/割引率/税込表記
- [ ] サンプル記事(`src/content/blog/camera-babysitter-toha.md`)の本文執筆+住永さん確認
- [ ] GA4等のアクセス解析タグ追加
- [ ] Google Search Console / Bing Webmaster Tools 登録(要件定義書 7.2 A7)

## フェーズ2(未実装・要件定義書参照)

- 予約カレンダー(スケッター個別の空き状況・予約申込)
- AIチャットボット
- 管理画面つきCMS(現在はファイルベース。Decap CMS / microCMS 等の導入候補)

## AI検索対応(実装済み)

- 全ページSSG(コンテンツはHTML直書き) / JSON-LD(Organization・Service+Offer・FAQPage・Article・Person・BreadcrumbList)
- `public/robots.txt`(AIクローラー許可) / `public/llms.txt` / サイトマップ自動生成 / canonical / OGP
