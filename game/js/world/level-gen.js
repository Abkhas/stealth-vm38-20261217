// Level generation: 48 cellars x 8 lantern turns = 384.
// Later turns swing the lantern faster and add a cat habit,
// but the shade always opens a patient crossing window.
CELLAR.levelSpec = function (level) {
  const cellar = Math.floor((level - 1) / CELLAR.TURNS);
  const turn = (level - 1) % CELLAR.TURNS;
  const rand = CELLAR.rng(1000 + level * 7919);
  return {
    level: level,
    cellar: cellar,
    turn: turn,
    name: CELLAR.CELLAR_NAMES[cellar % 48],
    round: CELLAR.ROUNDS[Math.min(6, Math.floor(cellar / 7))],
    shadePeriod: 16 - turn * 0.7,          // seconds per swing
    shadeWidth: 168 - turn * 4,            // broad safe band
    guardSpeed: 34 + turn * 3 + rand() * 6,
    coneRange: 210 + turn * 6,
    cheeseValue: CELLAR.BANK_VALUE,
    seed: 1000 + level * 7919
  };
};
CELLAR.campaignCounts = function () {
  let levels = 0, medals = 0;
  for (let c = 0; c < CELLAR.CELLARS; c++) {
    for (let t = 0; t < CELLAR.TURNS; t++) { levels++; medals += 3; }
  }
  return {
    levels: levels, medals: medals,
    coverKinds: CELLAR.COVER_KINDS.length,
    guardKinds: CELLAR.GUARD_KINDS.length,
    rounds: CELLAR.ROUNDS.length, cellars: CELLAR.CELLARS
  };
};
