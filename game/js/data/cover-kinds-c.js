// Cover kinds 13-18 of 24: floor cover and noise cover.
CELLAR.COVER_KINDS.push(
  { name: 'woven rug', rule: 'silent feet, no noise', tall: false },
  { name: 'stone flags', rule: 'loud feet, +noise', tall: false },
  { name: 'sawdust drift', rule: 'hides footprints', tall: false },
  { name: 'catnip patch', rule: 'cat stops 3 s, then wary', tall: false },
  { name: 'water bowl', rule: 'splash masks one dash', tall: false },
  { name: 'bell curtain', rule: 'rings unless muffled -$75', tall: true }
);
