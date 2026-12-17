// Named rooms inside one cellar board, plate labels in-world:
// PANTRY shelves west, CHEESE VAULT east, BARREL ROW south.
CELLAR.ROOMS = [
  { name: 'PANTRY', x: 14, y: 64, w: 210, h: 250, tint: '#e2c491' },
  { name: 'CHEESE VAULT', x: 470, y: 64, w: 316, h: 250, tint: '#ecd9a8' },
  { name: 'BARREL ROW', x: 14, y: 330, w: 430, h: 176, tint: '#dfc08a' },
  { name: 'CAT FLAP HALL', x: 470, y: 330, w: 316, h: 176, tint: '#e7cf9e' }
];
CELLAR.roomAt = function (p) {
  for (const r of CELLAR.ROOMS) {
    if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) return r.name;
  }
  return 'CELLAR AISLE';
};
