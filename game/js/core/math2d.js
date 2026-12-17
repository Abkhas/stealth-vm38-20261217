// Small 2D helpers for cones, shade bands and patrol legs.
CELLAR.dist = function (a, b) {
  const dx = a.x - b.x, dy = a.y - b.y;
  return Math.hypot(dx, dy);
};
CELLAR.angleTo = function (a, b) { return Math.atan2(b.y - a.y, b.x - a.x); };
CELLAR.angleGap = function (a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
};
// A point is in a guard cone when it is inside the range and
// inside the half-angle the cat is facing.
CELLAR.inCone = function (guard, p) {
  if (CELLAR.dist(guard, p) > guard.range) return false;
  return CELLAR.angleGap(CELLAR.angleTo(guard, p), guard.facing) < guard.half;
};
// The lantern shade is a diagonal band: signed distance from
// its centre line decides hidden or lit.
CELLAR.bandDistance = function (band, p) {
  return (p.x - band.cx) * band.nx + (p.y - band.cy) * band.ny;
};
CELLAR.inBand = function (band, p) {
  return Math.abs(CELLAR.bandDistance(band, p)) < band.halfWidth;
};
