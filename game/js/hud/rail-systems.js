// Right rail, middle: the 3 systems, named + priced ON the
// cover in large type. Nothing important hides in proof shots.
CELLAR.drawSystems = function (ctx, state) {
  CELLAR.railBox(ctx, 232, 196, '3 SYSTEMS PRICED');
  const rows = [
    ['SHADE FORECAST', 'ghost shows +3.1 s', 'veil -$90 / 6 s'],
    ['BANK vs CARRY', '$720 safe / $1,260', 'alarm +12%, drop=all'],
    ['CATS REMEMBER', 'near miss = +18%', 'patrol speed, pill says']
  ];
  rows.forEach(function (r, i) {
    const y = 282 + i * 52;
    ctx.fillStyle = '#8c2e1e';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(r[0], CELLAR.RAIL_X + 14, y);
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(r[1], CELLAR.RAIL_X + 14, y + 18);
    ctx.font = '15px Georgia, serif';
    ctx.fillStyle = '#6e5638';
    ctx.fillText(r[2], CELLAR.RAIL_X + 14, y + 34);
  });
};
