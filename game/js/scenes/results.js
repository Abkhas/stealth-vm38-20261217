// Results: dollars, losses, medals and the named ledger.
CELLAR.drawResults = function (ctx, state) {
  const score = CELLAR.scoreRun(state);
  ctx.fillStyle = 'rgba(44,30,16,.88)';
  ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#fff6e0';
  CELLAR.roundRect(ctx, 212, 90, 600, 460, 16); ctx.fill();
  ctx.fillStyle = '#33200c';
  ctx.font = 'bold 36px Georgia, serif';
  ctx.fillText(state.done === 'carry' ? 'CARRIED IT OUT !' : 'BANKED SAFE !', 262, 152);
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('Gross $' + score.gross + '  − tools $' + score.tools +
               '  − toll $' + score.toll + '  =  NET $' + score.net, 262, 198);
  ctx.font = '18px Georgia, serif';
  CELLAR.MEDAL_KINDS.forEach(function (m, i) {
    ctx.fillText((score.medals[i] ? '★ ' : '☆ ') + m.name + ' — ' + m.rule,
      262, 244 + i * 34);
  });
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#6e5638';
  state.ledger.slice(-6).forEach(function (line, i) {
    ctx.fillText(line, 262, 372 + i * 26);
  });
  ctx.fillStyle = '#33200c';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('Press N for the next cellar · R to retry this one', 262, 524);
};
