// Apple and potato crates: slatted wood, round produce on top.
CELLAR.drawCrates = function (ctx, pr) {
  ctx.fillStyle = '#b07c40';
  ctx.fillRect(pr.x, pr.y + 18, pr.w, pr.h - 18);
  ctx.strokeStyle = '#65421c'; ctx.lineWidth = 3;
  ctx.strokeRect(pr.x, pr.y + 18, pr.w, pr.h - 18);
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(pr.x, pr.y + 18 + i * (pr.h - 18) / 4);
    ctx.lineTo(pr.x + pr.w, pr.y + 18 + i * (pr.h - 18) / 4);
    ctx.stroke();
  }
  const cols = ['#c73e2e', '#d9a41c', '#7da23c', '#c73e2e', '#e8862e', '#7da23c'];
  for (let i = 0; i < 6; i++) {
    const cx = pr.x + 16 + i * (pr.w - 32) / 5;
    ctx.fillStyle = cols[i];
    ctx.beginPath(); ctx.arc(cx, pr.y + 14, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#54371a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = '#4a6b2a';
    ctx.beginPath(); ctx.moveTo(cx, pr.y + 2); ctx.lineTo(cx + 6, pr.y - 5); ctx.stroke();
  }
};
CELLAR.drawRug = function (ctx, pr) {
  ctx.fillStyle = '#9c3b34';
  CELLAR.roundRect(ctx, pr.x, pr.y, pr.w, pr.h, 12); ctx.fill();
  ctx.strokeStyle = '#f3d9a4'; ctx.lineWidth = 4;
  CELLAR.roundRect(ctx, pr.x + 9, pr.y + 9, pr.w - 18, pr.h - 18, 9); ctx.stroke();
  ctx.strokeStyle = 'rgba(243,217,164,.6)'; ctx.lineWidth = 2;
  CELLAR.roundRect(ctx, pr.x + 20, pr.y + 20, pr.w - 40, pr.h - 40, 7); ctx.stroke();
};
CELLAR.drawProps = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  for (const pr of CELLAR.PROPS) {
    if (pr.kind === 'shelf') CELLAR.drawShelf(ctx, pr);
    else if (pr.kind === 'barrels') CELLAR.drawBarrels(ctx, pr);
    else if (pr.kind === 'sacks') CELLAR.drawSacks(ctx, pr);
    else if (pr.kind === 'crates') CELLAR.drawCrates(ctx, pr);
    else if (pr.kind === 'rug') CELLAR.drawRug(ctx, pr);
    else if (pr.kind === 'cheesestack') CELLAR.drawCheeseStack(ctx, pr);
    ctx.font = 'bold 12px Georgia, serif';
    const w = ctx.measureText(pr.label).width + 14;
    ctx.fillStyle = 'rgba(255,248,230,.92)';
    CELLAR.roundRect(ctx, pr.x + pr.w / 2 - w / 2, pr.y + pr.h - 8, w, 19, 6); ctx.fill();
    ctx.fillStyle = '#54371a';
    ctx.fillText(pr.label, pr.x + pr.w / 2 - w / 2 + 7, pr.y + pr.h + 6);
  }
  ctx.restore();
};
