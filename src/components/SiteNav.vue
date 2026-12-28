<template>
  <div class="shade" :class="{ on: navState.shade }" aria-hidden="true"></div>
  <nav class="nav" :class="{ inside: navState.inside || menuOpen }" aria-label="メインメニュー">
    <a href="#top" class="logo" @click="menuOpen = false">Oki Meshi</a>
    <span class="vol">VOL.01 — NAHA, OKINAWA</span>
    <ul class="links">
      <li v-for="shop in shops" :key="shop.id">
        <a :href="`#shop-${shop.id}`">{{ shop.name }}</a>
      </li>
    </ul>
    <button
      type="button"
      class="menu"
      :aria-expanded="menuOpen"
      aria-controls="site-menu"
      @click="menuOpen = !menuOpen"
    >
      {{ menuOpen ? 'CLOSE' : 'MENU' }}
    </button>
  </nav>
  <transition name="fade">
    <div v-if="menuOpen" id="site-menu" class="menu-panel">
      <a href="#shops" @click="menuOpen = false">お店一覧</a>
      <a v-for="shop in shops" :key="shop.id" :href="`#shop-${shop.id}`" @click="menuOpen = false">
        <small>{{ shop.tag }}</small>{{ shop.name }}
      </a>
    </div>
  </transition>
</template>

<script setup>
import { ref } from 'vue'
import { navState } from '../state'

defineProps({ shops: { type: Array, required: true } })
const menuOpen = ref(false)
</script>

<style scoped>
.nav {
  position: fixed;
  top: 24px;
  left: clamp(16px, 4vw, 56px);
  right: clamp(16px, 4vw, 56px);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  font: 500 13px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.18em;
  z-index: 30;
  color: #161412;
  transition: color 0.4s;
}
.nav a {
  color: inherit;
  text-decoration: none;
}
.logo {
  font-family: 'Rammetto One', sans-serif;
  font-size: 20px;
  letter-spacing: 0.02em;
}
.vol {
  color: #1395ac;
}
.links {
  display: flex;
  gap: 1.6em;
  list-style: none;
}
.links a:hover {
  color: #b8322a;
}
.nav.inside {
  color: #f6efe2;
}
.nav.inside .vol {
  color: #8fe3ef;
}
.nav.inside .links a:hover {
  color: #ffb3a8;
}
.menu {
  display: none;
  font: 700 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.25em;
  border: 1px solid currentColor;
  padding: 6px 12px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.shade {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  height: 110px;
  background: linear-gradient(rgba(20, 12, 8, 0.75), transparent);
  opacity: 0;
  z-index: 20;
  pointer-events: none;
  transition: opacity 0.4s;
}
.shade.on {
  opacity: 1;
}
.menu-panel {
  position: fixed;
  inset: 0;
  z-index: 25;
  background: rgba(26, 16, 11, 0.96);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  padding: 0 32px;
}
.menu-panel a {
  color: #f3e7d2;
  text-decoration: none;
  font: 800 28px 'Shippori Mincho', serif;
  letter-spacing: 0.1em;
  border-bottom: 1px solid rgba(243, 231, 210, 0.15);
  padding-bottom: 14px;
}
.menu-panel small {
  display: block;
  font: 700 11px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.2em;
  color: #8fe3ef;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
@media (max-width: 1000px) {
  .vol {
    display: none;
  }
}
@media (max-width: 820px) {
  .links {
    display: none;
  }
  .menu {
    display: inline-block;
  }
  .nav {
    top: 18px;
  }
}
</style>
