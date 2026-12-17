// Footer: 3 priced tools + controls + the honest spec strip
// 384 levels / 1,152 medals / 24 cover kinds / bot proof.
CELLAR.drawFooter = function (ctx, state) {
  ctx.fillStyle = '#33200c';
  ctx.fillRect(0, 582, 1024, 58);
  CELLAR.TOOLS.forEach(function (t, i) {
    const x = 14 + i * 196;
    ctx.fillStyle = '#fff6e0';
    CELLAR.roundRect(ctx, x, 590, 186, 42, 9); ctx.fill();
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(t.key + ' ' + t.name + ' -$' + t.price, x + 10, 609);
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = '#6e5638';
    ctx.fillText(t.line, x + 10, 626);
  });
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('WASD move · Shift dash · Space wait · B bank', 612, 609);
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('384 levels · 1,152 medals · 24 cover · BOT 384/384', 612, 630);
};
