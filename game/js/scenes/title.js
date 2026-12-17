// Title / campaign shot: giant serif title, three-verb
// tagline, seven named rounds, counts line with real numbers.
CELLAR.drawTitle = function (ctx, state) {
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(24, 24, 976, 592);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 976, 592);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('THE CHEESE CELLAR', 512, 108);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = '#ffd23e';
  ctx.fillText('STEAL THE WHEEL · RIDE THE SHADE · BANK OR CARRY', 512, 148);
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#f3e2c2';
  ctx.fillText('PIP the mouse vs MISO, BRUNO and PEPPER — three cats who remember.', 512, 182);
  // Hero and cats, large, either side of the wheel.
  ctx.save(); ctx.translate(300, 268); ctx.scale(1.5, 1.5);
  CELLAR.drawMouse(ctx, { hero: { x: 0, y: 0, facing: 0.2 }, carrying: false });
  ctx.restore();
  CELLAR.drawWheel(ctx, 512, 268, 52, true);
  ctx.save(); ctx.translate(724, 268); ctx.scale(1.5, 1.5);
  CELLAR.drawCat(ctx, { name: 'MISO', x: 0, y: 0, facing: Math.PI, cone: '#e33b2e' });
  ctx.restore();
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('YOU · PIP', 300, 348);
  ctx.fillText('GREAT WHEEL $720', 512, 348);
  ctx.fillText('MISO REMEMBERS', 724, 348);
  // Seven rounds panel.
  ctx.textAlign = 'left';
  CELLAR.ROUNDS.forEach(function (r, i) {
    const x = 70 + (i % 4) * 232, y = 392 + Math.floor(i / 4) * 78;
    ctx.fillStyle = '#fff6e0';
    CELLAR.roundRect(ctx, x, y, 218, 64, 10); ctx.fill();
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText(r.name, x + 12, y + 24);
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#6e5638';
    ctx.fillText(r.rule, x + 12, y + 44);
    ctx.fillText('par ' + CELLAR.fmtTime(r.par), x + 12, y + 59);
  });
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('384 levels (48 cellars x 8 lantern turns) · 1,152 medals · 24 cover kinds · 14 cats', 512, 578);
  ctx.fillStyle = '#f3e2c2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('WASD move · Shift dash · Q crumb -$25 · F muffler -$75 · E flour veil -$90 · B bank $720 · carry $1,260', 512, 604);
  ctx.textAlign = 'left';
};
