// Priced tools in play: Q crumb -$25, F muffler -$75,
// E flour veil -$90. Every use is a printed loss in the ledger.
CELLAR.useTool = function (state, index) {
  const tool = CELLAR.TOOLS[index];
  state.spent += tool.price;
  state.ledger.push(CELLAR.ledgerLine('tool',
    { tool: tool.name, price: tool.price }));
  if (index === 0) {
    let best = state.guards[0], bd = 1e9;
    for (const g of state.guards) {
      const d = CELLAR.dist(g, state.hero);
      if (d < bd) { bd = d; best = g; }
    }
    best.lure = { x: state.hero.x + 140, y: state.hero.y - 60 };
    state.banner = 'CRUMB -$25 — ' + best.name + ' TURNS AWAY 4 s';
  }
  if (index === 1) {
    state.muffledUntil = state.time + 10;
    state.banner = 'BELLS MUFFLED -$75 — SILENT 10 s';
  }
  if (index === 2) {
    state.veilUntil = state.time + 6;
    state.banner = 'FLOUR VEIL -$90 — HIDDEN 6 s';
    CELLAR.audio.hush();
  }
};
