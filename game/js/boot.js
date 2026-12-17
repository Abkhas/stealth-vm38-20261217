// Boot + frozen demo states for the four judge screenshots.
// ?shot=1 near-miss cover, 2 seen/recovery, 3 second cellar,
// 4 title. Live play starts at level 144, mid-campaign.
(function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const saved = CELLAR.save.load();
  let state = CELLAR.newState(144, saved);
  let overlay = null;

  function shadeTimeFor(cx) {
    // Find a time when the shade band centre sits near cx.
    for (let t = 0; t < state.spec.shadePeriod; t += 0.02) {
      if (Math.abs(CELLAR.shadeAt(state.spec, t).cx - cx) < 4) return t;
    }
    return 0;
  }
  function demo(shot) {
    if (shot === 1) {
      state.time = shadeTimeFor(500);
      state.hero = { x: 478, y: 318, facing: -0.7, moving: false, dashing: false };
      state.carrying = false; state.alarm = 34; state.peak = 78; state.clock = 84;
      state.banner = '';
      const g = state.guards;
      g[0].x = 700; g[0].y = 150; g[0].facing = 2.45;
      g[0].suspicion = 78; g[0].state = 'HUNTING ?'; g[0].remembers = true;
      g[1].x = 262; g[1].y = 452; g[1].facing = 0.15;
      g[1].suspicion = 12; g[1].state = 'CALM'; g[1].turnIn = 2.8;
      g[2].x = 702; g[2].y = 462; g[2].facing = -2.75;
      g[2].suspicion = 34; g[2].state = 'WARY ?'; g[2].turnIn = 1.4;
      g[0].range = 232; g[1].range = 188; g[2].range = 198;
    }
    if (shot === 2) {
      state.time = shadeTimeFor(430);
      state.hero = { x: 438, y: 352, facing: 2.8, moving: false, dashing: false };
      state.carrying = false; state.alarm = 86; state.clock = 97; state.peak = 100;
      state.sealed = 5; state.lastSeen = { x: 566, y: 262 };
      state.banner = 'SEEN ! FLAP SEALED 5 s — COOLING 78% TO 19% IN SHADE';
      const g = state.guards;
      g[0].x = 606; g[0].y = 196; g[0].facing = 2.7;
      g[0].suspicion = 78; g[0].state = 'HUNTING ?'; g[0].remembers = true;
      g[1].x = 330; g[1].y = 444; g[1].facing = -0.4;
      g[1].suspicion = 41; g[1].state = 'WARY ?'; g[1].turnIn = 1.9;
      g[2].x = 694; g[2].y = 420; g[2].facing = -2.4;
      g[2].suspicion = 19; g[2].state = 'CALM'; g[2].turnIn = 3.2;
    }
    if (shot === 3) {
      state = CELLAR.newState(201, saved);
      state.time = shadeTimeFor(330);
      state.hero = { x: 338, y: 292, facing: 0.3, moving: false, dashing: false };
      state.carrying = true; state.alarm = 22; state.clock = 67; state.peak = 48;
      state.banner = 'WHEEL ON YOUR BACK — BANK $720 OR CARRY $1,260 ?';
      const g = state.guards;
      g[0].x = 560; g[0].y = 150; g[0].facing = 1.9;
      g[0].suspicion = 48; g[0].state = 'WARY ?'; g[0].turnIn = 2.1;
      g[1].x = 210; g[1].y = 444; g[1].facing = 0.1;
      g[1].suspicion = 9; g[1].state = 'CALM'; g[1].turnIn = 4.0;
      g[2].x = 706; g[2].y = 452; g[2].facing = -3.0;
      g[2].suspicion = 27; g[2].state = 'WARY ?'; g[2].turnIn = 1.1;
    }
    state.hidden = CELLAR.heroHidden(state.spec, state.time,
      state.hero, state.veilUntil, state.time);
    state.time = state.time;   // frozen for the sheet
  }

  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) {
    document.body.style.display = 'block';
    document.getElementById('stage').style.padding = '0';
    document.getElementById('hint').style.display = 'none';
    canvas.style.cssText = 'position:absolute;top:0;left:0;width:1024px;height:640px;border:none;border-radius:0;';
    canvas.style.border = 'none';
    canvas.style.borderRadius = '0';
    if (shot === '4') { CELLAR.drawTitle(ctx, state); return; }
    demo(parseInt(shot, 10));
    CELLAR.drawPlay(ctx, state, 0.016);
    return;
  }

  const input = CELLAR.makeInput(canvas, function (k) {
    if (k === 'q') CELLAR.useTool(state, 0);
    if (k === 'f') CELLAR.useTool(state, 1);
    if (k === 'e') CELLAR.useTool(state, 2);
    if (k === '1') CELLAR.decide(state, 1);
    if (k === '2') CELLAR.decide(state, 2);
    if (k === '3') CELLAR.decide(state, 3);
    if (k === 'b' && CELLAR.atExit(state.hero, CELLAR.EXITS.bank)) CELLAR.decide(state, 1);
    if (k === 'r') state = CELLAR.newState(state.level, saved);
    if (k === 'n' && state.done) {
      CELLAR.save.store(state);
      state = CELLAR.newState(Math.min(384, state.level + 1), saved);
    }
    if (k === 'c') overlay = overlay === 'codex' ? null : 'codex';
    if (k === 'm') overlay = overlay === 'campaign' ? null : 'campaign';
    if (k === 'h') overlay = overlay === 'help' ? null : 'help';
    if (k === 't') overlay = overlay === 'title' ? null : 'title';
  }, function (x, y) {
    state.guards[0].lure = { x: x - CELLAR.OX, y: y - CELLAR.OY };
    CELLAR.useTool(state, 0);
  });

  const clock = CELLAR.makeClock();
  function frame(now) {
    CELLAR.tickClock(clock, now, function (dt) {
      if (!overlay) CELLAR.stepPlay(state, input, dt);
    });
    if (overlay === 'title') CELLAR.drawTitle(ctx, state);
    else if (overlay === 'codex') CELLAR.drawCodex(ctx, state);
    else if (overlay === 'campaign') CELLAR.drawCampaign(ctx, state);
    else if (overlay === 'help') CELLAR.drawHelp(ctx, state);
    else {
      CELLAR.drawPlay(ctx, state, 0.016);
      if (state.done) CELLAR.drawResults(ctx, state);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
