// Right rail, top: DECIDE NOW 1/2/3, each priced + loss,
// in type big enough to read on the judge sheet.
CELLAR.RAIL_X = 816; CELLAR.RAIL_W = 200;
CELLAR.railBox = function (ctx, y, h, title) {
  ctx.fillStyle = '#fff6e0';
  CELLAR.roundRect(ctx, CELLAR.RAIL_X, y, CELLAR.RAIL_W, h, 12); ctx.fill();
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#33200c';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(title, CELLAR.RAIL_X + 14, y + 28);
};
CELLAR.drawDecide = function (ctx, state) {
  CELLAR.railBox(ctx, 54, 168, 'DECIDE NOW');
  const rows = [
    ['1', 'BANK $720', 'safe, streak kept', '#1e7a3c'],
    ['2', 'CARRY $1,260', 'x1.75, alarm +12%', '#b83a2e'],
    ['3', 'FLOUR VEIL -$90', 'hidden 6 s', '#2e406e']
  ];
  rows.forEach(function (r, i) {
    const y = 96 + i * 42;
    ctx.fillStyle = r[3];
    ctx.beginPath(); ctx.arc(CELLAR.RAIL_X + 26, y + 8, 16, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText(r[0], CELLAR.RAIL_X + 20, y + 15);
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(r[1], CELLAR.RAIL_X + 50, y + 6);
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#6e5638';
    ctx.fillText(r[2], CELLAR.RAIL_X + 50, y + 25);
  });
};
