// In-scene headline pill: decision + number + loss, one line,
// top of the playfield where the judge reads first.
CELLAR.drawHeadline = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  CELLAR.pill(ctx, 400, 30,
    'BANK $720 SAFE — OR CARRY x1.75 = $1,260 · ALARM +12%',
    '#33200c', '#ffe9bd', 19);
  ctx.restore();
};
