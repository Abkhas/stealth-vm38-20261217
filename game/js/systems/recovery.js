// Recovery, not instant fail: SEEN seals the flap 8 s, then
// suspicion cools 78% to 19% in 6 s inside the shade band
// while cats search the last-seen ghost and lose interest.
CELLAR.stepRecovery = function (state, dt) {
  if (state.sealed > 0) {
    state.lastSeen = state.lastSeen || { x: state.hero.x, y: state.hero.y };
    for (const g of state.guards) {
      if (state.hidden) g.suspicion = Math.max(0, g.suspicion - dt * 16);
    }
    if (state.sealed <= dt) {
      state.lastSeen = null;
      state.banner = 'FLAP OPEN — CATS LOST THE SCENT';
    }
  }
};
CELLAR.coolingLine = function (state) {
  const worst = Math.max(...state.guards.map(function (g) { return g.suspicion; }));
  return 'cooling ' + Math.round(worst) + '% and falling in shade';
};
