// Noise: dashing on stone is loud, the woven rug is silent,
// bells ring unless muffled. Noise pulls the nearest cat.
CELLAR.stepNoise = function (state, dt) {
  const onRug = state.hero.x > 238 && state.hero.x < 458 &&
                state.hero.y > 238 && state.hero.y < 334;
  state.noise = state.hero.dashing && state.hero.moving
    ? (onRug ? 18 : 82) : state.hero.moving ? 30 : 4;
  if (state.noise > 60 && state.time > state.muffledUntil) {
    let best = null, bd = 1e9;
    for (const g of state.guards) {
      const d = CELLAR.dist(g, state.hero);
      if (d < bd) { bd = d; best = g; }
    }
    if (best && bd < 260) best.suspicion = Math.min(95, best.suspicion + dt * 20);
  }
};
