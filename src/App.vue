<template>
  <SiteNav :shops="shops" />
  <NorenIntro :photo="norenPhoto" />
  <main class="site-main">
    <div class="wrap">
      <ShopIndex :shops="shops" />
      <div class="flex flex-col gap-12 md:gap-16">
        <ShopDetail
          v-for="(shop, i) in shops"
          :key="shop.id"
          :shop="shop"
          :index="i"
          :total="shops.length"
          :next="shops[i + 1] || null"
        />
      </div>
    </div>
    <SiteFooter />
  </main>
</template>

<script setup>
import SiteNav from './components/SiteNav.vue'
import NorenIntro from './components/NorenIntro.vue'
import ShopIndex from './components/ShopIndex.vue'
import ShopDetail from './components/ShopDetail.vue'
import SiteFooter from './components/SiteFooter.vue'
import { shops, norenPhoto } from './data/shops'
</script>

<style>
.site-main {
  position: relative;
  background: #22150e;
  color: #f3e7d2;
  padding: 48px 0 0;
}
.site-main::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -120px;
  height: 120px;
  background: linear-gradient(transparent, #22150e);
  pointer-events: none;
}
.wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 clamp(12px, 4vw, 40px);
}
</style>
