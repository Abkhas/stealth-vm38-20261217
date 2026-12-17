// Streak: consecutive wheels out multiply the ledger pride,
// never the price — prices stay honest and printed.
CELLAR.streakLine = function (state) {
  return state.streak > 1
    ? 'STREAK x' + state.streak + ' — keep the paws clean'
    : 'STREAK x1 — first wheel of the night';
};
CELLAR.breakStreak = function (state, why) {
  if (state.streak > 1) state.ledger.push('Streak broken: ' + why);
  state.streak = 0;
};
