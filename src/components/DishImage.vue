<template>
  <figure class="dish">
    <img
      v-if="dish.photo && !failed"
      :src="dish.photo"
      :alt="`${dish.name}のイメージ写真`"
      loading="lazy"
      referrerpolicy="no-referrer"
      @error="onError"
    />
    <canvas v-else ref="canvasEl" width="512" height="512" role="img" :aria-label="`${dish.name}のイメージ`"></canvas>
    <figcaption>{{ dish.name }}</figcaption>
  </figure>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { drawDish } from '../three/dishArt'

const props = defineProps({ dish: { type: Object, required: true } })
const canvasEl = ref(null)
// 写真が読み込めなかったときは手描き風イラストに切り替える
const failed = ref(false)

function draw() {
  if (canvasEl.value) drawDish(props.dish.art, canvasEl.value.getContext('2d'), 512)
}

async function onError() {
  failed.value = true
  await nextTick()
  draw()
}

onMounted(draw)
</script>

<style scoped>
.dish {
  background: #fffdf7;
  padding: 8px 6px 6px;
  text-align: center;
}
.dish img,
.dish canvas {
  width: 100%;
  aspect-ratio: 1;
  display: block;
  object-fit: cover;
}
figcaption {
  font: 700 11px / 1.35 'Zen Kaku Gothic New', sans-serif;
  margin-top: 4px;
  letter-spacing: -0.02em;
}
</style>
