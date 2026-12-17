// Two named exits, two prices: the MOUSE HOLE banks $720
// safe; the CAT FLAP carries x1.75 = $1,260, alarm +12%.
CELLAR.EXITS = {
  bank: { x: 58, y: 470, r: 34, name: 'MOUSE HOLE · BANK $720' },
  carry: { x: 752, y: 196, r: 36, name: 'CAT FLAP · CARRY $1,260' }
};
CELLAR.atExit = function (p, exit) {
  return CELLAR.dist(p, exit) < exit.r;
};
