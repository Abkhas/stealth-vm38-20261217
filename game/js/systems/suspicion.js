// Suspicion % per cat: rises in cone + light, cools in shade.
// 78% is a near miss, 100% is SEEN — never instant fail.
CELLAR.stepSuspicion = function (state, dt) {
  for (const g of state.guards) {
    const seen = CELLAR.canSee(state, g);
    const near = CELLAR.dist(g, state.hero) < 120 && !state.hidden;
    if (seen) g.suspicion += dt * (state.hero.dashing ? 70 : 46);
    else if (near) g.suspicion += dt * 12;
    else g.suspicion -= dt * (state.hidden ? 22 : 9);
    g.suspicion = CELLAR.clamp(g.suspicion, 0, 100);
    g.peak = Math.max(g.peak, g.suspicion);
    g.state = g.suspicion >= 100 ? 'SEEN !'
      : g.suspicion >= 60 ? 'HUNTING ?'
      : g.suspicion >= 25 ? 'WARY ?' : 'CALM';
    if (g.peak >= 60 && !g.remembers) {
      g.remembers = true;
      state.memory[g.name] = (state.memory[g.name] || 0) + 1;
      state.ledger.push(CELLAR.ledgerLine('near',
        { cat: g.name, peak: Math.round(g.peak) }));
      CELLAR.audio.bell();
      state.banner = 'NEAR MISS — ' + g.name + ' ' + Math.round(g.peak) + '% REMEMBERS';
    }
  }
  state.peak = Math.max(state.peak,
    ...state.guards.map(function (g) { return g.suspicion; }));
};
