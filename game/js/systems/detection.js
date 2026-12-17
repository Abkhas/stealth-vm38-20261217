// Detection: a cat sees PIP only in its cone, out of shade,
// and not behind tall cover. Shade always wins over cone.
CELLAR.canSee = function (state, guard) {
  if (state.hidden) return false;
  if (!CELLAR.inCone(guard, state.hero)) return false;
  // Tall props between cat and mouse cut the cone.
  for (let i = 1; i < 6; i++) {
    const p = {
      x: CELLAR.lerp(guard.x, state.hero.x, i / 6),
      y: CELLAR.lerp(guard.y, state.hero.y, i / 6)
    };
    if (CELLAR.propBlocks(p)) return false;
  }
  return true;
};
CELLAR.seenBy = function (state) {
  return state.guards.filter(function (g) { return CELLAR.canSee(state, g); });
};
