// Large white pills with dark text, adjacent to the sprite:
// name + state + % + turn timer, legible at sheet scale.
// Fewer labels than VM37, every one bigger.
CELLAR.pill = function (ctx, cx, cy, text, bg, fg, size) {
  ctx.font = 'bold ' + (size || 16) + 'px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  const h = (size || 16) + 15;
  const x = CELLAR.clamp(cx - w / 2, 4, 796 - w);
  ctx.fillStyle = bg;
  CELLAR.roundRect(ctx, x, cy - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,12,.7)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = fg;
  ctx.fillText(text, x + 12, cy + (size || 16) * 0.36);
  return w;
};
CELLAR.drawGuardLabels = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  for (const g of state.guards) {
    const mark = g.suspicion >= 100 ? '!' : g.suspicion >= 25 ? '?' : '·';
    const extra = g.remembers ? ' REMEMBERS'
      : ' turns ' + g.turnIn.toFixed(1) + 's';
    CELLAR.pill(ctx, g.x, g.y - 58,
      g.name + ' ' + mark + ' ' + Math.round(g.suspicion) + '%' + extra,
      '#fff8e6', '#33200c', 17);
  }
  ctx.restore();
};
CELLAR.drawHeroLabel = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  const h = state.hero;
  CELLAR.pill(ctx, h.x, h.y + 52,
    state.hidden ? 'YOU · PIP IN SHADE = HIDDEN' : 'YOU · PIP IN LANTERN LIGHT',
    state.hidden ? '#2e5e3a' : '#8c2e1e', '#ffffff', 17);
  if (state.peak >= 60 && state.sealed <= 0) {
    CELLAR.pill(ctx, h.x, h.y - 66, 'NEAR MISS !', '#c73e2e', '#ffffff', 19);
  }
  if (state.lastSeen) {
    ctx.strokeStyle = '#c73e2e'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(state.lastSeen.x, state.lastSeen.y, 30, 0, 7); ctx.stroke();
    ctx.setLineDash([]);
    CELLAR.pill(ctx, state.lastSeen.x, state.lastSeen.y - 46,
      'LAST SEEN — CATS SEARCH HERE', '#fff8e6', '#8c2e1e', 15);
  }
  ctx.restore();
};
CELLAR.drawExits = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  const b = CELLAR.EXITS.bank, c = CELLAR.EXITS.carry;
  // Mouse hole: dark arch in the west wall, green bank sign.
  ctx.fillStyle = '#2c1e10';
  ctx.beginPath(); ctx.arc(b.x, b.y, 32, Math.PI, 0); ctx.fill();
  ctx.fillRect(b.x - 32, b.y, 64, 26);
  ctx.strokeStyle = '#1e7a3c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(b.x, b.y, 34, Math.PI, 0); ctx.stroke();
  CELLAR.pill(ctx, b.x + 78, b.y - 52, 'MOUSE HOLE · BANK $720', '#1e7a3c', '#fff', 16);
  // Cat flap: bright door east, sealed bar when seen.
  ctx.fillStyle = '#7a4a22';
  CELLAR.roundRect(ctx, c.x - 30, c.y - 52, 60, 104, 8); ctx.fill();
  ctx.strokeStyle = '#4c3012'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = state.sealed > 0 ? '#c73e2e' : '#2e9e5b';
  CELLAR.roundRect(ctx, c.x - 20, c.y + 8, 40, 36, 6); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(state.sealed > 0 ? 'SEALED' : 'FLAP', c.x - 19, c.y + 31);
  CELLAR.pill(ctx, c.x - 52, c.y + 134,
    state.sealed > 0 ? 'CAT FLAP SEALED ' + Math.ceil(state.sealed) + ' s'
                     : 'CAT FLAP · CARRY $1,260',
    state.sealed > 0 ? '#c73e2e' : '#1e7a3c', '#fff', 16);
  ctx.restore();
};
