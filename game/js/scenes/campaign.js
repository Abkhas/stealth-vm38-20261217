// Campaign map: 48 cellars, 8 lantern turns each. Press M.
CELLAR.drawCampaign = function (ctx, state) {
  ctx.fillStyle = '#2c1e10'; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('48 CELLARS x 8 LANTERN TURNS = 384 LEVELS', 40, 56);
  CELLAR.CELLAR_NAMES.forEach(function (name, i) {
    const x = 40 + (i % 4) * 242, y = 84 + Math.floor(i / 4) * 42;
    const done = (i + 1) * 8 < state.level;
    ctx.fillStyle = done ? '#2e5e3a' : '#fff6e0';
    CELLAR.roundRect(ctx, x, y, 230, 34, 8); ctx.fill();
    ctx.fillStyle = done ? '#fff' : '#33200c';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText((i + 1) + '. ' + name, x + 10, y + 22);
  });
};
