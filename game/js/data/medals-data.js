// Three medals per level: unseen, under par, banked-or-carried
// with the streak alive. 384 x 3 = 1,152 medals.
CELLAR.MEDAL_KINDS = [
  { name: 'UNSEEN', rule: 'peak suspicion under 40%' },
  { name: 'UNDER PAR', rule: 'out before the round par' },
  { name: 'FULL PAWS', rule: 'cheese out, streak kept' }
];
CELLAR.medalsFor = function (run) {
  return [
    run.peak < 40,
    run.time < run.par,
    run.cheeseOut && run.streak > 0
  ];
};
