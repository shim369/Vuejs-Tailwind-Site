<template>
  <article :id="`shop-${shop.id}`" class="shop">
    <div>
      <div class="meta">
        <span>SHOP {{ no }} / {{ String(total).padStart(2, '0') }}</span><span>那覇市</span>
      </div>
      <h2>{{ shop.name }}</h2>
      <span class="tag">{{ shop.tag }}</span>
      <p>{{ shop.text }}</p>
      <h3>料理<small>{{ hasPlaceholderDish ? '写真は仮のイメージです' : '写真は料理のイメージです（お店の料理ではありません）' }}</small></h3>
      <div class="dishes">
        <DishImage v-for="dish in shop.dishes" :key="dish.name" :dish="dish" />
      </div>
      <img class="front" :src="shop.photo" :alt="`${shop.name}の外観`" loading="lazy" />
    </div>
    <div class="side">
      <h3>地図</h3>
      <div class="map">
        <iframe
          :src="embedUrl"
          :title="`${shop.name}の地図`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
        <a :href="openUrl" target="_blank" rel="noopener">Googleマップで開く</a>
      </div>
      <h3>店舗情報</h3>
      <dl>
        <dt>住所</dt>
        <dd :class="{ tbd: !shop.address }">{{ shop.address || '準備中' }}</dd>
        <dt>営業時間</dt>
        <dd :class="{ tbd: !shop.hours }">{{ shop.hours || '準備中' }}</dd>
        <dt>定休日</dt>
        <dd :class="{ tbd: !shop.holiday }">{{ shop.holiday || '準備中' }}</dd>
        <template v-if="shop.note">
          <dt>メモ</dt>
          <dd>{{ shop.note }}</dd>
        </template>
        <dt>サイト</dt>
        <dd><a :href="shop.url" target="_blank" rel="noopener">{{ host }}</a></dd>
      </dl>
      <p v-if="shop.sources?.length" class="sources">
        2026年12月に{{ shop.sources.join('・') }}の掲載情報で確認。変わることがあるので、お出かけ前にお店へご確認ください。
      </p>
      <a class="next" :href="next ? `#shop-${next.id}` : '#shops'">
        <span>{{ next ? '次のお店' : 'お店一覧へ' }}</span>
        <span>{{ next ? next.name : '戻る' }} {{ next ? '↓' : '↑' }}</span>
      </a>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import DishImage from './DishImage.vue'

const props = defineProps({
  shop: { type: Object, required: true },
  index: { type: Number, required: true },
  total: { type: Number, required: true },
  next: { type: Object, default: null },
})

const no = computed(() => String(props.index + 1).padStart(2, '0'))
const query = computed(() => props.shop.address || props.shop.mapQuery)
// Google マップの埋め込み。.env にキーがあれば公式の Maps Embed API、なければキー不要の埋め込みを使う
const mapsKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
const embedUrl = computed(() => {
  const q = encodeURIComponent(query.value)
  return mapsKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsKey)}&q=${q}&zoom=16&language=ja`
    : `https://maps.google.com/maps?q=${q}&z=16&hl=ja&output=embed`
})
const openUrl = computed(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.value)}`)
const host = computed(() => new URL(props.shop.url).host.replace(/^www\./, ''))
const hasPlaceholderDish = computed(() => props.shop.dishes.some((d) => !d.photo))
</script>

<style scoped>
.shop {
  background: #f6f2ea;
  color: #161412;
  padding: clamp(22px, 4vw, 48px);
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: clamp(20px, 4vw, 48px);
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.35);
  scroll-margin-top: 90px;
}
.meta {
  display: flex;
  justify-content: space-between;
  font: 700 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.2em;
  color: #1395ac;
}
h2 {
  font: 800 48px / 1.2 'Shippori Mincho', serif;
  letter-spacing: 0.06em;
  margin: 8px 0 6px;
}
.tag {
  display: inline-block;
  font: 700 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.15em;
  border: 1px solid #161412;
  border-radius: 99px;
  padding: 3px 12px;
  margin-bottom: 10px;
}
p {
  font-size: 15px;
  color: #3b3631;
}
h3 {
  font: 800 17px 'Shippori Mincho', serif;
  letter-spacing: 0.2em;
  margin: 22px 0 10px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
h3 small {
  font: 500 11px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.05em;
  color: #6b645c;
}
.side h3:first-child {
  margin-top: 0;
}
.dishes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.front {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  margin-top: 16px;
}
.map {
  position: relative;
  background: #e9e3d4;
  height: 260px;
  overflow: hidden;
}
.map iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
.map a {
  position: absolute;
  right: 10px;
  bottom: 10px;
  background: #161412;
  color: #fff;
  text-decoration: none;
  font: 700 13px 'Zen Kaku Gothic New', sans-serif;
  padding: 10px 14px;
  letter-spacing: 0.06em;
}
dl {
  display: grid;
  grid-template-columns: 6em minmax(0, 1fr);
  gap: 8px 12px;
  font-size: 14px;
  margin-top: 4px;
}
dt {
  font-weight: 700;
  color: #6b645c;
}
dd.tbd {
  color: #9a9086;
}
dd a {
  color: #1395ac;
}
.sources {
  margin-top: 10px;
  font-size: 11px;
  line-height: 1.6;
  color: #8a8077;
}
.next {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 22px;
  border-top: 1px solid #d9d1c3;
  padding-top: 16px;
  font: 700 14px 'Zen Kaku Gothic New', sans-serif;
  color: inherit;
  text-decoration: none;
}
.next span:last-child {
  font: 800 20px 'Shippori Mincho', serif;
}
.next:hover span:last-child {
  color: #b8322a;
}
@media (max-width: 820px) {
  .shop {
    grid-template-columns: minmax(0, 1fr);
  }
  h2 {
    font-size: 38px;
  }
  h3:has(small) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>
