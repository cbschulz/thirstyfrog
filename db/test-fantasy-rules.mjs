import { readFileSync } from 'fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';

const base = JSON.parse(readFileSync(new URL('./rules.golf.betting.json', import.meta.url), 'utf8'));
const snippet = JSON.parse(readFileSync(new URL('./rules.fantasy.bigfour.snippet.json', import.meta.url), 'utf8'));
const merged = { rules: Object.assign({}, base.rules, snippet) };

const board = JSON.parse(readFileSync(new URL('../fantasy/bigfour/wk17.json', import.meta.url), 'utf8'));
const testEnv = await initializeTestEnvironment({
  projectId: 'demo-torii-fantasy',
  database: { host: '127.0.0.1', port: 9000, rules: JSON.stringify(merged) }
});

function alice() { return testEnv.authenticatedContext('alice', { email: 'alice@example.com' }).database(); }
function bob() { return testEnv.authenticatedContext('bob', { email: 'bob@example.com' }).database(); }

async function seed() {
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.database();
    await db.ref().set(null);
    await db.ref('fantasy/bigfour/2026-wk17').set(board);
    await db.ref('fantasy_accounts/alice').set({ bal: 200, granted: true, n: 'Alice A', createdAt: 1 });
  });
}

function bet(amount, bid, line) {
  return {
    'fantasy_accounts/alice/bal': 200 - amount,
    'fantasy_accounts/alice/lk': bid,
    ['fantasy_bets/bigfour/2026-wk17/' + bid]: { id: bid, line: String(line), side: 'o0', uid: 'alice', a: amount, px: 40, t: Date.now(), st: 'open' },
    ['fantasy_mybets/alice/' + bid]: { line: String(line), side: 'o0', a: amount, px: 40, t: Date.now(), st: 'open', title: 'Championship winner', label: 'Dave' },
    ['fantasy_activity/bigfour/2026-wk17/' + bid]: { n: 'Alice A', line: String(line), side: 'o0', a: amount, t: Date.now(), title: 'Championship winner', label: 'Dave' }
  };
}

const results = [];
async function check(name, fn) {
  try { await fn(); results.push('pass ' + name); console.log('pass', name); }
  catch (e) { results.push('FAIL ' + name + ' ' + (e.message || e)); console.error('FAIL', name, e.message || e); }
}

await check('grant once', async () => {
  await seed();
  await assertSucceeds(bob().ref('fantasy_accounts/bob').set({ bal: 200, granted: true, n: 'Bob B', createdAt: Date.now() }));
  await assertFails(bob().ref('fantasy_accounts/bob').set({ bal: 200, granted: true, n: 'Bob B', createdAt: Date.now() }));
  await assertFails(bob().ref('fantasy_accounts/bob').set({ bal: 400, granted: true, n: 'Bob B', createdAt: Date.now() }));
});

await check('open market bet debits once', async () => {
  await seed();
  await assertSucceeds(alice().ref().update(bet(10, 'bet00010', 0)));
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const acct = (await ctx.database().ref('fantasy_accounts/alice').get()).val();
    if (!acct || acct.bal !== 190) throw new Error('balance ' + JSON.stringify(acct));
  });
});

await check('locked market and overspend blocked', async () => {
  await seed();
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    await ctx.database().ref('fantasy/bigfour/2026-wk17/lines/0/lockMs').set(Date.now() - 1000);
  });
  await assertFails(alice().ref().update(bet(10, 'bet0lock', 0)));
  await seed();
  await assertFails(alice().ref().update(bet(201, 'bet00201', 0)));
});

await check('signed-in player can save points and override', async () => {
  await seed();
  await assertFails(alice().ref('fantasy_scores/bigfour/2026-wk17').set({
    teams: { dave: 140.2, legal: 110.1 },
    players: { bijan: { pts: 18.4, dnp: false } },
    n: 'Alice A', uid: 'alice', t: Date.now()
  }));
  await assertFails(bob().ref('fantasy_scores/bigfour/2026-wk17').set({
    teams: { dave: 1 }, players: {}, n: 'Bob B', uid: 'alice', t: Date.now()
  }));
  await assertFails(alice().ref('fantasy_overrides/bigfour/2026-wk17/0').set({ result: 'o1', n: 'Alice A', t: Date.now() }));
  await assertSucceeds(alice().ref('fantasy_prices/bigfour/2026-wk17/0/o0').set({ c: 74, t: Date.now() }));
  await assertSucceeds(alice().ref('fantasy_linehist/bigfour/2026-wk17/0/o0/open').set({ c: 74, t: Date.now(), src: 'open' }));
  await assertFails(alice().ref('fantasy_linehist/bigfour/2026-wk17/0/o0/open').set({ c: 70, t: Date.now(), src: 'move' }));
  await assertSucceeds(alice().ref('fantasy_prices/bigfour/2026-wk17/5/o4').set({ c: 6, t: Date.now() }));
  await assertFails(alice().ref('fantasy_prices/bigfour/2026-wk17/0/o0').set({ c: 100, t: Date.now() }));
  await assertFails(testEnv.unauthenticatedContext().database().ref('fantasy_scores/bigfour/2026-wk17').set({
    teams: {}, players: {}, n: 'Eve', uid: 'eve', t: Date.now()
  }));
});

await testEnv.cleanup();
const failed = results.filter((r) => r.startsWith('FAIL'));
console.log(results.join('\n'));
if (failed.length) process.exit(1);
console.log('ALL FANTASY RULE TESTS PASSED');
