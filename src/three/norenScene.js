import {
  WebGLRenderer, Scene, Color, PerspectiveCamera, MathUtils, CanvasTexture, SRGBColorSpace,
  ACESFilmicToneMapping, MeshBasicMaterial, MeshStandardMaterial, MeshPhysicalMaterial, Mesh,
  BoxGeometry, CylinderGeometry, PlaneGeometry, SphereGeometry, LatheGeometry, Vector2, Group,
  RepeatWrapping, PointLight, AmbientLight, DirectionalLight, Sprite, SpriteMaterial, DoubleSide,
} from 'three'
import { drawShisa } from './shisa'
import { drawDish } from './dishArt'

const sm = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const lerp = (a, b, t) => a + (b - a) * t

/**
 * 暖簾をくぐる演出。
 * スクロール量（intro 要素の中での進み具合 0〜1）に合わせて、
 * 写真の暖簾がめくれ上がり、カメラが赤提灯の灯る店内へ入る。
 *
 * @param {object} o
 * @param {HTMLCanvasElement} o.canvas
 * @param {HTMLElement} o.intro      スクロール区間（高さ 340vh）
 * @param {object} o.els             { hero, vh, big, cue } 見出しなどのDOM
 * @param {string} o.photo           暖簾に使う写真のURL
 * @param {(s:{inside:boolean, shade:boolean}) => void} o.onState
 * @param {number|null} o.fixedProgress  確認用に進み具合を固定する（開発時の ?p=0.5 など）
 */
export function createNorenScene({ canvas, intro, els, photo, onState, fixedProgress = null }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: fixedProgress !== null })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new Scene()
  scene.background = new Color('#f6f2ea')
  const camera = new PerspectiveCamera(35, 1, 0.1, 100)
  const textures = []

  function tex(w, h, draw) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    draw(c.getContext('2d'), w, h)
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 8
    t.userData.redraw = () => {
      const g = c.getContext('2d')
      g.clearRect(0, 0, w, h)
      draw(g, w, h)
      t.needsUpdate = true
    }
    textures.push(t)
    return t
  }

  // ---------- 紙の壁と入口 ----------
  const DW = 4.2, DH = 4.6, DY = 0.2
  const paper = new MeshBasicMaterial({ color: '#f6f2ea', toneMapped: false })
  const wall = (w, h, x, y) => {
    const m = new Mesh(new BoxGeometry(w, h, 0.3), paper)
    m.position.set(x, y, 0.15)
    scene.add(m)
  }
  wall(40, 20, 0, DY + DH / 2 + 10)
  wall(40, 20, 0, DY - DH / 2 - 10)
  wall(18, DH, -(DW / 2 + 9), DY)
  wall(18, DH, DW / 2 + 9, DY)
  const wood = new MeshStandardMaterial({ color: '#4a3020', roughness: 0.6 })
  const rod = new Mesh(new CylinderGeometry(0.075, 0.075, DW + 1.45, 20), wood)
  rod.rotation.z = Math.PI / 2
  rod.position.set(0.475, DY + DH / 2 - 0.28, 0.42)
  scene.add(rod)

  // ---------- 店内 ----------
  const room = new Group()
  scene.add(room)
  const RW = 9, RH = 6.4, RD = 10
  const woodTex = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#6b4a30'
    g.fillRect(0, 0, w, h)
    let s = 7
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = `rgba(${30 + r() * 40},${18 + r() * 20},10,.3)`
      g.lineWidth = 1 + r() * 2
      g.beginPath()
      const x = r() * w
      g.moveTo(x, 0)
      g.bezierCurveTo(x + 6, h * 0.3, x - 6, h * 0.6, x + 3, h)
      g.stroke()
    }
    g.fillStyle = 'rgba(0,0,0,.35)'
    for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 2, h)
  })
  woodTex.wrapS = woodTex.wrapT = RepeatWrapping
  woodTex.repeat.set(3, 2)
  const wallMat = new MeshStandardMaterial({ map: woodTex, roughness: 0.85 })
  const floorMat = new MeshStandardMaterial({ color: '#2a1d14', roughness: 0.5 })
  const plane = (w, h, mat, pos, rot) => {
    const m = new Mesh(new PlaneGeometry(w, h), mat)
    m.position.set(...pos)
    m.rotation.set(...rot)
    room.add(m)
    return m
  }
  plane(RD, RH, wallMat, [-RW / 2, DY, -RD / 2], [0, Math.PI / 2, 0])
  plane(RD, RH, wallMat, [RW / 2, DY, -RD / 2], [0, -Math.PI / 2, 0])
  plane(RW, RD, floorMat, [0, DY - DH / 2, -RD / 2], [-Math.PI / 2, 0, 0])
  plane(RW, RD, new MeshStandardMaterial({ color: '#1e140e' }), [0, DY + RH / 2 + 0.3, -RD / 2], [Math.PI / 2, 0, 0])
  plane(RW, RH + 1, new MeshStandardMaterial({ color: '#3a281b' }), [0, DY, -RD], [0, 0, 0])

  // 泡盛の棚
  const shelfMat = new MeshStandardMaterial({ color: '#7a5236', roughness: 0.5 })
  const bottleGeo = new LatheGeometry(
    [[0, 0], [0.16, 0], [0.17, 0.02], [0.17, 0.42], [0.12, 0.5], [0.055, 0.6], [0.05, 0.78], [0.06, 0.8], [0, 0.8]]
      .map(([x, y]) => new Vector2(x, y)), 24)
  const bottleMats = ['#5a2f16', '#2f4a2a', '#6b3a1a', '#3a2a20', '#8a5a2a']
    .map((c) => new MeshPhysicalMaterial({ color: c, roughness: 0.15, clearcoat: 1 }))
  const labelMat = new MeshStandardMaterial({ color: '#efe4cc', roughness: 0.8 })
  for (const y of [0.4, 1.5]) {
    const sh = new Mesh(new BoxGeometry(6.4, 0.08, 0.45), shelfMat)
    sh.position.set(0.3, DY + y, -RD + 0.3)
    room.add(sh)
    for (let i = 0; i < 13; i++) {
      const b = new Mesh(bottleGeo, bottleMats[(i * 3 + (y > 1 ? 1 : 0)) % 5])
      b.scale.setScalar(0.8 + ((i * 7) % 5) * 0.08)
      b.position.set(-2.6 + i * 0.48, DY + y + 0.04, -RD + 0.32)
      room.add(b)
      const l = new Mesh(new CylinderGeometry(0.172, 0.172, 0.18, 24, 1, true, -0.9, 1.8), labelMat)
      l.position.y = 0.22
      b.add(l)
    }
  }
  const ofuda = tex(256, 1024, (g, w) => {
    g.fillStyle = '#f3ead6'
    g.fillRect(0, 0, w, 1024)
    g.fillStyle = '#1a1410'
    g.textAlign = 'center'
    g.font = "800 120px 'Shippori Mincho', serif"
    ;['泡', '盛'].forEach((c, i) => g.fillText(c, w / 2, 200 + i * 150))
    g.font = "500 54px 'Shippori Mincho', serif"
    ;['古', '酒', 'あ', 'り', 'ま', 'す'].forEach((c, i) => g.fillText(c, w / 2, 560 + i * 72))
  })
  for (const x of [-3.6, 3.9]) {
    const f = new Mesh(new PlaneGeometry(0.55, 2.2), new MeshStandardMaterial({ map: ofuda, roughness: 0.9 }))
    f.position.set(x, DY + 1.0, -RD + 0.06)
    room.add(f)
  }
  // カウンター
  const counter = new Mesh(new BoxGeometry(RW - 1, 1.1, 1), new MeshStandardMaterial({ color: '#5a3a24', roughness: 0.4 }))
  counter.position.set(0, DY - DH / 2 + 0.45, -RD + 1.6)
  counter.scale.y = 0.82
  room.add(counter)
  // 店内の提灯
  const lanMat = new MeshStandardMaterial({ color: '#c8281c', emissive: '#e0401f', emissiveIntensity: 0.55, roughness: 0.7 })
  for (const [x, z] of [[-2.6, -3], [2.4, -3.6], [-1, -6], [1.8, -7.2]]) {
    const l = new Mesh(new SphereGeometry(0.2, 24, 16), lanMat)
    l.scale.y = 1.35
    l.position.set(x, DY + 2.5, z - 1.5)
    room.add(l)
    const pl = new PointLight('#ff9a5a', 7, 9, 1.6)
    pl.position.copy(l.position).y -= 0.4
    room.add(pl)
  }
  scene.add(new AmbientLight('#ffe7cc', 0.55))
  const front = new DirectionalLight('#fff4e4', 1.6)
  front.position.set(2, 4, 8)
  scene.add(front)

  // ---------- 暖簾（写真を3枚に分割） ----------
  const NW = DW - 0.2, NH = 4.33, NTOP = DY + DH / 2 - 0.28, N = 3, GAP = 0.1
  const nightImg = new Image()
  let photoReady = false
  const norenTex = tex(1536, 1660, (g, w, h) => {
    g.fillStyle = '#1a1410'
    g.fillRect(0, 0, w, h)
    if (!photoReady) return
    const s = Math.max(w / nightImg.naturalWidth, h / nightImg.naturalHeight)
    const iw = nightImg.naturalWidth * s, ih = nightImg.naturalHeight * s
    g.drawImage(nightImg, (w - iw) / 2, (h - ih) / 2, iw, ih)
    // 布目と上下の陰
    g.fillStyle = 'rgba(255,255,255,.035)'
    for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1)
    g.fillStyle = 'rgba(0,0,0,.05)'
    for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h)
    const tg = g.createLinearGradient(0, 0, 0, 90)
    tg.addColorStop(0, 'rgba(10,5,2,.35)')
    tg.addColorStop(1, 'rgba(10,5,2,0)')
    g.fillStyle = tg
    g.fillRect(0, 0, w, 90)
    const bg = g.createLinearGradient(0, h - 80, 0, h)
    bg.addColorStop(0, 'rgba(10,5,2,0)')
    bg.addColorStop(1, 'rgba(10,5,2,.2)')
    g.fillStyle = bg
    g.fillRect(0, h - 80, w, 80)
    // 「沖」の紋
    g.strokeStyle = 'rgba(255,250,240,.96)'
    g.lineWidth = 18
    g.beginPath()
    g.arc(w / 2, h * 0.4, 150, 0, 7)
    g.stroke()
    g.fillStyle = 'rgba(255,250,240,.96)'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = "800 190px 'Shippori Mincho', serif"
    g.fillText('沖', w / 2, h * 0.4 + 8)
  })
  nightImg.onload = () => {
    photoReady = true
    norenTex.userData.redraw()
  }
  nightImg.src = photo

  const RIBS = 13, LAN_DROP = -1.05
  // 赤提灯「めし」。暖簾の竿から吊るし、文字を正面（カメラ側）に向ける
  const chochinTex = tex(2048, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0)
    gr.addColorStop(0, '#7d1410'); gr.addColorStop(0.25, '#e8402c'); gr.addColorStop(0.5, '#7d1410')
    gr.addColorStop(0.75, '#e8402c'); gr.addColorStop(1, '#7d1410')
    g.fillStyle = gr
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#140a08'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = "800 330px 'Shippori Mincho', serif"
    for (const cx of [w * 0.25, w * 0.75]) { g.fillText('め', cx, h * 0.33); g.fillText('し', cx, h * 0.67) }
    // 竹ひごの影
    g.fillStyle = 'rgba(60,5,0,.28)'
    for (let i = 1; i < RIBS; i++) g.fillRect(0, (i / RIBS) * h - 3, w, 6)
  })
  const lantern = new Group()
  scene.add(lantern)
  // ひごの間がふくらんだ樽形。phiStart を -90° にして u=0.25 の文字を +z（正面）に置く
  const profile = Array.from({ length: RIBS * 6 + 1 }, (_, i) => {
    const v = i / (RIBS * 6), y = v * 2 - 1
    return new Vector2(0.25 + 0.21 * Math.pow(1 - y * y, 0.5) + 0.012 * Math.abs(Math.sin(v * RIBS * Math.PI)), y * 0.58)
  })
  const lanBody = new Mesh(new LatheGeometry(profile, 64, -Math.PI / 2),
    new MeshStandardMaterial({ map: chochinTex, emissiveMap: chochinTex, emissive: '#ffffff', emissiveIntensity: 0.75, roughness: 0.8 }))
  lanBody.position.y = LAN_DROP
  lanBody.rotation.y = -0.2
  lantern.add(lanBody)
  const lanBlack = new MeshStandardMaterial({ color: '#1a1410', roughness: 0.5 })
  for (const y of [0.6, -0.6]) {
    const cap = new Mesh(new CylinderGeometry(0.27, 0.27, 0.1, 32), lanBlack)
    cap.position.y = LAN_DROP + y
    lantern.add(cap)
  }
  const cordLen = -LAN_DROP - 0.6
  const cord = new Mesh(new CylinderGeometry(0.014, 0.014, cordLen, 6), lanBlack)
  cord.position.y = -cordLen / 2
  lantern.add(cord)
  // 原点は竿の高さ。ここを支点に揺れる
  lantern.position.set(DW / 2 + 0.88, NTOP + 0.06, 0.82)
  const halo = new Sprite(new SpriteMaterial({
    map: tex(256, 256, (g, w) => {
      const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2)
      r.addColorStop(0, 'rgba(230,70,40,.35)'); r.addColorStop(0.45, 'rgba(230,70,40,.1)'); r.addColorStop(1, 'rgba(230,70,40,0)')
      g.fillStyle = r
      g.fillRect(0, 0, w, w)
    }),
    depthWrite: false,
    transparent: true,
  }))
  halo.scale.set(2.6, 2.6, 1)
  halo.position.set(0, LAN_DROP, -0.05)
  lantern.add(halo)
  const glow = new PointLight('#ff5a3a', 6, 4, 1.5)
  glow.position.set(DW / 2 + 0.88, NTOP + LAN_DROP, 1.7)
  scene.add(glow)

  // 2Dのシーサー（左が阿、右が吽）
  ;[true, false].forEach((open, i) => {
    const m = new Mesh(new PlaneGeometry(1.25, 1.5625),
      new MeshBasicMaterial({ map: tex(512, 640, (g, w, h) => drawShisa(g, w, h, open)), transparent: true, toneMapped: false }))
    const s = i ? 1 : -1
    m.position.set(s * (NW / 2 + 0.78), DY - DH / 2 + 0.78, 0.45)
    if (i) m.scale.x = -1
    scene.add(m)
  })

  // 暖簾の隙間から店内が見えないよう、閉じているあいだは紙色の板でふさぐ
  const backer = new Mesh(new PlaneGeometry(DW + 0.2, DH + 0.1), new MeshBasicMaterial({ color: '#f6f2ea', toneMapped: false, transparent: true }))
  backer.position.set(0, DY, 0.2)
  scene.add(backer)

  const panels = []
  for (let i = 0; i < N; i++) {
    const w = (NW - GAP * (N - 1)) / N
    const geo = new PlaneGeometry(w, NH, 10, 48)
    const uv = geo.attributes.uv
    for (let j = 0; j < uv.count; j++) uv.setX(j, (i + uv.getX(j)) / N)
    geo.translate(0, -NH / 2, 0)
    const mat = new MeshStandardMaterial({ map: norenTex, emissiveMap: norenTex, emissive: '#ffffff', emissiveIntensity: 0.62, roughness: 0.95, side: DoubleSide })
    const m = new Mesh(geo, mat)
    m.position.set(-NW / 2 + w / 2 + i * (w + GAP), NTOP, 0.36)
    m.userData.base = Float32Array.from(geo.attributes.position.array)
    scene.add(m)
    panels.push(m)
  }
  function curl(m, amt, t, i) {
    const pos = m.geometry.attributes.position, b = m.userData.base
    const k = Math.max(amt / 1.15, 1e-4)
    for (let j = 0; j < pos.count; j++) {
      const x = b[j * 3], d = -b[j * 3 + 1]
      const sway = Math.sin(t * 1.3 + i * 1.7 + d * 1.6) * 0.02 * d * (1 - amt)
      const tw = amt * Math.sin(x * 3 + i) * 0.08 * d
      const a = k * d
      pos.setXYZ(j, x, -Math.sin(a) / k, (1 - Math.cos(a)) / k + sway + tw)
    }
    pos.needsUpdate = true
    m.geometry.computeVertexNormals()
  }

  // 店内に浮かぶ料理（仮イラスト）
  const floatDishes = ['champuru', 'rafute', 'soba'].map((kind, i) => {
    const t = tex(512, 512, (g, w) => drawDish(kind, g, w))
    const m = new Mesh(new PlaneGeometry(0.78, 0.78), new MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }))
    m.userData.home = [[-1.25, 0.35, -4.8], [1.15, 0.1, -5.4], [0, -0.6, -4.2]][i]
    m.userData.homeN = [[-0.5, 0.45, -4.4], [0.5, 0.75, -5.0], [0, -0.25, -3.8]][i]
    room.add(m)
    return m
  })

  // ---------- スクロール ----------
  function progress() {
    if (fixedProgress !== null) return fixedProgress
    const max = intro.offsetHeight - window.innerHeight
    const y = -intro.getBoundingClientRect().top
    return max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
  }

  // 入口（暖簾・シーサー・提灯）を、見出しの横か下の空いた枠に収める
  const CW = 7.4, CH = 4.6, ccx = 0.2, ccy = 0.05
  const tv = Math.tan(MathUtils.degToRad(17.5))
  let bandCache = null
  function band() {
    if (bandCache) return bandCache
    const W = canvas.clientWidth, H = canvas.clientHeight
    // 登場アニメーション（transform）の影響を受けない offsetTop で測る
    const fs = parseFloat(getComputedStyle(els.big).fontSize)
    const vh = els.vh.getBoundingClientRect()
    const rMax = W - 8
    const bMax = els.big.offsetTop + fs * 0.05 - 20
    const cands = [
      { l: vh.right + 24, r: rMax, t: 86, b: bMax },
      { l: 8, r: rMax, t: els.vh.offsetTop + els.vh.offsetHeight + 10, b: bMax },
    ].map((c) => ({ w: Math.max(60, c.r - c.l), h: Math.max(60, c.b - c.t), cx: (c.l + c.r) / 2, cy: (c.t + c.b) / 2 }))
    const dOf = (c) => Math.max((CH * H) / (2 * tv * c.h), (CW * H) / (2 * tv * c.w))
    bandCache = dOf(cands[0]) <= dOf(cands[1]) ? cands[0] : cands[1]
    return bandCache
  }

  function resize() {
    bandCache = null
    const st = canvas.parentElement
    const w = st.clientWidth, h = st.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', resize)
  resize()

  let lastState = ''
  function frame(time) {
    const t = fixedProgress !== null ? 2.0 : time / 1000
    const p = progress()
    const open = sm(0.08, 0.45, p), enter = sm(0.22, 0.62, p)
    backer.material.opacity = 1 - sm(0.06, 0.16, p)
    backer.visible = backer.material.opacity > 0
    panels.forEach((m, i) => curl(m, sm(i * 0.07, 0.6 + i * 0.07, open * 1.2), t, i))
    const narrow = window.innerWidth < 820
    const W = canvas.clientWidth, H = canvas.clientHeight
    const bd = band()
    const d0 = Math.max((CH * H) / (2 * tv * bd.h), (CW * H) / (2 * tv * bd.w))
    camera.position.set(lerp(ccx, 0, enter), lerp(ccy, 0.1, enter), lerp(d0, 1.0, enter))
    camera.lookAt(lerp(ccx, 0, enter), lerp(ccy, 0, enter), lerp(0, -6, enter))
    const ox = (W / 2 - bd.cx) * (1 - enter), oy = (H / 2 - bd.cy) * (1 - enter)
    if (Math.abs(ox) + Math.abs(oy) > 0.5) camera.setViewOffset(W, H, ox, oy, W, H)
    else camera.clearViewOffset()
    floatDishes.forEach((m, i) => {
      const s = sm(0.4 + i * 0.05, 0.6 + i * 0.05, p)
      const [x, y, z] = narrow ? m.userData.homeN : m.userData.home
      m.position.set(x, y + Math.sin(t * 0.9 + i * 2) * 0.06 - (1 - s) * 0.6, z)
      m.rotation.set(-0.15, 0.25, Math.sin(t * 0.5 + i) * 0.08)
      m.material.opacity = s
      m.scale.setScalar((0.7 + s * 0.3) * (narrow ? 0.52 : 1))
    })
    els.hero.style.opacity = 1 - sm(0.26, 0.42, p)
    els.cue.style.opacity = sm(0.78, 0.9, p)
    const state = { inside: enter > 0.55, shade: enter > 0.9 }
    const key = `${state.inside}${state.shade}`
    if (key !== lastState) {
      lastState = key
      onState?.(state)
    }
    lantern.rotation.z = Math.sin(t * 1.1) * 0.04 * (1 - open)
    renderer.render(scene, camera)
  }

  // フォントが読めたら、文字入りのテクスチャを描き直して配置を測り直す
  let alive = true
  document.fonts?.ready.then(() => {
    if (!alive) return
    bandCache = null
    textures.forEach((t) => t.userData.redraw())
  })

  // 画面に見えているあいだだけ描画する
  let running = false
  const setRunning = (on) => {
    if (on === running) return
    running = on
    renderer.setAnimationLoop(on ? frame : null)
  }
  let io = null
  if (fixedProgress === null) {
    io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting))
    io.observe(intro)
  } else {
    setRunning(true)
  }

  return {
    get photoReady() { return photoReady },
    dispose() {
      alive = false
      setRunning(false)
      io?.disconnect()
      window.removeEventListener('resize', resize)
      scene.traverse((o) => {
        o.geometry?.dispose()
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
        mats.forEach((m) => m.dispose())
      })
      textures.forEach((t) => t.dispose())
      renderer.dispose()
    },
  }
}
