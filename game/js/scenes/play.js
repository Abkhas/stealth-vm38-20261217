// Play scene: one cellar board, live near-miss state.
// Draw order: floor, shade, routes, cones, props, exits,
// cheese, cats, mouse, labels, headline, rail, header, footer.
CELLAR.newState = function (level, saved) {
  const spec = CELLAR.levelSpec(level);
  const state = {
    level: level, spec: spec, time: 0, clock: 0, scene: 'play',
    hero: { x: 120, y: 300, facing: 0, moving: false, dashing: false },
    guards: CELLAR.coverGuards(spec),
    carrying: false, hidden: false, alarm: 0, sealed: 0,
    peak: 0, noise: 0, banked: (saved && saved.banked) || 0,
    spent: 0, toll: 0, streak: 1, done: null, banner: '',
    veilUntil: -1, muffledUntil: -1, lastSeen: null,
    memory: (saved && saved.memory) || {},
    ledger: (saved && saved.ledger) || [],
    particles: CELLAR.makeParticles(), medals: 0
  };
  CELLAR.applyMemory(state);
  return state;
};
CELLAR.stepPlay = function (state, input, dt) {
  if (state.done) return;
  state.time += dt; state.clock += dt;
  const axis = input.axis();
  const speed = axis.dash ? 196 : 118;
  state.hero.moving = !!(axis.x || axis.y) && !axis.wait;
  state.hero.dashing = axis.dash && state.hero.moving;
  if (state.hero.moving) {
    const len = Math.hypot(axis.x, axis.y) || 1;
    const nx = state.hero.x + axis.x / len * speed * dt;
    const ny = state.hero.y + axis.y / len * speed * dt;
    if (!CELLAR.propBlocks({ x: nx, y: ny })) {
      state.hero.x = CELLAR.clamp(nx, 30, 770);
      state.hero.y = CELLAR.clamp(ny, 84, 492);
    }
    state.hero.facing = Math.atan2(axis.y, axis.x);
  }
  state.hidden = CELLAR.heroHidden(state.spec, state.time,
    state.hero, state.veilUntil, state.time);
  for (const g of state.guards) CELLAR.stepGuard(g, dt);
  CELLAR.stepSuspicion(state, dt);
  CELLAR.stepAlarm(state, dt);
  CELLAR.stepNoise(state, dt);
  CELLAR.stepRecovery(state, dt);
  CELLAR.takeCheese(state);
  if (state.carrying && CELLAR.atExit(state.hero, CELLAR.EXITS.bank)) {
    CELLAR.decide(state, 1);
  }
  if (state.carrying && state.sealed <= 0 &&
      CELLAR.atExit(state.hero, CELLAR.EXITS.carry)) {
    CELLAR.decide(state, 2);
  }
};
CELLAR.drawPlay = function (ctx, state, dt) {
  ctx.fillStyle = '#e9d5a9';
  ctx.fillRect(0, 0, 1024, 640);
  CELLAR.drawFloor(ctx, state);
  CELLAR.drawRoutes(ctx, state);
  CELLAR.drawCones(ctx, state);
  CELLAR.drawShade(ctx, state);
  CELLAR.drawProps(ctx, state);
  CELLAR.drawExits(ctx, state);
  CELLAR.drawCheese(ctx, state);
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  for (const g of state.guards) CELLAR.drawCat(ctx, g);
  CELLAR.drawMouse(ctx, state);
  ctx.restore();
  CELLAR.drawParticles(ctx, state, dt || 0.016);
  CELLAR.drawGuardLabels(ctx, state);
  CELLAR.drawHeroLabel(ctx, state);
  CELLAR.drawHeadline(ctx, state);
  CELLAR.drawBanner(ctx, state);
  CELLAR.drawRail(ctx, state);
  CELLAR.drawHeader(ctx, state);
  CELLAR.drawFooter(ctx, state);
};
