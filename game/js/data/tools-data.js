// Three priced tools, the Hushmill footer pattern: cheap
// lure, mid pick, expensive mask. Prices are losses, printed.
CELLAR.TOOLS = [
  { key: 'Q', name: 'crumb lure', price: 25, line: 'draws one cat 4 s' },
  { key: 'F', name: 'bell muffler', price: 75, line: 'silences bells 10 s' },
  { key: 'E', name: 'flour veil', price: 90, line: 'your own shade 6 s' }
];
// The headline decision, one set of numbers everywhere.
CELLAR.BANK_VALUE = 720;
CELLAR.CARRY_MULT = 1.75;
CELLAR.CARRY_VALUE = 1260;   // 720 x 1.75, alarm +12%
CELLAR.CARRY_ALARM = 12;
CELLAR.WAIT_TOLL = 18;       // waiting is priced too
