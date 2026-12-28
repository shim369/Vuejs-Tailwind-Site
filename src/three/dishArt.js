// 料理写真が届くまでの、手描き風の仮イラスト（canvasで描画）

// 毎回同じ絵になるよう、料理ごとに固定の乱数を使う
function rng(seed) {
  let a = 0
  for (const c of seed) a = (a * 31 + c.charCodeAt(0)) | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// やちむん風の皿
function plate(g, s) {
  g.save()
  g.translate(s / 2, s / 2)
  g.fillStyle = 'rgba(0,0,0,.18)'
  g.beginPath(); g.ellipse(8, 14, s * 0.46, s * 0.44, 0, 0, 7); g.fill()
  g.fillStyle = '#efe6d2'
  g.beginPath(); g.arc(0, 0, s * 0.46, 0, 7); g.fill()
  g.strokeStyle = '#8a4a24'; g.lineWidth = s * 0.03
  g.beginPath(); g.arc(0, 0, s * 0.445, 0, 7); g.stroke()
  g.strokeStyle = '#24489a'; g.lineWidth = s * 0.012
  g.beginPath(); g.arc(0, 0, s * 0.39, 0, 7); g.stroke()
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2
    g.fillStyle = i % 2 ? '#24489a' : '#3e8a6a'
    g.beginPath(); g.arc(Math.cos(a) * s * 0.36, Math.sin(a) * s * 0.36, s * 0.009, 0, 7); g.fill()
  }
  g.restore()
}

// 藍の丼
function bowl(g, s, R) {
  g.save()
  g.translate(s / 2, s / 2)
  g.fillStyle = 'rgba(0,0,0,.2)'
  g.beginPath(); g.arc(8, 14, s * 0.46, 0, 7); g.fill()
  g.fillStyle = '#24489a'
  g.beginPath(); g.arc(0, 0, s * 0.46, 0, 7); g.fill()
  g.strokeStyle = '#efe6d2'; g.lineWidth = s * 0.012
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2
    g.beginPath(); g.arc(Math.cos(a) * s * 0.43, Math.sin(a) * s * 0.43, s * 0.02, 0, 7); g.stroke()
  }
  g.fillStyle = '#c9944f'
  g.beginPath(); g.arc(0, 0, s * 0.37, 0, 7); g.fill()
  g.strokeStyle = '#f4e3b6'; g.lineWidth = s * 0.014; g.lineCap = 'round'
  for (let i = 0; i < 30; i++) {
    g.beginPath()
    const y = R(-0.3, 0.3) * s
    const x0 = -Math.sqrt(Math.max(0, (s * 0.33) ** 2 - y * y))
    g.moveTo(x0, y)
    for (let x = x0; x < -x0; x += s * 0.04) g.lineTo(x, y + Math.sin(x * 0.08 + i) * s * 0.012)
    g.stroke()
  }
  g.restore()
}

const scatter = (g, s, R, n, spread, fn) => {
  for (let i = 0; i < n; i++) {
    g.save()
    g.translate(R(-spread, spread) * s, R(-spread * 0.9, spread * 0.9) * s)
    g.rotate(R(0, 7))
    fn(i)
    g.restore()
  }
}

const art = {
  champuru(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    scatter(g, s, R, 26, 0.22, () => { g.fillStyle = '#ffd84a'; g.beginPath(); g.ellipse(0, 0, s * 0.05, s * 0.03, 0, 0, 7); g.fill() })
    scatter(g, s, R, 14, 0.22, () => { g.fillStyle = '#f7f2e6'; g.fillRect(-s * 0.03, -s * 0.03, s * 0.06, s * 0.06) })
    scatter(g, s, R, 22, 0.22, () => {
      g.strokeStyle = '#3f8f3a'; g.lineWidth = s * 0.03
      g.beginPath(); g.arc(0, 0, s * 0.05, 0.2, 2.9); g.stroke()
      g.strokeStyle = '#a7d77a'; g.lineWidth = s * 0.008
      g.beginPath(); g.arc(0, 0, s * 0.05, 0.4, 2.7); g.stroke()
    })
    scatter(g, s, R, 6, 0.2, () => { g.fillStyle = '#e8907a'; g.fillRect(-s * 0.04, -s * 0.02, s * 0.08, s * 0.04) })
    g.restore()
  },

  rafute(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    for (const [x, y] of [[-0.1, -0.06], [0.1, -0.04], [0, 0.12]]) {
      g.save(); g.translate(x * s, y * s); g.rotate(R(-0.3, 0.3))
      g.fillStyle = '#6a2e14'
      g.beginPath(); g.roundRect(-s * 0.1, -s * 0.09, s * 0.2, s * 0.18, s * 0.04); g.fill()
      g.fillStyle = '#c98a55'; g.fillRect(-s * 0.1, -s * 0.03, s * 0.2, s * 0.03)
      g.fillStyle = 'rgba(255,240,210,.55)'
      g.beginPath(); g.ellipse(-s * 0.03, -s * 0.06, s * 0.05, s * 0.015, -0.3, 0, 7); g.fill()
      g.restore()
    }
    g.fillStyle = '#e2b62a'
    g.beginPath(); g.arc(s * 0.18, s * 0.12, s * 0.025, 0, 7); g.fill()
    g.fillStyle = '#4c9a3a'
    for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-s * 0.2 + i * s * 0.02, s * 0.14, s * 0.03, s * 0.012, R(0, 3), 0, 7); g.fill() }
    g.restore()
  },

  soba(g, s, R) {
    bowl(g, s, R)
    g.save(); g.translate(s / 2, s / 2)
    for (const [x, y, r] of [[-0.08, -0.1, 0.3], [0.1, -0.06, -0.2]]) {
      g.save(); g.translate(x * s, y * s); g.rotate(r)
      g.fillStyle = '#7a3a1a'
      g.beginPath(); g.roundRect(-s * 0.1, -s * 0.06, s * 0.2, s * 0.12, s * 0.03); g.fill()
      g.fillStyle = '#d29a62'; g.fillRect(-s * 0.1, -s * 0.01, s * 0.2, s * 0.02)
      g.restore()
    }
    g.fillStyle = '#e0415a'
    for (let i = 0; i < 8; i++) g.fillRect(s * 0.05 + R(0, 0.08) * s, s * 0.1 + R(0, 0.06) * s, s * 0.025, s * 0.008)
    g.strokeStyle = '#5fb04a'; g.lineWidth = s * 0.008
    for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(R(-0.2, 0.05) * s, R(0.05, 0.2) * s, s * 0.015, 0, 7); g.stroke() }
    g.restore()
  },

  soki(g, s, R) {
    bowl(g, s, R)
    g.save(); g.translate(s / 2, s / 2)
    for (const [x, y, r] of [[-0.1, -0.08, 0.5], [0.06, -0.12, -0.3], [0.12, 0.04, 0.9]]) {
      g.save(); g.translate(x * s, y * s); g.rotate(r)
      g.fillStyle = '#6e3416'
      g.beginPath(); g.roundRect(-s * 0.09, -s * 0.06, s * 0.18, s * 0.12, s * 0.05); g.fill()
      g.fillStyle = '#f1e6cf'
      g.beginPath(); g.roundRect(-s * 0.12, -s * 0.015, s * 0.06, s * 0.03, s * 0.015); g.fill()
      g.fillStyle = 'rgba(255,230,190,.45)'
      g.beginPath(); g.ellipse(s * 0.01, -s * 0.03, s * 0.05, s * 0.012, 0, 0, 7); g.fill()
      g.restore()
    }
    g.fillStyle = '#e0415a'
    for (let i = 0; i < 8; i++) g.fillRect(-s * 0.16 + R(0, 0.08) * s, s * 0.12 + R(0, 0.05) * s, s * 0.025, s * 0.008)
    g.strokeStyle = '#5fb04a'; g.lineWidth = s * 0.008
    for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(R(0, 0.2) * s, R(0.08, 0.22) * s, s * 0.015, 0, 7); g.stroke() }
    g.restore()
  },

  rakkyo(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    scatter(g, s, R, 16, 0.18, () => {
      g.fillStyle = '#f4f0dc'
      g.beginPath(); g.ellipse(0, 0, s * 0.035, s * 0.06, 0, 0, 7); g.fill()
      g.strokeStyle = 'rgba(160,150,110,.5)'; g.lineWidth = s * 0.004
      g.beginPath(); g.ellipse(0, 0, s * 0.02, s * 0.05, 0, 0, 7); g.stroke()
      g.fillStyle = '#7cb94e'
      g.beginPath(); g.moveTo(-s * 0.012, -s * 0.055); g.lineTo(0, -s * 0.1); g.lineTo(s * 0.012, -s * 0.055); g.fill()
    })
    scatter(g, s, R, 30, 0.16, () => {
      g.fillStyle = R(0, 1) > 0.5 ? '#d9a466' : '#e8c08a'
      g.beginPath(); g.ellipse(0, 0, s * 0.025, s * 0.012, 0, 0, 7); g.fill()
    })
    g.restore()
  },

  sashimi(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    g.strokeStyle = '#fbf8f0'; g.lineWidth = s * 0.006
    for (let i = 0; i < 60; i++) {
      g.beginPath()
      const x = R(-0.1, 0.1) * s, y = R(-0.26, -0.12) * s
      g.moveTo(x, y); g.lineTo(x + R(-0.06, 0.06) * s, y + R(0.04, 0.08) * s); g.stroke()
    }
    g.fillStyle = '#4e9a3c'
    g.beginPath(); g.ellipse(-s * 0.16, -s * 0.12, s * 0.08, s * 0.05, -0.6, 0, 7); g.fill()
    const rows = [
      { y: -0.02, c: '#c8323a', e: '#8e1c22' },
      { y: 0.1, c: '#f3e3d6', e: '#e7a6a0' },
      { y: 0.22, c: '#e8885a', e: '#f6c9a6' },
    ]
    for (const r of rows) {
      for (let i = 0; i < 4; i++) {
        g.save(); g.translate((-0.17 + i * 0.1) * s, r.y * s); g.rotate(-0.25)
        g.fillStyle = r.c
        g.beginPath(); g.roundRect(-s * 0.07, -s * 0.045, s * 0.14, s * 0.09, s * 0.02); g.fill()
        g.fillStyle = r.e; g.fillRect(-s * 0.07, s * 0.03, s * 0.14, s * 0.012)
        g.restore()
      }
    }
    g.fillStyle = '#9ccc5a'
    g.beginPath(); g.arc(s * 0.22, -s * 0.12, s * 0.03, 0, 7); g.fill()
    g.restore()
  },

  gurukun(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    g.strokeStyle = '#a9d36e'; g.lineWidth = s * 0.01
    for (let i = 0; i < 30; i++) {
      g.beginPath()
      const x = R(0.05, 0.25) * s, y = R(-0.2, 0.15) * s
      g.moveTo(x, y); g.quadraticCurveTo(x + s * 0.03, y + s * 0.02, x + R(-0.05, 0.05) * s, y + s * 0.06); g.stroke()
    }
    for (const [x, y, r] of [[-0.08, -0.08, -0.4], [-0.04, 0.1, -0.2]]) {
      g.save(); g.translate(x * s, y * s); g.rotate(r)
      g.fillStyle = '#b06a22'
      g.beginPath(); g.moveTo(s * 0.18, 0); g.lineTo(s * 0.26, -s * 0.06); g.lineTo(s * 0.26, s * 0.06); g.closePath(); g.fill()
      g.fillStyle = '#c9822e'
      g.beginPath(); g.ellipse(0, 0, s * 0.2, s * 0.07, 0, 0, 7); g.fill()
      g.fillStyle = '#e3a44a'
      for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-s * 0.12 + i * s * 0.03, R(-0.03, 0.03) * s, s * 0.01, 0, 7); g.fill() }
      g.fillStyle = '#2a1a12'
      g.beginPath(); g.arc(-s * 0.15, -s * 0.015, s * 0.012, 0, 7); g.fill()
      g.restore()
    }
    g.fillStyle = '#f2d23c'
    g.beginPath(); g.moveTo(s * 0.12, s * 0.16); g.arc(s * 0.12, s * 0.16, s * 0.07, 3.6, 5.4); g.closePath(); g.fill()
    g.restore()
  },

  umibudo(g, s, R) {
    plate(g, s)
    g.save(); g.translate(s / 2, s / 2)
    for (let k = 0; k < 7; k++) {
      const a = -0.9 + k * 0.3, len = s * R(0.22, 0.3)
      const ox = R(-0.06, 0.06) * s, oy = s * 0.16
      for (let i = 0; i < 16; i++) {
        const t = i / 15
        const x = ox + Math.sin(a) * len * t + Math.sin(t * 6 + k) * s * 0.01
        const y = oy - Math.cos(a) * len * t
        for (const d of [-1, 1]) {
          g.fillStyle = '#3f9a44'
          g.beginPath(); g.arc(x + d * s * 0.014, y, s * 0.014, 0, 7); g.fill()
          g.fillStyle = 'rgba(210,255,200,.7)'
          g.beginPath(); g.arc(x + d * s * 0.014 - s * 0.004, y - s * 0.004, s * 0.004, 0, 7); g.fill()
        }
      }
    }
    g.fillStyle = '#5a3a1e'
    g.beginPath(); g.arc(s * 0.22, s * 0.18, s * 0.06, 0, 7); g.fill()
    g.fillStyle = '#efe6d2'; g.lineWidth = s * 0.01
    g.strokeStyle = '#efe6d2'
    g.beginPath(); g.arc(s * 0.22, s * 0.18, s * 0.065, 0, 7); g.stroke()
    g.restore()
  },

  yakiniku(g, s, R) {
    g.save(); g.translate(s / 2, s / 2)
    g.fillStyle = 'rgba(0,0,0,.25)'
    g.beginPath(); g.arc(8, 14, s * 0.46, 0, 7); g.fill()
    g.fillStyle = '#2b2522'
    g.beginPath(); g.arc(0, 0, s * 0.46, 0, 7); g.fill()
    g.strokeStyle = '#4a403a'; g.lineWidth = s * 0.012
    for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * s * 0.09, -s * 0.4); g.lineTo(i * s * 0.09, s * 0.4); g.stroke() }
    for (const [x, y, r] of [[-0.14, -0.12, 0.3], [0.1, -0.15, -0.2], [-0.12, 0.1, -0.4], [0.12, 0.08, 0.2], [0, -0.01, 0.1]]) {
      g.save(); g.translate(x * s, y * s); g.rotate(r)
      g.fillStyle = '#b8614a'
      g.beginPath(); g.roundRect(-s * 0.11, -s * 0.06, s * 0.22, s * 0.12, s * 0.03); g.fill()
      g.fillStyle = '#f2dcc6'; g.fillRect(-s * 0.11, -s * 0.06, s * 0.22, s * 0.025)
      g.strokeStyle = '#5a2a18'; g.lineWidth = s * 0.008
      for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-s * 0.06 + i * s * 0.05, -s * 0.02); g.lineTo(-s * 0.03 + i * s * 0.05, s * 0.05); g.stroke() }
      g.restore()
    }
    g.strokeStyle = '#6fb04a'; g.lineWidth = s * 0.012
    for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(R(-0.25, 0.25) * s, R(0.22, 0.3) * s, s * 0.016, 0, 7); g.stroke() }
    g.restore()
  },
}

export function drawDish(kind, g, size) {
  const r = rng(kind)
  const R = (a, b) => a + r() * (b - a)
  g.clearRect(0, 0, size, size)
  ;(art[kind] || art.champuru)(g, size, R)
}

export const dishKinds = Object.keys(art)
