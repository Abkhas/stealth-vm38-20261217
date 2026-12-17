// The great wheel: golden, holed, glowing, $-tag attached.
// Stacks beside it prove this is a cheese vault at a glance.
CELLAR.drawWheel = function (ctx, cx, cy, r, glow) {
  if (glow) {
    ctx.fillStyle = 'rgba(255,197,46,.35)';
    ctx.beginPath(); ctx.arc(cx, cy, r + 16, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#f6b92e';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.strokeStyle = '#9a6208'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#e09a14';
  const holes = [[-0.4, -0.3, 0.2], [0.35, -0.45, 0.16], [0.1, 0.25, 0.24],
                 [-0.45, 0.4, 0.15], [0.55, 0.35, 0.13], [-0.05, -0.65, 0.12]];
  for (const h of holes) {
    ctx.beginPath();
    ctx.arc(cx + h[0] * r, cy + h[1] * r, h[2] * r, 0, 7);
    ctx.fill();
  }
  // Cut wedge.
  ctx.fillStyle = '#ffe1a0';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r - 3, -0.5, 0.15);
  ctx.closePath(); ctx.fill();
};
CELLAR.drawCheeseStack = function (ctx, pr) {
  CELLAR.drawWheel(ctx, pr.x + 30, pr.y + 40, 27, false);
  CELLAR.drawWheel(ctx, pr.x + 74, pr.y + 40, 27, false);
  CELLAR.drawWheel(ctx, pr.x + 52, pr.y + 16, 24, false);
};
CELLAR.drawCheese = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  if (!state.carrying) {
    CELLAR.drawWheel(ctx, CELLAR.CHEESE.x, CELLAR.CHEESE.y, CELLAR.CHEESE.r, true);
    CELLAR.pill(ctx, CELLAR.CHEESE.x, CELLAR.CHEESE.y - 58,
      'STEAL: GREAT WHEEL $720', '#7a4d00', '#ffe9a8', 16);
  }
  ctx.restore();
};
