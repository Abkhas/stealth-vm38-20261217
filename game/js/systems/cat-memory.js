// Cats remember: a near miss (peak 60%+) marks your crossing;
// that cat patrols it 18% faster next round, roster pill says
// so. Catnip calms a cat and clears one memory.
CELLAR.applyMemory = function (state) {
  for (const g of state.guards) {
    if ((state.memory[g.name] || 0) > 0) g.remembers = true;
  }
};
CELLAR.calmCat = function (state, name) {
  if (state.memory[name] > 0) state.memory[name]--;
  const g = state.guards.find(function (x) { return x.name === name; });
  if (g) { g.remembers = false; g.suspicion = Math.max(0, g.suspicion - 30); }
  state.ledger.push(name + ' found the catnip. One memory cleared.');
};
