// Flour dust, crumb sparkle, shade motes: small life, never
// crossing a cone with dashed ghosts.
CELLAR.makeParticles = function () { return []; };
CELLAR.burst = function (list, x, y, colour, n) {
  for (let i = 0; i < n; i++) {
    list.push({ x: x, y: y, vx: (Math.random() - 0.5) * 90,
                vy: -Math.random() * 70, life: 0.9, colour: colour });
  }
};
CELLAR.drawParticles = function (ctx, state, dt) {
  ctx.save(); ctx.translate(CELLAR.OX, CELLAR.OY);
  state.particles = state.particles.filter(function (p) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt;
    if (p.life <= 0) return false;
    ctx.fillStyle = p.colour;
    ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, 7); ctx.fill();
    return true;
  });
  ctx.restore();
};
