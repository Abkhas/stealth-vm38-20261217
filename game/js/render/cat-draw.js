// Big named cats: body, head, ears, tail, stripes, collar
// bell, eyes looking down the cone. Foreground-large, charm
// first — this is the INKPAW legibility fix.
CELLAR.CAT_FUR = { MISO: '#e8e0d0', BRUNO: '#8a6a4a', PEPPER: '#4a4048' };
CELLAR.drawCat = function (ctx, g) {
  const fur = CELLAR.CAT_FUR[g.name] || '#b09a7a';
  const dark = g.name === 'PEPPER' ? '#2c262e' : '#6e5638';
  ctx.save();
  ctx.translate(g.x, g.y);
  ctx.rotate(g.facing);
  // Tail, curved behind.
  ctx.strokeStyle = fur; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, 6);
  ctx.quadraticCurveTo(-52, 22, -58, -8);
  ctx.stroke();
  ctx.strokeStyle = dark; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(-58, -8); ctx.lineTo(-56, -18); ctx.stroke();
  // Body.
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 25, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = dark; ctx.lineWidth = 3; ctx.stroke();
  // Stripes.
  ctx.strokeStyle = dark; ctx.lineWidth = 4;
  for (const dx of [-16, -4, 8]) {
    ctx.beginPath(); ctx.moveTo(dx, -20); ctx.lineTo(dx + 4, 18); ctx.stroke();
  }
  // Paws.
  ctx.fillStyle = fur;
  for (const p of [[22, -18], [22, 18], [-20, -18], [-20, 18]]) {
    ctx.beginPath(); ctx.ellipse(p[0], p[1], 10, 7, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = 2; ctx.stroke();
  }
  // Head with ears.
  ctx.fillStyle = fur;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(30, s * 12); ctx.lineTo(44, s * 26); ctx.lineTo(50, s * 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e89aa8';
    ctx.beginPath();
    ctx.moveTo(37, s * 13); ctx.lineTo(44, s * 21); ctx.lineTo(47, s * 10);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = fur;
  }
  ctx.beginPath(); ctx.arc(38, 0, 21, 0, 7); ctx.fill();
  ctx.strokeStyle = dark; ctx.lineWidth = 3; ctx.stroke();
  // Eyes + nose + whiskers, looking down-cone.
  ctx.fillStyle = '#1c140c';
  ctx.beginPath(); ctx.arc(48, -8, 3.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(48, 8, 3.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#d96a7c';
  ctx.beginPath(); ctx.arc(58, 0, 3.6, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(28,20,12,.65)'; ctx.lineWidth = 1.6;
  for (const s of [-1, 1]) for (const a of [-0.35, 0, 0.35]) {
    ctx.beginPath(); ctx.moveTo(54, s * 4);
    ctx.lineTo(54 + 24, s * 4 + (s * 10 + a * 22)); ctx.stroke();
  }
  // Collar + bell (the muffler's target).
  ctx.strokeStyle = g.cone; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(26, 0, 17, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath(); ctx.arc(40, 14, 6, 0, 7); ctx.fill();
  ctx.strokeStyle = '#9a6208'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
};
