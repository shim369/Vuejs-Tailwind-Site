# Oki Meshi

那覇でがんばる4軒の飲食店を応援する1ページのサイトです。
最初の画面で写真の暖簾がスクロールに合わせてめくれ（Three.js）、店内に入ったあとは4店の料理・地図・店舗情報が続きます。

## 動かし方

```bash
npm install
cp .env.example .env  # 初回だけ
npm run dev      # 開発サーバー
npm run build    # dist/ に書き出し
npm run preview  # 書き出したものを確認
```

Vue 3 + Vite + Tailwind CSS 4 + three.js

## お店の情報を差し替える

`src/data/shops.js` を書き換えます。

- `address` / `hours` / `holiday`: `null` のあいだは「準備中」と表示
- `dishes[].photo`: `null` のあいだは手描き風の仮イラスト（`art`）を表示。料理写真を `src/assets/images/dishes/` に置いて import し、`photo` に入れる
- 地図は Google マップの埋め込み（APIキー不要。`.env` の `VITE_GOOGLE_MAPS_API_KEY` を入れると公式の Maps Embed API に切り替わる）。`address` を入れると住所で、空のあいだは `mapQuery` で検索した地図を出します

## 構成

- `src/components/NorenIntro.vue` 暖簾の演出（見出し・OKI MESHI・スクロール区間）
- `src/three/norenScene.js` Three.js のシーン（暖簾・提灯・シーサー・店内）
- `src/components/ShopIndex.vue` 4店の一覧
- `src/components/ShopDetail.vue` 各店の料理・地図・店舗情報
- `src/three/dishArt.js` 料理の仮イラスト

開発中は `http://localhost:5173/?p=0.5` のように `p`（0〜1）を付けると、暖簾の演出をその位置で止めて確認できます。
