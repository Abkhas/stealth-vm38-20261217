// Deterministic RNG: every one of the 384 cellars is seeded,
// so the patience bot and the player walk the same boards.
window.CELLAR = window.CELLAR || {};
CELLAR.rng = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
};
CELLAR.pick = function (rand, list) {
  return list[Math.floor(rand() * list.length) % list.length];
};
CELLAR.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
CELLAR.lerp = function (a, b, t) { return a + (b - a) * t; };
