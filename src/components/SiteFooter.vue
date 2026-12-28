<template>
  <footer class="mt-20 border-t border-cream/10 py-10 text-[#b8a78f]">
    <div class="wrap">
      <details class="credits" open>
        <summary>写真クレジット</summary>
        <p class="lead">
          料理の写真は Wikimedia Commons の自由ライセンスの写真で、各店の実際の料理ではなくイメージです。
          写真はトリミングして表示しています。
        </p>
        <ul>
          <li v-for="item in credits" :key="item.shop + item.dish">
            <span class="dish">{{ item.shop }}「{{ item.dish }}」</span>
            <a :href="item.credit.source" target="_blank" rel="noopener">写真: {{ item.credit.author }}</a>
            /
            <a :href="item.credit.license.url" target="_blank" rel="noopener license">{{ item.credit.license.name }}</a>
          </li>
        </ul>
      </details>
      <p class="mt-8 text-center text-xs tracking-[.2em]">© 2021 Oki Meshi</p>
    </div>
  </footer>
</template>

<script setup>
import { shops } from '../data/shops'

const credits = shops.flatMap((shop) =>
  shop.dishes.filter((d) => d.photo && d.credit).map((d) => ({ shop: shop.name, dish: d.name, credit: d.credit })),
)
</script>

<style scoped>
.credits {
  font-size: 12px;
  line-height: 1.8;
}
.credits summary {
  cursor: pointer;
  font-weight: 700;
  letter-spacing: 0.15em;
}
.credits .lead {
  margin: 8px 0;
}
.credits ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2px 24px;
}
.credits a {
  color: #e2c58f;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.dish {
  color: #f3e7d2;
  margin-right: 6px;
}
</style>
