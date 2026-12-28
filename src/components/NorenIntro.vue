<template>
  <section id="top" ref="introEl" class="intro">
    <div class="stage">
      <canvas v-show="!failed" ref="canvasEl" class="gl" aria-hidden="true"></canvas>
      <div v-if="failed" class="fallback" aria-hidden="true">
        <img :src="photo" alt="" />
        <span>沖</span>
      </div>
      <div ref="heroEl" class="hero">
        <h1 ref="vhEl" class="vh">今夜も、<br /><span>のれんを<em>掲げて</em>。</span></h1>
        <p ref="bigEl" class="big" aria-hidden="true">OKI MESHI</p>
      </div>
      <p ref="cueEl" class="cue" aria-hidden="true">お店の情報 ↓</p>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { navState } from '../state'

const props = defineProps({ photo: { type: String, required: true } })

const introEl = ref(null)
const canvasEl = ref(null)
const heroEl = ref(null)
const vhEl = ref(null)
const bigEl = ref(null)
const cueEl = ref(null)
const failed = ref(false)
let scene = null

onMounted(async () => {
  // 開発時だけ ?p=0〜1 で演出の進み具合を固定できる（スクリーンショット確認用）
  const p = import.meta.env.DEV ? new URLSearchParams(location.search).get('p') : null
  try {
    const { createNorenScene } = await import('../three/norenScene')
    scene = createNorenScene({
      canvas: canvasEl.value,
      intro: introEl.value,
      photo: props.photo,
      fixedProgress: p === null ? null : Number(p),
      els: {
        hero: heroEl.value,
        vh: vhEl.value,
        big: bigEl.value,
        cue: cueEl.value,
      },
      onState: (s) => Object.assign(navState, s),
    })
    if (import.meta.env.DEV) {
      await document.fonts.ready
      const wait = () => (scene.photoReady ? requestAnimationFrame(() => requestAnimationFrame(() => (window.__norenReady = true))) : setTimeout(wait, 50))
      wait()
    }
  } catch (e) {
    // WebGLが使えない環境では、写真の暖簾を静止画で出す
    console.warn('noren scene disabled:', e)
    failed.value = true
  }
})

onBeforeUnmount(() => scene?.dispose())
</script>

<style scoped>
.intro {
  /* 下の OKI MESHI は画面幅いっぱい。見出しはこの高さを除いた残りに収める */
  --big: min(15.7vw, 30vh);
  --vh-top: 110px;
  position: relative;
  height: 340vh;
}
.stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
}
.gl {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.hero {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
}
.vh {
  position: absolute;
  left: clamp(20px, 7vw, 110px);
  top: var(--vh-top);
  writing-mode: vertical-rl;
  /* 2行目（8文字 × 1.14em）が折り返さないよう、画面の高さからも文字サイズを決める */
  font: 800 max(20px, min(5vw, 76px, (100vh - var(--vh-top) - var(--big) * 0.73 - 24px) / 9.12)) / 1.5 'Shippori Mincho', serif;
  letter-spacing: 0.14em;
  white-space: nowrap;
  animation: reveal-down 1.3s cubic-bezier(0.7, 0, 0.2, 1) both;
}
@keyframes reveal-down {
  from { clip-path: inset(0 0 100% 0); }
  to { clip-path: inset(0 0 -10% 0); }
}
@keyframes rise {
  from { transform: translateY(75%); }
  to { transform: none; }
}
.vh em {
  font-style: normal;
  color: #b8322a;
}
.big {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.32em;
  font: 400 var(--big) / 1 'Rammetto One', sans-serif;
  text-align: center;
  color: #b8322a;
  white-space: nowrap;
  animation: rise 1.1s 0.15s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cue {
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  font: 700 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.3em;
  color: #f3e7d2;
  opacity: 0;
  z-index: 3;
  white-space: nowrap;
}
.fallback {
  position: absolute;
  left: 50%;
  top: 46%;
  transform: translate(-50%, -50%);
  width: min(44vw, 420px);
  aspect-ratio: 4 / 4.4;
  overflow: hidden;
}
.fallback img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.fallback span {
  position: absolute;
  left: 50%;
  top: 40%;
  transform: translate(-50%, -50%);
  width: 2.2em;
  height: 2.2em;
  border: 4px solid #fffaf0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #fffaf0;
  font: 800 40px 'Shippori Mincho', serif;
}
@media (max-width: 820px) {
  .intro {
    --vh-top: 84px;
  }
  .vh {
    left: 20px;
    font-size: min(9vw, 40px, 4.4vh);
  }
  .fallback {
    width: 70vw;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vh,
  .big {
    animation: none;
  }
}
</style>
