// The named ledger: every bank, carry, near miss and cat
// memory is written down with names and numbers, not icons.
CELLAR.ledgerLine = function (kind, data) {
  if (kind === 'bank') return 'PIP banked the wheel: $720 safe, streak x' + data.streak;
  if (kind === 'carry') return 'PIP carried it out the cat flap: $1,260, alarm +12%';
  if (kind === 'near') return data.cat + ' peaked ' + data.peak + '% — remembers this crossing';
  if (kind === 'seen') return 'SEEN by ' + data.cat + ' — flap sealed 8 s, hide and cool down';
  if (kind === 'tool') return data.tool + ' used: -$' + data.price;
  return 'PIP waited in the shade. Toll -$18 and counting.';
};
