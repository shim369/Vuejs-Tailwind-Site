<template>
  <section id="shops" class="shops-index">
    <h2>那覇の、がんばるお店。</h2>
    <ul class="grid">
      <li v-for="(shop, i) in shops" :key="shop.id">
        <a :href="`#shop-${shop.id}`" class="card">
          <img :src="shop.photo" :alt="`${shop.name}の外観`" loading="lazy" />
          <div>
            <small>SHOP {{ String(i + 1).padStart(2, '0') }} ・ {{ shop.tag }}</small>
            <h3>{{ shop.name }}</h3>
            <p>{{ shop.text }}</p>
            <span class="more">料理と地図を見る ↓</span>
          </div>
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup>
defineProps({ shops: { type: Array, required: true } })
</script>

<style scoped>
.shops-index {
  padding: 24px 0 72px;
  scroll-margin-top: 80px;
}
h2 {
  font: 800 30px 'Shippori Mincho', serif;
  letter-spacing: 0.14em;
  margin-bottom: 22px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  list-style: none;
}
.card {
  display: block;
  height: 100%;
  background: #2f1e14;
  border: 1px solid rgba(243, 231, 210, 0.12);
  color: inherit;
  text-decoration: none;
  transition: transform 0.3s, border-color 0.3s;
}
.card:hover {
  transform: translateY(-4px);
  border-color: rgba(243, 231, 210, 0.4);
}
.card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}
.card div {
  padding: 16px 18px 20px;
}
.card small {
  font: 700 11px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.2em;
  color: #8fe3ef;
}
.card h3 {
  font: 800 24px 'Shippori Mincho', serif;
  letter-spacing: 0.06em;
  margin: 4px 0 6px;
}
.card p {
  font-size: 14px;
  color: #d8c9b2;
}
.more {
  display: inline-block;
  margin-top: 12px;
  font: 700 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.12em;
  color: #f3e7d2;
  border-bottom: 1px solid rgba(243, 231, 210, 0.4);
}
@media (max-width: 1000px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 820px) {
  h2 {
    font-size: 24px;
  }
}
@media (max-width: 520px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
