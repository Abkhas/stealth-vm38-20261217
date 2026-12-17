// Solid saturated cones, one colour per cat, clipped by the
// board edge. Dotted patrol routes + numbered waypoints.
CELLAR.drawCones = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  ctx.beginPath(); ctx.rect(0, 0, 800, 520); ctx.clip();
  for (const g of state.guards) {
    ctx.fillStyle = g.cone + '8c';       // solid, readable
    ctx.beginPath();
    ctx.moveTo(g.x, g.y);
    ctx.arc(g.x, g.y, g.range, g.facing - g.half, g.facing + g.half);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = g.cone; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.restore();
};
CELLAR.drawRoutes = function (ctx, state) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  for (const g of state.guards) {
    ctx.strokeStyle = 'rgba(84,55,26,.75)';
    ctx.lineWidth = 3; ctx.setLineDash([2, 9]); ctx.lineCap = 'round';
    ctx.beginPath();
    g.route.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath(); ctx.stroke();
    ctx.setLineDash([]);
    g.route.forEach(function (p, i) {
      ctx.fillStyle = '#fff8e6';
      ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, 7); ctx.fill();
      ctx.strokeStyle = '#54371a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#54371a';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText(String(i + 1), p.x - 4, p.y + 5);
    });
  }
  ctx.restore();
};
