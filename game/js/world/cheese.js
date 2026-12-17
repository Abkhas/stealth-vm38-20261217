// The steal object: one great golden wheel, 72 px, glowing,
// $-tag attached, clear of every cone edge on the cover.
CELLAR.CHEESE = { x: 612, y: 256, r: 36, value: 720 };
CELLAR.takeCheese = function (state) {
  if (!state.carrying && CELLAR.dist(state.hero, CELLAR.CHEESE) < 52) {
    state.carrying = true;
    state.ledger.push('PIP has the wheel. BANK $720 or CARRY $1,260?');
    return true;
  }
  return false;
};
