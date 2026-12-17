// Synthesized sound, no files: cat purr, near-miss bell,
// flour hush, bank clink. Every sound also gets an on-screen
// label, so silent play loses nothing.
CELLAR.audio = (function () {
  let ctx = null;
  function tone(freq, dur, type, gain) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(gain || 0.06, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      o.connect(g).connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) { /* silent play is supported */ }
  }
  return {
    bell: function () { tone(1568, 0.35, 'triangle', 0.08); },
    hush: function () { tone(320, 0.5, 'sine', 0.04); },
    clink: function () { tone(2093, 0.18, 'square', 0.03); tone(2637, 0.24, 'square', 0.02); },
    purr: function () { tone(82, 0.7, 'sawtooth', 0.025); },
    alarm: function () { tone(880, 0.3, 'square', 0.05); tone(660, 0.3, 'square', 0.05); }
  };
})();
