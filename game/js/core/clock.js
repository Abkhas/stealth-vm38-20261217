// Frame clock with a fixed-step accumulator: patrol timing
// and the 3.1 s shade forecast stay honest at any refresh rate.
CELLAR.makeClock = function () {
  return { t: 0, acc: 0, last: 0, step: 1 / 60 };
};
CELLAR.tickClock = function (clock, nowMs, update) {
  if (!clock.last) clock.last = nowMs;
  let frame = Math.min(0.1, (nowMs - clock.last) / 1000);
  clock.last = nowMs;
  clock.acc += frame;
  while (clock.acc >= clock.step) {
    clock.t += clock.step;
    update(clock.step);
    clock.acc -= clock.step;
  }
  return clock.t;
};
CELLAR.fmtTime = function (seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return m + ':' + String(s).padStart(2, '0');
};
