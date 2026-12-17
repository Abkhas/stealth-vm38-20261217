// Local save: medals, banked dollars, cat memories and the
// named ledger survive a reload. Nothing leaves the browser.
CELLAR.save = {
  load: function () {
    try {
      return JSON.parse(localStorage.getItem('cheese-cellar') || '{}');
    } catch (e) { return {}; }
  },
  store: function (state) {
    try {
      localStorage.setItem('cheese-cellar', JSON.stringify({
        level: state.level, banked: state.banked, medals: state.medals,
        memory: state.memory, ledger: state.ledger.slice(-24)
      }));
    } catch (e) { /* private mode: play on without saving */ }
  }
};
