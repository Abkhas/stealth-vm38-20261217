// Cider barrels: round oak bellies, dark hoops, cork tops.
CELLAR.drawBarrels = function (ctx, pr) {
  for (let i = 0; i < 3; i++) {
    const cx = pr.x + 28 + i * 48, cy = pr.y + 36;
    ctx.fillStyle = i === 1 ? '#a06a34' : '#8a5a30';
    ctx.beginPath(); ctx.ellipse(cx, cy, 25, 34, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#4c3012'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#3c3c44'; ctx.lineWidth = 4;
    for (const dy of [-20, 0, 20]) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + dy, 24 - Math.abs(dy) / 6, 7, 0, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    ctx.fillStyle = '#d9b878';
    ctx.beginPath(); ctx.arc(cx, cy - 30, 6, 0, 7); ctx.fill();
  }
};
CELLAR.drawSacks = function (ctx, pr) {
  for (let i = 0; i < 3; i++) {
    const cx = pr.x + 24 + i * 38, cy = pr.y + 38;
    ctx.fillStyle = '#e6dcc4';
    ctx.beginPath(); ctx.ellipse(cx, cy, 21, 27, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#9a8a68'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#b83a2e';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillText('FLOUR', cx - 17, cy + 4);
    ctx.strokeStyle = '#9a8a68';
    ctx.beginPath(); ctx.moveTo(cx - 8, cy - 26); ctx.lineTo(cx + 8, cy - 26); ctx.stroke();
  }
};
