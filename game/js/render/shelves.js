// Jam and pickle shelves: wooden boards, rows of coloured
// jars with lids. Concrete pantry, not abstract blocks.
CELLAR.drawShelf = function (ctx, pr) {
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(pr.x, pr.y, pr.w, pr.h);
  ctx.strokeStyle = '#54371a'; ctx.lineWidth = 3;
  ctx.strokeRect(pr.x, pr.y, pr.w, pr.h);
  const jarCols = ['#c73e2e', '#e8862e', '#7da23c', '#b83a8c', '#d9a41c', '#5e8c4a'];
  for (let row = 0; row < 2; row++) {
    const y = pr.y + 8 + row * 26;
    ctx.fillStyle = '#6e4522';
    ctx.fillRect(pr.x + 4, y + 19, pr.w - 8, 5);
    for (let i = 0; i < 7; i++) {
      const x = pr.x + 10 + i * ((pr.w - 20) / 7);
      ctx.fillStyle = jarCols[(i + row * 3) % jarCols.length];
      CELLAR.roundRect(ctx, x, y, 16, 20, 4); ctx.fill();
      ctx.fillStyle = '#f3e2c2';
      ctx.fillRect(x + 2, y - 3, 12, 5);
    }
  }
};
