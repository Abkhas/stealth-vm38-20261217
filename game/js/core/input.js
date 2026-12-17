// Keyboard + click input. One press = one priced decision:
// Q crumb, F muffler, E flour veil, B bank, R retry.
CELLAR.makeInput = function (canvas, onPress, onClick) {
  const keys = {};
  addEventListener('keydown', function (e) {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (!keys[k]) onPress(k);
    keys[k] = true;
  });
  addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; });
  canvas.addEventListener('click', function (e) {
    const r = canvas.getBoundingClientRect();
    onClick((e.clientX - r.left) * 1024 / r.width,
            (e.clientY - r.top) * 640 / r.height);
  });
  return {
    axis: function () {
      return {
        x: (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0),
        y: (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0),
        dash: !!keys.shift, wait: !!keys[' ']
      };
    }
  };
};
