import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOLES, PLAYERS, TEAMS, SESSIONS, holeBy, strokesOn, frontStrokes, bestBall,
  matchState, statusText, matchPoints, sessionPoints, cupState, simMatch, priceBoard,
  TEE_MS, bettingPhase,
  applyHole, emptyState, estPay, payMap, quoteBet, balances, noWin, pair, playerLabel,
} from './model.js';

const front = SESSIONS[0];
const m1 = front.matches[0];
const m2 = front.matches[1];

test('front nine par and stroke index are a real 1-9 card', () => {
  const holes = front.holes.map(holeBy);
  assert.deepEqual(holes.map(h => h.par), [4, 5, 4, 3, 4, 5, 4, 3, 4]);
  assert.deepEqual(holes.map(h => h.si), [5, 3, 11, 15, 17, 1, 13, 9, 7]);
  assert.equal(holes.reduce((s, h) => s + h.par, 0), 36);
  const all = HOLES.map(h => h.si).sort((a, b) => a - b);
  assert.deepEqual(all, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
});

test('strokes fall on stroke-index holes, about half on the front', () => {
  assert.deepEqual(frontStrokes('saarloos', front.holes), [1, 2, 6]);
  assert.deepEqual(frontStrokes('turner', front.holes), [1, 2, 6, 8, 9]);
  assert.deepEqual(frontStrokes('gus', front.holes), [1, 2, 3, 6, 8, 9]);
  assert.deepEqual(frontStrokes('draper', front.holes), [1, 2, 3, 6, 7, 8, 9]);
  assert.deepEqual(frontStrokes('wink', front.holes), [1, 2, 3, 4, 6, 7, 8, 9]);
  assert.deepEqual(frontStrokes('chuck', front.holes), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (const id of Object.keys(PLAYERS)) {
    for (const h of HOLES) assert.ok(strokesOn(id, h) <= 1);
  }
});

test('best ball is the lower net, and a stroke wins the hole', () => {
  const scores = { turner: { 4: 3 }, chuck: { 4: 3 }, draper: { 4: 3 }, gus: { 4: 3 } };
  const hole = holeBy(4);
  assert.equal(strokesOn('chuck', hole), 1);
  assert.equal(strokesOn('draper', hole), 0);
  assert.equal(bestBall(m1.a, hole, scores), 2);
  assert.equal(bestBall(m1.b, hole, scores), 3);
});

function putHole(scores, match, n, winner) {
  const hole = holeBy(n);
  const ids = match.a.concat(match.b);
  for (const id of ids) {
    scores[id] = scores[id] || {};
    const netPar = hole.par + strokesOn(id, hole);
    const better = (winner === 'a' && match.a.includes(id)) || (winner === 'b' && match.b.includes(id));
    scores[id][n] = netPar - (better ? 1 : 0);
  }
}

test('match status reads 2 UP thru 5 and locks on a close-out', () => {
  const scores = {};
  for (const n of [1, 2]) putHole(scores, m1, n, 'a');
  for (const n of [3, 4, 5]) putHole(scores, m1, n, 'h');
  let st = matchState(m1, front, scores);
  assert.equal(st.thru, 5);
  assert.equal(st.up, 2);
  assert.equal(st.closed, false);
  assert.match(statusText(m1, st), /2 UP thru 5/);
  for (const n of [6, 7]) putHole(scores, m1, n, 'a');
  st = matchState(m1, front, scores);
  assert.equal(st.thru, 7);
  assert.equal(st.up, 4);
  assert.equal(st.left, 2);
  assert.equal(st.closed, true);
  assert.equal(st.winner, 'a');
  assert.match(statusText(m1, st), /4 and 2/);
  assert.deepEqual(matchPoints(st), { a: 1, b: 0 });
});

test('dormie is still open, a square card halves, points are 1 or 0.5', () => {
  const scores = {};
  for (const n of [1, 2]) putHole(scores, m1, n, 'a');
  for (const n of [3, 4, 5, 6, 7]) putHole(scores, m1, n, 'h');
  const dormie = matchState(m1, front, scores);
  assert.equal(dormie.up, 2);
  assert.equal(dormie.left, 2);
  assert.equal(dormie.closed, false);
  for (const n of front.holes) putHole(scores, m2, n, 'h');
  const half = matchState(m2, front, scores);
  assert.equal(half.closed, true);
  assert.equal(half.winner, 'h');
  assert.equal(statusText(m2, half), 'Halved');
  assert.deepEqual(matchPoints(half), { a: 0.5, b: 0.5 });
  const tally = sessionPoints(front, scores);
  assert.equal(tally.rows[1].pts.a, 0.5);
  assert.equal(tally.awarded, 1);
});

test('sim prices sum to 1, start near even, and move after holes', () => {
  const open = priceBoard({}, 600);
  for (const id of ['m1', 'm2']) {
    const p = open.p[id];
    assert.ok(Math.abs(p[0] + p[1] + p[2] - 1) < 1e-9);
    assert.ok(p[0] > 0.3 && p[0] < 0.6, id + ' ' + p.join(','));
    assert.ok(p[1] > 0.3 && p[1] < 0.6, id + ' ' + p.join(','));
    assert.ok(p[2] > 0.02);
  }
  const again = simMatch(m1, front, {}, 600, open.seed);
  assert.deepEqual(again, open.p.m1);
  const scores = {};
  m1.a.concat(m1.b).forEach(id => { scores[id] = {}; });
  for (const n of [1, 2, 3]) {
    scores.turner[n] = 3;
    scores.chuck[n] = 3;
    scores.draper[n] = 7;
    scores.gus[n] = 7;
  }
  const live = priceBoard(scores, 600);
  assert.ok(live.p.m1[0] > 0.7);
  assert.equal(live.dec.m1, undefined);
  for (const n of [4, 5, 6]) {
    scores.turner[n] = 3;
    scores.chuck[n] = 3;
    scores.draper[n] = 7;
    scores.gus[n] = 7;
  }
  const done = priceBoard(scores, 50);
  assert.deepEqual(done.p.m1, [1, 0, 0]);
  assert.equal(done.dec.m1, 'a');
});

test('a closed match locks settlement and a wiped hole reopens it', () => {
  let s = emptyState();
  const ids = m1.a.concat(m1.b);
  for (const n of [1, 2, 3, 4, 5]) {
    const g = {};
    ids.forEach(id => { g[id] = id === 'turner' || id === 'chuck' ? 3 : 8; });
    s = applyHole(s, n, g, 1000 + n);
  }
  assert.equal(s.settled.m1.w, 'a');
  assert.equal(s.settled.m1.auto, true);
  const wipe = {};
  ids.forEach(id => { wipe[id] = 0; });
  s = applyHole(s, 5, wipe, 2000);
  assert.equal(s.settled.m1, undefined);
  assert.equal(matchState(m1, front, s.scores).closed, false);
});

test('front 9 is Team DiLaura v Team Saarloos, and the points market pays the leader', () => {
  assert.equal(front.cup, 'Team DiLaura v Team Saarloos');
  assert.deepEqual(TEAMS.dilaura.players, ['dilaura', 'chuck', 'luce', 'turner']);
  assert.deepEqual(TEAMS.saarloos.players, ['saarloos', 'draper', 'gus', 'wink']);
  assert.equal(pair(m1.a), 'Turner/Chuck');
  assert.equal(playerLabel('chuck'), 'Schulz (Chuck)');
  for (const id of m1.a.concat(m2.a)) assert.equal(PLAYERS[id].team, 'dilaura');
  for (const id of m1.b.concat(m2.b)) assert.equal(PLAYERS[id].team, 'saarloos');
  const scores = {};
  for (const n of front.holes) {
    putHole(scores, m1, n, 'a');
    putHole(scores, m2, n, 'h');
  }
  const cup = cupState(front, scores);
  assert.equal(cup.closed, true);
  assert.equal(cup.a, 1.5);
  assert.equal(cup.b, 0.5);
  assert.equal(cup.winner, 'a');
  const openOne = {};
  for (const n of front.holes) putHole(openOne, m1, n, 'a');
  assert.equal(cupState(front, openOne).closed, false);
  const board = priceBoard(scores, 40);
  assert.deepEqual(board.p['front-cup'], [1, 0, 0]);
  assert.equal(board.dec['front-cup'], 'a');
  const even = priceBoard({}, 400);
  const c = even.p['front-cup'];
  assert.ok(Math.abs(c[0] + c[1] + c[2] - 1) < 1e-9);
  assert.ok(c[0] > 0.25 && c[1] > 0.25 && c[2] > 0.05, c.join(','));
});

test('tee time is 10:00 AM Cabo on Dec 8, and pre-round flips to live then', () => {
  assert.equal(new Date(TEE_MS).toISOString(), '2026-12-08T17:00:00.000Z');
  assert.equal(bettingPhase(TEE_MS - 1, false), 'pre');
  assert.equal(bettingPhase(TEE_MS, false), 'live');
  assert.equal(bettingPhase(TEE_MS + 60000, false), 'live');
  assert.equal(bettingPhase(TEE_MS - 1, true), 'locked');
});

test('pot is split by shares and a one-sided market refunds', () => {
  const state = emptyState();
  state.bets.push(
    { id: '1', m: 'm1', s: 'a', p: 'Ada', a: 10, sh: 20 },
    { id: '2', m: 'm1', s: 'b', p: 'Bea', a: 30, sh: 40 },
  );
  assert.equal(estPay(state, 'm1', 'a', 20, 10), 50 * 20 / 40);
  state.settled.m1 = { w: 'a', auto: true };
  const paid = payMap(state, 'm1');
  assert.equal(paid.refund, false);
  assert.equal(paid.pay['1'], 40);
  assert.equal(paid.pay['2'], 0);
  const solo = emptyState();
  solo.bets.push({ id: '9', m: 'm2', s: 'h', p: 'Ada', a: 5, sh: 10 });
  solo.settled.m2 = { w: 'h' };
  assert.equal(noWin(solo, 'm2', 'h'), 'one-sided action');
  assert.equal(payMap(solo, 'm2').pay['9'], 5);
  const q = quoteBet(state, [0.5, 0.4, 0.1], 'm1', 'a', 10);
  assert.equal(q.sh, 20);
  const { bal } = balances(state);
  assert.equal(bal.Ada, 100 - 10 + 40);
  assert.equal(bal.Bea, 70);
});
