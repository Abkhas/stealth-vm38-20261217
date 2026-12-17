// Codex: 24 cover kinds and 14 cats, each with its rule.
// Press C in game; the title shot carries the counts.
CELLAR.drawCodex = function (ctx, state) {
  ctx.fillStyle = '#2c1e10'; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('CELLAR CODEX — 24 COVER KINDS · 14 CATS', 40, 56);
  CELLAR.COVER_KINDS.forEach(function (k, i) {
    const x = 40 + (i % 3) * 326, y = 84 + Math.floor(i / 3) * 52;
    ctx.fillStyle = '#fff6e0';
    CELLAR.roundRect(ctx, x, y, 312, 44, 8); ctx.fill();
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText((i + 1) + '. ' + k.name, x + 12, y + 20);
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = '#6e5638';
    ctx.fillText(k.rule, x + 12, y + 37);
  });
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(CELLAR.GUARD_KINDS.map(function (g) { return g.name; }).join(' · '), 40, 618);
};
