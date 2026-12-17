// Concrete cellar props, big enough to read at sheet scale:
// cheese stacks, barrels, jam shelves, crates, flour sacks.
CELLAR.PROPS = [
  { kind: 'shelf', x: 30, y: 104, w: 170, h: 54, label: 'JAM SHELF' },
  { kind: 'shelf', x: 30, y: 172, w: 170, h: 54, label: 'PICKLE WALL' },
  { kind: 'crates', x: 252, y: 96, w: 120, h: 84, label: 'APPLE CRATES' },
  { kind: 'cheesestack', x: 496, y: 108, w: 96, h: 68, label: 'WHEEL STACK' },
  { kind: 'barrels', x: 88, y: 378, w: 150, h: 70, label: 'CIDER BARRELS' },
  { kind: 'sacks', x: 338, y: 352, w: 116, h: 62, label: 'FLOUR SACKS' },
  { kind: 'crates', x: 496, y: 352, w: 104, h: 66, label: 'POTATO CRATES' },
  { kind: 'rug', x: 226, y: 232, w: 196, h: 86, label: 'WOVEN RUG · SILENT' }
];
CELLAR.propBlocks = function (p) {
  return CELLAR.PROPS.some(function (pr) {
    return pr.kind !== 'rug' && p.x > pr.x && p.x < pr.x + pr.w &&
           p.y > pr.y && p.y < pr.y + pr.h;
  });
};
