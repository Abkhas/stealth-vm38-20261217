// Dotted patrol routes with numbered waypoints. Cats walk
// their route, pause, and show a turn timer before turning.
CELLAR.makeGuard = function (kind, route, speed, range) {
  return {
    name: kind.name, habit: kind.habit, cone: kind.cone,
    x: route[0].x, y: route[0].y, route: route, leg: 0,
    facing: 0, speed: speed, range: range, half: 0.62,
    suspicion: 0, state: 'CALM', pause: 0, turnIn: 0,
    remembers: false, peak: 0, lure: null
  };
};
CELLAR.stepGuard = function (g, dt) {
  if (g.pause > 0) { g.pause -= dt; g.turnIn = Math.max(0, g.pause); return; }
  const target = g.lure || g.route[(g.leg + 1) % g.route.length];
  const d = CELLAR.dist(g, target);
  g.facing = CELLAR.angleTo(g, target);
  const step = g.speed * (g.remembers ? 1.18 : 1) * dt;
  if (d < step + 2) {
    g.x = target.x; g.y = target.y;
    if (g.lure) { g.lure = null; g.pause = 4; }
    else { g.leg = (g.leg + 1) % g.route.length; g.pause = 1.4; }
    g.turnIn = g.pause;
  } else {
    g.x += Math.cos(g.facing) * step;
    g.y += Math.sin(g.facing) * step;
    g.turnIn = d / g.speed;
  }
};
// The cover scene routes: three cats, three readable loops.
CELLAR.coverGuards = function (spec) {
  return [
    CELLAR.makeGuard(CELLAR.GUARD_KINDS[0],
      [{ x: 560, y: 150 }, { x: 700, y: 150 }, { x: 700, y: 270 }, { x: 560, y: 270 }],
      spec.guardSpeed, spec.coneRange),
    CELLAR.makeGuard(CELLAR.GUARD_KINDS[1],
      [{ x: 180, y: 420 }, { x: 380, y: 420 }, { x: 380, y: 470 }, { x: 180, y: 470 }],
      spec.guardSpeed * 0.8, spec.coneRange * 1.05),
    CELLAR.makeGuard(CELLAR.GUARD_KINDS[2],
      [{ x: 640, y: 400 }, { x: 740, y: 400 }, { x: 740, y: 470 }, { x: 640, y: 470 }],
      spec.guardSpeed * 1.15, spec.coneRange * 0.95)
  ];
};
