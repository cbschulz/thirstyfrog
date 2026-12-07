// Oleada front nine. Add another nine by appending a session in SESSIONS
// whose holes already exist in HOLES. Matches, strokes, and markets are data.

export const CARD = {
  course: 'Oleada Golf Club',
  place: 'Los Cabos, Mexico',
  tees: 'Gold',
  yards: 6780,
  par: 72,
  rating: 73.5,
  slope: 136,
};

// 10:00 AM America/Mazatlan (Cabo). That zone is UTC-7 all year.
export const TEE_MS = Date.parse('2026-12-08T10:00:00-07:00');
export const TEE_LABEL = 'Tue Dec 8, 10:00 AM Cabo';

export function bettingPhase(now, marketSettled) {
  if (marketSettled) return 'locked';
  return now < TEE_MS ? 'pre' : 'live';
}

// GolfCore, Oleada Golf Links, Cabo San Lucas: Gold men 6,780 yards, par 72, 73.5/136.
// Front-nine par is the same on every published Oleada card (GolfCore and GolfPass).
// Stroke index is GolfCore's published hole handicap. Their hole table shows that
// index next to White yardages; a Gold-only index and Gold hole yardages were not listed.
export const HOLES = [
  { n: 1, par: 4, si: 5 },
  { n: 2, par: 5, si: 3 },
  { n: 3, par: 4, si: 11 },
  { n: 4, par: 3, si: 15 },
  { n: 5, par: 4, si: 17 },
  { n: 6, par: 5, si: 1 },
  { n: 7, par: 4, si: 13 },
  { n: 8, par: 3, si: 9 },
  { n: 9, par: 4, si: 7 },
  { n: 10, par: 5, si: 8 },
  { n: 11, par: 4, si: 6 },
  { n: 12, par: 4, si: 12 },
  { n: 13, par: 3, si: 18 },
  { n: 14, par: 4, si: 4 },
  { n: 15, par: 3, si: 16 },
  { n: 16, par: 5, si: 2 },
  { n: 17, par: 3, si: 14 },
  { n: 18, par: 5, si: 10 },
];

export const PLAYERS = {
  saarloos: { name: 'Saarloos', init: 'KS', strokes: 6, team: 'saarloos' },
  luce: { name: 'Luce', init: 'JL', strokes: 10, team: 'dilaura' },
  turner: { name: 'Turner', init: 'RT', strokes: 10, team: 'dilaura' },
  dilaura: { name: 'DiLaura', init: 'JD', strokes: 10, team: 'dilaura' },
  gus: { name: 'Gus', init: 'GC', strokes: 12, team: 'saarloos' },
  draper: { name: 'Draper', init: 'SD', strokes: 14, team: 'saarloos' },
  wink: { name: 'Wink', init: 'KW', strokes: 16, team: 'saarloos' },
  chuck: { name: 'Schulz', aka: 'Chuck', init: 'CS', strokes: 17, team: 'dilaura' },
};

export const TEAMS = {
  dilaura: { id: 'dilaura', name: 'Team DiLaura', color: '#16a34a', players: ['dilaura', 'chuck', 'luce', 'turner'] },
  saarloos: { id: 'saarloos', name: 'Team Saarloos', color: '#2563eb', players: ['saarloos', 'draper', 'gus', 'wink'] },
};

const SIDE_COLORS = ['#16a34a', '#2563eb', '#6b7280'];

export const SESSIONS = [
  {
    id: 'front',
    name: 'Front 9',
    holes: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    teamA: 'dilaura',
    teamB: 'saarloos',
    cup: 'Team DiLaura v Team Saarloos',
    matches: [
      { id: 'm1', name: 'Match 1', a: ['turner', 'chuck'], b: ['draper', 'gus'], colors: SIDE_COLORS },
      { id: 'm2', name: 'Match 2', a: ['dilaura', 'luce'], b: ['saarloos', 'wink'], colors: SIDE_COLORS },
    ],
  },
];

const REL = [-2, -1, 0, 1, 2];
const REL_P = [0.02, 0.20, 0.56, 0.18, 0.04];
const REL_CUM = (() => { let c = 0; return REL_P.map(x => (c += x)); })();

export const START = 100;

export function holeBy(n) {
  return HOLES.find(h => h.n === n);
}

export function allMatches() {
  return SESSIONS.flatMap(s => s.matches.map(m => ({ session: s, match: m })));
}

export function playerLabel(id) {
  const p = PLAYERS[id];
  return p.aka ? p.name + ' (' + p.aka + ')' : p.name;
}

export function pair(ids) {
  return ids.map(id => PLAYERS[id].aka || PLAYERS[id].name).join('/');
}

export function cupId(session) {
  return session.id + '-cup';
}

// Full-round strokes land on holes whose stroke index is within that number.
// A second stroke only if the player has index + 18 or more.
export function strokesOn(id, hole) {
  const s = PLAYERS[id].strokes;
  let n = 0;
  if (s >= hole.si) n += 1;
  if (s >= hole.si + 18) n += 1;
  return n;
}

export function frontStrokes(id, holes) {
  return holes.filter(n => strokesOn(id, holeBy(n)) > 0);
}

export function grossOf(scores, id, n) {
  const v = scores && scores[id] && scores[id][String(n)];
  return v > 0 ? v : null;
}

export function netOf(id, hole, gross) {
  return gross - strokesOn(id, hole);
}

export function bestBall(ids, hole, scores) {
  let best = null;
  for (const id of ids) {
    const g = grossOf(scores, id, hole.n);
    if (g == null) return null;
    const net = netOf(id, hole, g);
    if (best == null || net < best) best = net;
  }
  return best;
}

export function prefixHoles(match, session, scores) {
  const out = [];
  for (const n of session.holes) {
    const ids = match.a.concat(match.b);
    if (ids.every(id => grossOf(scores, id, n) != null)) out.push(n);
    else break;
  }
  return out;
}

function resultOf(aWon, bWon, left) {
  const up = aWon - bWon;
  if (Math.abs(up) > left) return up > 0 ? 'a' : 'b';
  if (left === 0) return up > 0 ? 'a' : up < 0 ? 'b' : 'h';
  return null;
}

export function matchState(match, session, scores) {
  const known = prefixHoles(match, session, scores);
  let aWon = 0;
  let bWon = 0;
  let halved = 0;
  for (const n of known) {
    const hole = holeBy(n);
    const ba = bestBall(match.a, hole, scores);
    const bb = bestBall(match.b, hole, scores);
    if (ba < bb) aWon += 1;
    else if (bb < ba) bWon += 1;
    else halved += 1;
  }
  const thru = known.length;
  const left = session.holes.length - thru;
  const up = aWon - bWon;
  const winner = resultOf(aWon, bWon, left);
  return { thru, left, up, aWon, bWon, halved, winner, closed: winner != null, known };
}

export function statusText(match, st) {
  const A = pair(match.a);
  const B = pair(match.b);
  if (!st.thru && !st.closed) return 'Not started';
  if (st.closed && st.winner === 'h') return 'Halved';
  if (st.closed && st.left > 0) return `${st.winner === 'a' ? A : B} wins, ${Math.abs(st.up)} and ${st.left}`;
  if (st.closed) return `${st.winner === 'a' ? A : B} wins, ${Math.abs(st.up)} UP`;
  if (st.up === 0) return `All square thru ${st.thru}`;
  return `${st.up > 0 ? A : B} ${Math.abs(st.up)} UP thru ${st.thru}`;
}

export function matchPoints(st) {
  if (!st.closed) return null;
  if (st.winner === 'h') return { a: 0.5, b: 0.5 };
  if (st.winner === 'a') return { a: 1, b: 0 };
  return { a: 0, b: 1 };
}

export function sessionPoints(session, scores) {
  const cup = cupState(session, scores);
  return { rows: cup.rows, awarded: cup.a + cup.b, of: session.matches.length };
}

export function cupState(session, scores) {
  const rows = session.matches.map(m => {
    const st = matchState(m, session, scores);
    return { match: m, st, pts: matchPoints(st) };
  });
  let a = 0;
  let b = 0;
  let open = 0;
  for (const r of rows) {
    if (!r.pts) open += 1;
    else { a += r.pts.a; b += r.pts.b; }
  }
  const closed = open === 0 && rows.length > 0;
  const winner = !closed ? null : a > b ? 'a' : b > a ? 'b' : 'h';
  return { rows, a, b, open, closed, winner };
}

export function cupPrices(p1, p2) {
  const raw = [0, 0, 0];
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      const pr = p1[i] * p2[j];
      const a = (i === 0 ? 1 : i === 2 ? 0.5 : 0) + (j === 0 ? 1 : j === 2 ? 0.5 : 0);
      const b = (i === 1 ? 1 : i === 2 ? 0.5 : 0) + (j === 1 ? 1 : j === 2 ? 0.5 : 0);
      if (a > b) raw[0] += pr;
      else if (b > a) raw[1] += pr;
      else raw[2] += pr;
    }
  }
  return finishPrices(raw, raw[0] + raw[1] + raw[2] || 1);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function sampleRel(rng) {
  const u = rng();
  let i = 0;
  while (i < REL_CUM.length - 1 && u > REL_CUM[i]) i += 1;
  return REL[i];
}

// Remaining holes: each player is priced to shoot his handicap, so expected
// net is par for everyone. Strokes are already in the holes that have scores.
function sampleBest(ids, hole, rng) {
  let best = null;
  for (let i = 0; i < ids.length; i += 1) {
    const net = hole.par + sampleRel(rng);
    if (best == null || net < best) best = net;
  }
  return best;
}

export function scoreSeed(scores) {
  const s = JSON.stringify(scores || {});
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function finishPrices(counts, n) {
  let p = counts.map(c => c / n);
  const sum = p.reduce((a, b) => a + b, 0) || 1;
  p = p.map(x => x / sum);
  const r = p.map(x => Math.round(x * 10000) / 10000);
  const drift = Math.round((1 - r.reduce((a, b) => a + b, 0)) * 10000) / 10000;
  let k = 0;
  for (let i = 1; i < r.length; i += 1) if (r[i] > r[k]) k = i;
  r[k] = Math.round((r[k] + drift) * 10000) / 10000;
  return r;
}

export function simMatch(match, session, scores, n, seed) {
  const st = matchState(match, session, scores);
  if (st.closed) {
    if (st.winner === 'a') return [1, 0, 0];
    if (st.winner === 'b') return [0, 1, 0];
    return [0, 0, 1];
  }
  const rng = mulberry32((seed ^ (match.id.charCodeAt(1) * 997)) >>> 0);
  const rest = session.holes.slice(st.thru);
  const counts = [0, 0, 0];
  for (let i = 0; i < n; i += 1) {
    let aWon = st.aWon;
    let bWon = st.bWon;
    let winner = null;
    for (let k = 0; k < rest.length; k += 1) {
      const hole = holeBy(rest[k]);
      const ba = sampleBest(match.a, hole, rng);
      const bb = sampleBest(match.b, hole, rng);
      if (ba < bb) aWon += 1;
      else if (bb < ba) bWon += 1;
      const left = rest.length - k - 1;
      winner = resultOf(aWon, bWon, left);
      if (winner) break;
    }
    if (winner === 'a') counts[0] += 1;
    else if (winner === 'b') counts[1] += 1;
    else counts[2] += 1;
  }
  return finishPrices(counts, n);
}

const fairCache = new Map();

export function priceBoard(scores, n = 2000) {
  const seed = scoreSeed(scores);
  const key = seed + ':' + n;
  if (fairCache.has(key)) return fairCache.get(key);
  const p = {};
  const dec = {};
  for (const { session, match } of allMatches()) {
    const st = matchState(match, session, scores);
    p[match.id] = simMatch(match, session, scores, n, seed);
    if (st.closed) dec[match.id] = st.winner;
  }
  for (const session of SESSIONS) {
    const id = cupId(session);
    const cup = cupState(session, scores);
    const ps = session.matches.map(m => p[m.id]);
    p[id] = ps.length === 2 ? cupPrices(ps[0], ps[1]) : [1 / 3, 1 / 3, 1 / 3];
    if (cup.closed) {
      dec[id] = cup.winner;
      p[id] = cup.winner === 'a' ? [1, 0, 0] : cup.winner === 'b' ? [0, 1, 0] : [0, 0, 1];
    }
  }
  const out = { p, dec, seed };
  fairCache.set(key, out);
  return out;
}

function arr(x) {
  return Array.isArray(x) ? x : (x ? Object.values(x) : []);
}

export function emptyState() {
  return { v: 1, players: {}, scores: {}, bets: [], settled: {}, anchors: [] };
}

export function norm(d) {
  const scores = {};
  const raw = (d && d.scores) || {};
  for (const id of Object.keys(PLAYERS)) {
    scores[id] = {};
    const h = raw[id] || {};
    for (const k of Object.keys(h)) {
      const n = Number(h[k]);
      if (n >= 1 && n <= 15) scores[id][String(k)] = n;
    }
  }
  const settled = {};
  const rs = (d && d.settled) || {};
  for (const id of Object.keys(rs)) {
    const s = rs[id];
    if (s && (s.w === 'a' || s.w === 'b' || s.w === 'h')) settled[id] = s;
  }
  return {
    v: 1,
    players: (d && d.players) || {},
    scores,
    bets: arr(d && d.bets).filter(b => b && b.id && b.m && b.p),
    settled,
    anchors: arr(d && d.anchors),
  };
}

export function applyHole(state, holeN, grosses, now) {
  const next = norm(state);
  for (const id of Object.keys(PLAYERS)) {
    if (!Object.prototype.hasOwnProperty.call(grosses, id)) continue;
    const v = Number(grosses[id]);
    if (v >= 1 && v <= 15) next.scores[id][String(holeN)] = v;
    else delete next.scores[id][String(holeN)];
  }
  const fair = priceBoard(next.scores);
  next.anchors = next.anchors.concat([{
    t: now,
    hole: holeN,
    lab: 'hole ' + holeN,
    p: fair.p,
    dec: fair.dec,
  }]);
  for (const id of Object.keys(fair.p)) {
    const w = fair.dec[id];
    const cur = next.settled[id];
    if (w) {
      if (!cur || cur.auto) {
        const o = { w, by: 'Auto', t: now, auto: true };
        if (noWin(next, id, w)) o.void = true;
        next.settled[id] = o;
      }
    } else if (cur && cur.auto) {
      delete next.settled[id];
    }
  }
  return next;
}

export function sidesOf(state, id) {
  return new Set(state.bets.filter(b => b.m === id).map(b => b.s));
}

export function noWin(state, id, w) {
  const bs = state.bets.filter(b => b.m === id);
  if (!bs.length) return '';
  if (sidesOf(state, id).size < 2) return 'one-sided action';
  if (!bs.some(b => b.s === w && b.sh > 0)) return 'nobody held the winning side';
  return '';
}

export function payMap(state, id) {
  const st = state.settled[id];
  const bs = state.bets.filter(b => b.m === id);
  const pot = bs.reduce((s, b) => s + b.a, 0);
  const pay = {};
  if (!st) return { pay, pot, refund: false, why: '' };
  const why = noWin(state, id, st.w);
  if (why) {
    bs.forEach(b => { pay[b.id] = b.a; });
    return { pay, pot, refund: true, why };
  }
  const W = bs.filter(b => b.s === st.w).reduce((s, b) => s + b.sh, 0);
  bs.forEach(b => { pay[b.id] = b.s === st.w ? pot * b.sh / W : 0; });
  return { pay, pot, refund: false, why: '' };
}

export function estPay(state, id, side, shares, stake) {
  const bs = state.bets.filter(b => b.m === id);
  const pot = bs.reduce((s, b) => s + b.a, 0) + stake;
  const W = bs.filter(b => b.s === side).reduce((s, b) => s + b.sh, 0) + shares;
  return W > 0 ? pot * shares / W : 0;
}

export function locked(state, id) {
  return !!(state.settled[id] && (state.settled[id].w === 'a' || state.settled[id].w === 'b' || state.settled[id].w === 'h'));
}

export function quoteBet(state, prices, id, side, stake) {
  const p = prices[side === 'a' ? 0 : side === 'b' ? 1 : 2];
  if (!(stake > 0) || !(p > 0) || p >= 1) return { sh: 0, p, pay: 0 };
  const sh = stake / p;
  return { sh, p, pay: estPay(state, id, side, sh, stake) };
}

export function balances(state) {
  const names = new Set(Object.keys(state.players || {}));
  state.bets.forEach(b => names.add(b.p));
  const bal = {};
  const open = {};
  names.forEach(n => { bal[n] = START; open[n] = 0; });
  const maps = {};
  for (const id of Object.keys(state.settled)) maps[id] = payMap(state, id);
  state.bets.forEach(b => {
    if (bal[b.p] == null) bal[b.p] = START;
    bal[b.p] -= b.a;
    if (state.settled[b.m]) bal[b.p] += (maps[b.m].pay[b.id] || 0);
    else open[b.p] = (open[b.p] || 0) + b.a;
  });
  return { bal, open, names: [...names] };
}
