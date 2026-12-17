// Alarm %: carry adds +12%, being seen spikes it, hiding
// cools it. Alarm is a price, not a fail state.
CELLAR.stepAlarm = function (state, dt) {
  const worst = Math.max(...state.guards.map(function (g) { return g.suspicion; }));
  if (worst >= 100 && state.sealed <= 0) {
    state.alarm = CELLAR.clamp(state.alarm + 26, 0, 100);
    state.sealed = 8;
    state.banner = 'SEEN ! CAT FLAP SEALED 8 s — HIDE, COOL 78% TO 19%';
    state.ledger.push(CELLAR.ledgerLine('seen', { cat: state.guards[0].name }));
    CELLAR.audio.alarm();
    if (state.carrying) {
      state.carrying = false;
      state.ledger.push('The wheel dropped. Carry price lost, bank still open.');
    }
  }
  if (state.sealed > 0) state.sealed -= dt;
  if (state.hidden) state.alarm = Math.max(0, state.alarm - dt * 3.2);
};
