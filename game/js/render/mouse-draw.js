// PIP the mouse, hero-large: grey body, huge pink ears, red
// scarf, long tail, cheese on back when carrying.
CELLAR.drawMouse = function (ctx, state) {
  const h = state.hero;
  ctx.save();
  ctx.translate(h.x, h.y);
  ctx.rotate(h.facing || -0.6);
  // Tail.
  ctx.strokeStyle = '#d98a9a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, 4);
  ctx.quadraticCurveTo(-44, 18, -56, -4);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#9aa3ad';
  ctx.beginPath(); ctx.ellipse(0, 0, 27, 20, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#4c545e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#c8cfd6';
  ctx.beginPath(); ctx.ellipse(4, 4, 17, 12, 0, 0, 7); ctx.fill();
  // Feet.
  ctx.fillStyle = '#d98a9a';
  for (const p of [[16, -15], [16, 15], [-14, -15], [-14, 15]]) {
    ctx.beginPath(); ctx.ellipse(p[0], p[1], 8, 5, 0, 0, 7); ctx.fill();
  }
  // Huge ears.
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#9aa3ad';
    ctx.beginPath(); ctx.arc(16, s * 17, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#4c545e'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#f2b8c6';
    ctx.beginPath(); ctx.arc(16, s * 17, 8, 0, 7); ctx.fill();
  }
  // Head, eye, nose, whiskers.
  ctx.fillStyle = '#aab3bd';
  ctx.beginPath(); ctx.arc(24, 0, 16, 0, 7); ctx.fill();
  ctx.strokeStyle = '#4c545e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#14100c';
  ctx.beginPath(); ctx.arc(31, -6, 3.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(32.4, -7.4, 1.3, 0, 7); ctx.fill();
  ctx.fillStyle = '#e86a8a';
  ctx.beginPath(); ctx.arc(40, 0, 4, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,12,.6)'; ctx.lineWidth = 1.5;
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(36, s * 3); ctx.lineTo(58, s * 12); ctx.stroke();
  }
  // Red scarf: the hero marker at thumbnail size.
  ctx.strokeStyle = '#c73e2e'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(13, 0, 14, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#c73e2e';
  ctx.beginPath();
  ctx.moveTo(4, 12); ctx.lineTo(-14, 26); ctx.lineTo(-4, 30); ctx.lineTo(10, 16);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  if (state.carrying) {
    CELLAR.drawWheel(ctx, h.x - 6, h.y - 34, 21, true);
  }
};
