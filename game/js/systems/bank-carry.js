// BANK vs CARRY, the headline decision: bank $720 safe at
// the mouse hole, or carry x1.75 = $1,260 out the cat flap
// while alarm climbs +12%. Seen while carrying drops it all.
CELLAR.decide = function (state, choice) {
  if (choice === 1 && state.carrying) {
    state.banked += CELLAR.BANK_VALUE;
    state.streak++;
    state.done = 'bank';
    state.ledger.push(CELLAR.ledgerLine('bank', { streak: state.streak }));
    CELLAR.audio.clink();
  }
  if (choice === 2 && state.carrying && state.sealed <= 0) {
    state.alarm = CELLAR.clamp(state.alarm + CELLAR.CARRY_ALARM, 0, 100);
    state.banked += CELLAR.CARRY_VALUE;
    state.streak++;
    state.done = 'carry';
    state.ledger.push(CELLAR.ledgerLine('carry', {}));
    CELLAR.audio.clink();
  }
  if (choice === 3) CELLAR.useTool(state, 2);   // flour veil -$90
};
CELLAR.waitToll = function (state) {
  state.toll += CELLAR.WAIT_TOLL;
  state.ledger.push(CELLAR.ledgerLine('wait', {}));
};
