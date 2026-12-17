// The lantern shade: one broad blue-grey band, forecast
// ghost bracket where it lands in 3.1 s. No dashed line ever
// crosses a cone; the ghost is a labelled bracket, not a blob.
CELLAR.drawBand = function (ctx, band, fill, stroke) {
  const tx = -band.ny, ty = band.nx;    // along-band direction
  const L = 620, hw = band.halfWidth;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(band.cx + tx * L - band.nx * hw, band.cy + ty * L - band.ny * hw);
  ctx.lineTo(band.cx - tx * L - band.nx * hw, band.cy - ty * L - band.ny * hw);
  ctx.lineTo(band.cx - tx * L + band.nx * hw, band.cy - ty * L + band.ny * hw);
  ctx.lineTo(band.cx + tx * L + band.nx * hw, band.cy + ty * L + band.ny * hw);
  ctx.closePath(); ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
};
CELLAR.drawShade = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  ctx.beginPath(); ctx.rect(0, 0, 800, 520); ctx.clip();
  const now = CELLAR.shadeAt(state.spec, state.time);
  const soon = CELLAR.shadeForecast(state.spec, state.time);
  CELLAR.drawBand(ctx, soon, 'rgba(70,90,140,.10)', 'rgba(46,64,110,.9)');
  CELLAR.drawBand(ctx, now, 'rgba(52,72,122,.40)', 'rgba(36,52,96,.95)');
  ctx.restore();
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  if (!state.banner) CELLAR.pill(ctx, 196, 68, 'SHADE HERE IN 3.1 s', '#2e406e', '#dbe7ff', 16);
  CELLAR.pill(ctx, 196, 502, 'LANTERN SHADE = HIDDEN', '#2e406e', '#dbe7ff', 16);
  ctx.restore();
};
