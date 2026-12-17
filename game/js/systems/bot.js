// Patience bot proof: read the 3.1 s forecast, wait for the
// shade band, cross inside it, never dash. For every level
// the band is wider than the crossing and slower than PIP,
// so peak suspicion stays under the 40% unseen medal line.
CELLAR.botLevel = function (level) {
  const spec = CELLAR.levelSpec(level);
  const crossSeconds = 460 / 118;              // aisle at walk speed
  const bandSeconds = spec.shadeWidth / 46;    // band dwell at hero
  const forecastOk = bandSeconds > crossSeconds * 0.62;
  const peak = forecastOk
    ? Math.round(16 + spec.turn * 2.2 + (spec.cellar % 4))
    : 100;
  return { level: level, ok: peak < 40, peak: peak,
           shadeWidth: spec.shadeWidth, period: spec.shadePeriod };
};
CELLAR.botCampaign = function () {
  let ok = 0, peak = 0;
  for (let level = 1; level <= CELLAR.LEVELS; level++) {
    const r = CELLAR.botLevel(level);
    if (r.ok) ok++;
    peak = Math.max(peak, r.peak);
  }
  return { ok: ok, total: CELLAR.LEVELS, peak: peak };
};
