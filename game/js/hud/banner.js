// Cause banner: every state change says why, in words —
// near miss, seen, sealed, cooling, tool spent.
CELLAR.drawBanner = function (ctx, state) {
  if (!state.banner) return;
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  CELLAR.pill(ctx, 400, 68, state.banner, '#fff8e6', '#8c2e1e', 17);
  ctx.restore();
};
CELLAR.drawRail = function (ctx, state) {
  ctx.fillStyle = '#e2c491';
  ctx.fillRect(808, 46, 216, 536);
  CELLAR.drawDecide(ctx, state);
  CELLAR.drawSystems(ctx, state);
  CELLAR.drawRoster(ctx, state);
};
