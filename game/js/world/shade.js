// The swinging lantern throws one broad band of shade across
// the cellar. Inside it PIP is hidden; the forecast ghost
// prints where the band will be in 3.1 s, before it moves.
CELLAR.FORECAST_S = 3.1;
CELLAR.shadeAt = function (spec, t) {
  const phase = (t / spec.shadePeriod) * Math.PI * 2;
  const swing = Math.sin(phase);
  return {
    cx: 400 + swing * 190, cy: 292,
    nx: 0.86, ny: 0.51,               // band normal, diagonal
    halfWidth: spec.shadeWidth / 2 + 22,
    swing: swing
  };
};
CELLAR.shadeForecast = function (spec, t) {
  return CELLAR.shadeAt(spec, t + CELLAR.FORECAST_S);
};
CELLAR.heroHidden = function (spec, t, p, veilUntil, now) {
  if (now < veilUntil) return true;
  return CELLAR.inBand(CELLAR.shadeAt(spec, t), p);
};
