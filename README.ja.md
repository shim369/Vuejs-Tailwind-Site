# Oki Meshi

[English](README.md) | **日本語**

**▶ デモ: https://vuejs-tailwind-site.vercel.app**

那覇でがんばる4軒の飲食店を応援する、1ページのサイトです。Vue 3・Vite・Tailwind CSS・three.js で作りました。
スクロールすると暖簾が上がって店内に入り、その先に各店の料理・地図・営業時間が続きます。

![トップページ: 夜のお店の写真をあしらった暖簾と、両脇のシーサー、竿に吊るした赤提灯](docs/screenshots/top.jpg)

| 暖簾が上がる | 店内 |
| --- | --- |
| ![3枚の暖簾がめくれ上がり、奥にカウンターが見える](docs/screenshots/open.jpg) | ![店内: 泡盛の棚の前に、料理のイラストが3つ浮かぶ](docs/screenshots/inside.jpg) |

![お店のページ: 料理、外観の写真、地図、店舗情報](docs/screenshots/shop.jpg)

## 特徴

- **暖簾をくぐる演出**: 暖簾・提灯・店内は three.js の3Dシーンで、スクロール量に合わせてカメラが進みます。
- **4店を1ページに**: 料理、Google マップ、住所、営業時間、定休日を載せています。
- **画面に合わせた大きさ**: 縦書きの見出しと3Dシーンは、PCでもスマホでも画面に収まる大きさになります。
- **表示できないときの代わり**: WebGL が使えない環境では暖簾を静止画で、料理写真が読み込めないときはイラストで表示します。

## 技術スタック

| | |
| --- | --- |
| フレームワーク | Vue 3 |
| ビルドツール | Vite 8 |
| スタイル | Tailwind CSS 4 / scoped CSS |
| 3D | three.js |

## 動かし方

Node.js 20.19 以上、または 22.12 以上が必要です。

```bash
npm install
cp .env.example .env
npm run dev            # http://localhost:5173
```

| 変数 | 意味 |
| --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps Embed API のキー（任意）。空なら、キー不要の埋め込み地図を使います |

`.env` は Git に含めません。`VITE_` で始まる値はブラウザに公開されるので、キーは自分のサイトのURLと Maps Embed API だけに制限してください。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用に `dist/` へ書き出し |
| `npm run preview` | 書き出したものを確認 |

開発中は URL に `?p=0.5`（0〜1）を付けると、暖簾の演出をその位置で止めて確認できます。

## お店の情報を差し替える

お店の情報はすべて `src/data/shops.js` にあります。

- `address` / `hours` / `holiday`: `null` のあいだは「準備中」と表示
- `dishes[].photo`: 写真がないあいだは `art` のイラストを表示
- `mapQuery`: `address` がないときに地図で検索する言葉

## 構成

```
src/components/NorenIntro.vue   最初の画面（見出しとスクロール区間）
src/three/norenScene.js         3Dシーン（暖簾・提灯・シーサー・店内）
src/three/dishArt.js            料理のイラスト
src/components/ShopIndex.vue    4店の一覧
src/components/ShopDetail.vue   各店の料理・地図・店舗情報
src/data/shops.js               お店のデータと写真クレジット
```

## データと写真

店舗情報は2026年12月にネット上で確認した内容です。変わることがあるので、お出かけ前にお店へご確認ください。

料理の写真は Wikimedia Commons の自由ライセンスの写真で、各店の実際の料理ではなくイメージです。作者とライセンスは、ページ下部の「写真クレジット」と `src/data/shops.js` に載せています。
上のスクリーンショットに写っている料理写真（トリミングあり）: ゴーヤーチャンプルー pelican、ラフテー ayustety（[CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/deed.ja)）、沖縄そば Syced（CC0）
