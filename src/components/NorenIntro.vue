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
        <p ref="issueEl" class="issue"><b>ISSUE 01</b><br />那覇の<br />がんばるお店<br />4軒</p>
        <p ref="hintEl" class="hint">スクロールして、のれんをくぐる ↓</p>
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
const issueEl = ref(null)
const hintEl = ref(null)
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
        issue: issueEl.value,
        hint: hintEl.value,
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
  top: 110px;
  writing-mode: vertical-rl;
  font: 800 clamp(34px, 4.3vw, 62px) / 1.55 'Shippori Mincho', serif;
  letter-spacing: 0.14em;
}
.vh em {
  font-style: normal;
  color: #b8322a;
}
.issue {
  position: absolute;
  left: clamp(130px, 20vw, 290px);
  top: 118px;
  font: 500 12px / 1.9 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.16em;
  color: #55504a;
}
.issue b {
  color: #1395ac;
  font-weight: 700;
}
.hint {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: calc(clamp(90px, min(17vw, 24vh), 250px) * 0.68 + 10px);
  font: 500 12px 'Zen Kaku Gothic New', sans-serif;
  letter-spacing: 0.3em;
  color: #55504a;
  white-space: nowrap;
}
.big {
  position: absolute;
  left: -10px;
  bottom: -0.32em;
  font: 400 clamp(90px, min(17vw, 24vh), 250px) / 1 'Rammetto One', sans-serif;
  color: transparent;
  -webkit-text-stroke: 1.5px #161412;
  white-space: nowrap;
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
  .issue {
    display: none;
  }
  .vh {
    left: 20px;
    top: 84px;
    font-size: clamp(28px, 8vw, 36px);
    line-height: 1.5;
    letter-spacing: 0.12em;
  }
  .hint {
    bottom: calc(min(31vw, 20vh) * 0.7 + 10px);
    font-size: 11px;
    letter-spacing: 0.24em;
  }
  .big {
    font-size: min(31vw, 20vh);
    bottom: -0.3em;
  }
  .fallback {
    width: 70vw;
  }
}
</style>
