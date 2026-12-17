// Verify THE CHEESE CELLAR counts and patience-bot proof.
// Loads the game's own data/system files in a window shim,
// sums the campaign, walks the bot through all 384 levels.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
const files = [
  'game/js/core/rng.js', 'game/js/core/math2d.js',
  'game/js/data/rounds.js', 'game/js/data/cellar-names.js',
  'game/js/data/cover-kinds-a.js', 'game/js/data/cover-kinds-b.js',
  'game/js/data/cover-kinds-c.js', 'game/js/data/cover-kinds-d.js',
  'game/js/data/guard-kinds-a.js', 'game/js/data/guard-kinds-b.js',
  'game/js/data/tools-data.js', 'game/js/data/medals-data.js',
  'game/js/data/ledger-lines.js',
  'game/js/world/level-gen.js', 'game/js/world/shade.js',
  'game/js/systems/bot.js'
];
for (const f of files) eval(readFileSync(join(root, f), 'utf8'));

const counts = CELLAR.campaignCounts();
const bot = CELLAR.botCampaign();
console.log(JSON.stringify({ counts, bot,
  bank: CELLAR.BANK_VALUE, carry: CELLAR.CARRY_VALUE,
  carryMath: CELLAR.BANK_VALUE * CELLAR.CARRY_MULT }, null, 2));
const ok = counts.levels === 384 && counts.medals === 1152 &&
  counts.coverKinds === 24 && counts.guardKinds === 14 &&
  counts.rounds === 7 && counts.cellars === 48 &&
  bot.ok === 384 && bot.peak < 40 &&
  CELLAR.CARRY_VALUE === CELLAR.BANK_VALUE * CELLAR.CARRY_MULT;
console.log(ok ? 'VERIFY OK: 384/384 bot, peak ' + bot.peak + '%'
               : 'VERIFY FAILED');
process.exit(ok ? 0 : 1);
