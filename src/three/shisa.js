// 暖簾の左右に置く2Dイラストのシーサー（open=true が口を開けた阿、false が閉じた吽）
export function drawShisa(g, w, h, open) {
  const C = { body: '#d2683c', dark: '#8e3a1c', mane: '#a8441f', cream: '#f6e7cf', ink: '#2a1a12' };
  g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 9; g.strokeStyle = C.ink;
  const sh = (fn, fill, stroke = true) => { g.beginPath(); fn(); g.fillStyle = fill; g.fill(); if (stroke) g.stroke(); };
  // plinth
  sh(() => g.roundRect(70, 560, 372, 60, 10), '#cbbfa8');
  sh(() => g.roundRect(100, 536, 312, 34, 8), '#ddd2bd');
  // tail curl
  sh(() => { g.moveTo(360, 470); g.bezierCurveTo(470, 470, 480, 330, 400, 320); g.bezierCurveTo(440, 360, 420, 420, 370, 420); }, C.mane);
  // body
  sh(() => { g.moveTo(140, 540); g.bezierCurveTo(120, 420, 150, 330, 256, 320); g.bezierCurveTo(362, 330, 392, 420, 372, 540); g.closePath(); }, C.body);
  // chest
  sh(() => g.ellipse(256, 440, 70, 82, 0, 0, 7), '#e48a5a');
  // front legs
  for (const x of [196, 316]) { sh(() => g.roundRect(x - 34, 420, 68, 124, 30), C.body); sh(() => g.ellipse(x, 540, 44, 22, 0, 0, 7), C.body); for (const dx of [-16, 0, 16]) { g.beginPath(); g.moveTo(x + dx, 528); g.lineTo(x + dx, 548); g.stroke(); } }
  // mane (curly)
  for (let i = 0; i < 14; i++) { const a = Math.PI * (.9 + i / 13 * 1.2) + Math.PI; const r = 150; sh(() => g.arc(256 + Math.cos(a) * r, 210 + Math.sin(a) * r * .95, 52, 0, 7), C.mane); }
  for (let i = 0; i < 6; i++) { const x = 150 + i * 42; sh(() => g.arc(x, 330, 34, 0, 7), C.mane); }
  // head
  sh(() => g.ellipse(256, 220, 132, 120, 0, 0, 7), C.body);
  // ears
  for (const s of [-1, 1]) sh(() => { g.moveTo(256 + s * 110, 140); g.lineTo(256 + s * 150, 80); g.lineTo(256 + s * 70, 110); g.closePath(); }, C.dark);
  // brows
  for (const s of [-1, 1]) sh(() => { g.moveTo(256 + s * 22, 160); g.bezierCurveTo(256 + s * 60, 120, 256 + s * 110, 125, 256 + s * 118, 165); g.bezierCurveTo(256 + s * 90, 150, 256 + s * 55, 155, 256 + s * 22, 170); g.closePath(); }, C.dark);
  // eyes
  for (const s of [-1, 1]) { sh(() => g.arc(256 + s * 60, 196, 34, 0, 7), C.cream); sh(() => g.arc(256 + s * 56, 200, 15, 0, 7), C.ink, false); sh(() => g.arc(256 + s * 52, 194, 5, 0, 7), '#fff', false); }
  // nose
  sh(() => g.ellipse(256, 248, 40, 26, 0, 0, 7), C.dark);
  for (const s of [-1, 1]) sh(() => g.arc(256 + s * 16, 250, 7, 0, 7), C.ink, false);
  // cheeks
  for (const s of [-1, 1]) sh(() => g.arc(256 + s * 92, 258, 22, 0, 7), '#e7865a', false);
  // mouth
  if (open) {
    sh(() => { g.moveTo(186, 280); g.bezierCurveTo(206, 340, 306, 340, 326, 280); g.closePath(); }, '#6e1a12');
    sh(() => g.ellipse(256, 318, 30, 12, 0, 0, 7), '#d24a3a', false);
    for (const x of [200, 312]) sh(() => { g.moveTo(x - 10, 282); g.lineTo(x + 10, 282); g.lineTo(x, 306); g.closePath(); }, C.cream);
  } else {
    g.beginPath(); g.moveTo(190, 290); g.bezierCurveTo(220, 304, 292, 304, 322, 290); g.stroke();
    for (const x of [206, 306]) sh(() => { g.moveTo(x - 9, 292); g.lineTo(x + 9, 292); g.lineTo(x, 274); g.closePath(); }, C.cream);
  }
}
