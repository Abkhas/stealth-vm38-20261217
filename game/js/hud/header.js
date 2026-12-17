// Header: level + cellar left, headline decision centre,
// alarm bar + % + state, big timer, dollars right.
CELLAR.drawHeader = function (ctx, state) {
  ctx.fillStyle = '#33200c';
  ctx.fillRect(0, 0, 1024, 46);
  ctx.fillStyle = '#ffe9bd';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('THE CHEESE CELLAR', 14, 30);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#e8c98f';
  ctx.fillText('Level ' + state.level + '/384 · ' + state.spec.name, 238, 30);
  // Alarm bar.
  ctx.fillStyle = '#5a3d20';
  CELLAR.roundRect(ctx, 560, 12, 170, 22, 8); ctx.fill();
  ctx.fillStyle = state.alarm > 60 ? '#e33b2e' : '#f0a018';
  if (state.alarm > 0) {
    CELLAR.roundRect(ctx, 562, 14, 166 * state.alarm / 100, 18, 7); ctx.fill();
  }
  ctx.fillStyle = '#fff8e6';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.strokeStyle = '#33200c'; ctx.lineWidth = 3;
  ctx.strokeText('ALARM ' + Math.round(state.alarm) + '%', 578, 29);
  ctx.fillText('ALARM ' + Math.round(state.alarm) + '%', 578, 29);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe9bd';
  ctx.fillText(CELLAR.fmtTime(state.clock || state.time), 752, 31);
  ctx.fillStyle = '#ffd23e';
  ctx.fillText('$' + state.banked, 830, 31);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#e8c98f';
  ctx.fillText(state.carrying ? 'CARRYING' : 'STEAL IT', 928, 30);
};
