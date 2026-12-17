// Scoring: dollars out minus tool losses minus wait tolls.
// The arithmetic is printed, so a player can audit a run.
CELLAR.scoreRun = function (state) {
  return {
    gross: state.banked,
    tools: state.spent,
    toll: state.toll,
    net: state.banked - state.spent - state.toll,
    medals: CELLAR.medalsFor({
      peak: state.peak, time: state.time, par: state.spec.round.par,
      cheeseOut: !!state.done, streak: state.streak
    })
  };
};
