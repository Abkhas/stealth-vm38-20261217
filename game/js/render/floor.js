// Warm stone floor with named rooms. Bright floor, dark
// outlines: cats, cones, shade and exit separate at a glance.
CELLAR.OX = 8; CELLAR.OY = 54;   // playfield origin, 800x520
CELLAR.drawFloor = function (ctx, state) {
  ctx.save();
  ctx.translate(CELLAR.OX, CELLAR.OY);
  ctx.fillStyle = '#e9d5a9';
  ctx.fillRect(0, 0, 800, 520);
  for (const r of CELLAR.ROOMS) {
    ctx.fillStyle = r.tint;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = 'rgba(107,74,42,.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
  }
  // Stone flags.
  ctx.strokeStyle = 'rgba(140,105,60,.28)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 800; x += 66) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 520); ctx.stroke();
  }
  for (let y = 0; y <= 520; y += 65) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(800, y); ctx.stroke();
  }
  // Room plates, large and plain.
  ctx.font = 'bold 17px Georgia, serif';
  for (const r of CELLAR.ROOMS) {
    const w = ctx.measureText(r.name).width + 22;
    ctx.fillStyle = '#5a3d20';
    CELLAR.roundRect(ctx, r.x + 8, r.y + 8, w, 27, 7); ctx.fill();
    ctx.fillStyle = '#ffe9bd';
    ctx.fillText(r.name, r.x + 19, r.y + 28);
  }
  // Lantern at top centre, source of the swinging shade.
  ctx.strokeStyle = '#5a3d20'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(400, 0); ctx.lineTo(400, 26); ctx.stroke();
  ctx.fillStyle = '#ffb52e';
  ctx.beginPath(); ctx.arc(400, 40, 15, 0, 7); ctx.fill();
  ctx.strokeStyle = '#7a5210'; ctx.stroke();
  ctx.fillStyle = '#5a3d20';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('LANTERN', 426, 45);
  ctx.restore();
};
CELLAR.roundRect = function (ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};
