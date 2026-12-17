// Right rail, bottom: guard roster, name + state + % big,
// plus noise and the wait toll. Few labels, all large.
CELLAR.drawRoster = function (ctx, state) {
  CELLAR.railBox(ctx, 438, 136, 'THE CATS');
  state.guards.forEach(function (g, i) {
    const y = 480 + i * 32;
    ctx.fillStyle = g.cone;
    ctx.beginPath(); ctx.arc(CELLAR.RAIL_X + 22, y - 6, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#33200c';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(g.name + ' ' + Math.round(g.suspicion) + '%', CELLAR.RAIL_X + 40, y);
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillStyle = g.suspicion >= 60 ? '#c73e2e' : '#6e5638';
    ctx.textAlign = 'right';
    ctx.fillText(g.remembers ? 'REMEMBERS' : g.state, CELLAR.RAIL_X + 190, y);
    ctx.textAlign = 'left';
  });
};
