// Cover kinds 1-6 of 24: tall cellar furniture that cuts a
// cat cone. Each kind names its hiding rule in plain words.
CELLAR.COVER_KINDS = CELLAR.COVER_KINDS || [];
CELLAR.COVER_KINDS.push(
  { name: 'cheese wheel stack', rule: 'blocks cone, climbable', tall: true },
  { name: 'oak barrel', rule: 'blocks cone, rolls a lure', tall: true },
  { name: 'jam shelf', rule: 'blocks cone, jars rattle', tall: true },
  { name: 'flour sack', rule: 'soft cover, dust veil +2 s', tall: false },
  { name: 'apple crate', rule: 'blocks cone, apples spill loud', tall: true },
  { name: 'potato bin', rule: 'low cover, crouch to hide', tall: false }
);
