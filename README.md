# Oki Meshi

**English** | [日本語](README.ja.md)

**▶ Demo: https://vuejs-tailwind-site.vercel.app**

A one-page site that supports four restaurants working hard in Naha, Okinawa, built with Vue 3, Vite, Tailwind CSS and three.js.
Scroll to lift the noren (the curtain at a restaurant's door) and step inside, where each shop's food, map and opening hours are waiting. The page itself is in Japanese.

![Top page: a noren printed with a photo of a restaurant at night, between two shisa, with a red lantern hanging from the rod](docs/screenshots/top.jpg)

| Lifting the noren | Inside |
| --- | --- |
| ![The three panels of the noren curl up and show the bar behind them](docs/screenshots/open.jpg) | ![Inside: shelves of awamori bottles, with three illustrated dishes floating in front](docs/screenshots/inside.jpg) |

![A shop's section: dishes, a photo of the shop, a map and shop information](docs/screenshots/shop.jpg)

## Features

- **A noren you walk through.** The curtain, lantern and room are a three.js scene, and the scroll position drives the camera.
- **Four shops on one page.** Each has its dishes, a Google map, address, opening hours and closing days.
- **Fits the screen.** The vertical headline and the 3D scene are sized to the window, on desktop and mobile.
- **Fallbacks.** Without WebGL the noren is shown as a still image, and a dish photo that fails to load is replaced by an illustration.

## Tech stack

| | |
| --- | --- |
| Framework | Vue 3 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 / scoped CSS |
| 3D | three.js |

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
npm install
cp .env.example .env
npm run dev            # http://localhost:5173
```

| Variable | Meaning |
| --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps Embed API key. Optional: without it, the page uses the map embed that needs no key |

`.env` is not committed. `VITE_` variables are public in the browser, so restrict the key to your site's address and to the Maps Embed API.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build |

During development, add `?p=0.5` (0 to 1) to the URL to freeze the noren scene at that point.

## Editing the shops

Everything about the shops is in `src/data/shops.js`.

- `address`, `hours`, `holiday`: shown as 「準備中」 (coming soon) while `null`
- `dishes[].photo`: the illustration named in `art` is shown while there is no photo
- `mapQuery`: what the map searches for when there is no `address`

## Project structure

```
src/components/NorenIntro.vue   opening section: headline and scroll area
src/three/norenScene.js         3D scene: noren, lantern, shisa, room
src/three/dishArt.js            illustrated dishes
src/components/ShopIndex.vue    list of the four shops
src/components/ShopDetail.vue   dishes, map and information for a shop
src/data/shops.js               shop data and photo credits
```

## Data and photos

Shop information was checked on the web in December 2026 and may have changed. Please check with the shop before you visit.

The dish photos come from Wikimedia Commons under free licenses. They show the kind of dish, not the food served at these shops. Authors and licenses are listed under 「写真クレジット」 at the bottom of the page and in `src/data/shops.js`.
Dish photos in the screenshot above, cropped: goya champuru by pelican and rafute by ayustety ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)), Okinawa soba by Syced (CC0).
