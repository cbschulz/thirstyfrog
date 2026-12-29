/* No-house settlement. Winners are paid only from losing stakes. */
(function (G) {
  function profit(amount, cents) {
    var a = Math.floor(Number(amount));
    var p = Math.floor(Number(cents));
    if (!(a > 0) || p < 1 || p > 99) return 0;
    return Math.floor(a * 100 / p) - a;
  }
  function betsOn(bets, lineIndex) {
    return Object.keys(bets || {}).map(function (id) { return Object.assign({ id: id }, bets[id]); }).filter(function (b) {
      return b && String(b.line) === String(lineIndex) && Math.floor(+b.a || 0) > 0;
    });
  }
  function actionSides(rows) {
    var seen = {};
    rows.forEach(function (b) { seen[b.side] = true; });
    return Object.keys(seen);
  }
  function settleMarket(line, bets, lineIndex) {
    var rows = betsOn(bets, lineIndex);
    var status = String(line && line.status || '').toLowerCase();
    if (status !== 'settled' || !line.result) return { state: 'open', rows: rows };
    if (line.result && typeof line.result === 'object' && line.result.push) {
      return { state: 'refund', reason: 'push', rows: rows, pay: rows.map(function (b) { return { id: b.id, uid: b.uid, paid: Math.floor(+b.a || 0) }; }) };
    }
    if (actionSides(rows).length < 2) {
      return { state: 'refund', reason: 'one-sided', rows: rows, pay: rows.map(function (b) { return { id: b.id, uid: b.uid, paid: Math.floor(+b.a || 0) }; }) };
    }
    var winners = [], losers = [];
    rows.forEach(function (b) {
      var share = ToriiSettle.winShare(line, b.side, b.label);
      var stake = Math.floor(+b.a || 0);
      if (share > 0) winners.push({ bet: b, stake: stake, profit: profit(stake, b.px) * share });
      else losers.push({ bet: b, stake: stake });
    });
    var pool = losers.reduce(function (n, r) { return n + r.stake; }, 0);
    var owed = winners.reduce(function (n, r) { return n + r.profit; }, 0);
    var pay = [];
    if (!(owed > 0) || pool >= owed) {
      winners.forEach(function (r) { pay.push({ id: r.bet.id, uid: r.bet.uid, paid: r.stake + r.profit }); });
      var left = pool - owed;
      var lost = losers.reduce(function (n, r) { return n + r.stake; }, 0) || 1;
      losers.forEach(function (r) { pay.push({ id: r.bet.id, uid: r.bet.uid, paid: left * r.stake / lost }); });
    } else {
      winners.forEach(function (r) { pay.push({ id: r.bet.id, uid: r.bet.uid, paid: r.stake + r.profit * pool / owed }); });
      losers.forEach(function (r) { pay.push({ id: r.bet.id, uid: r.bet.uid, paid: 0 }); });
    }
    return { state: 'settled', rows: rows, pay: pay, pool: pool, owed: owed };
  }
  function board(raw) {
    var group = raw && raw.groups && raw.groups.wk17 || {};
    var lines = group.lines || [];
    var bets = raw && raw.bets && raw.bets.wk17 || {};
    var act = raw && raw.activity && raw.activity.wk17 || {};
    var people = {};
    var markets = lines.map(function (line, i) { return settleMarket(line, bets, i); });
    Object.keys(bets).forEach(function (bid) {
      var b = bets[bid];
      if (!b) return;
      var uid = b.uid || bid;
      var info = act[bid] || {};
      var name = info.n || b.n || 'Member';
      if (!people[uid]) people[uid] = { uid: uid, name: name, net: 0, cash: 200, openStake: 0, open: [] };
      if (name && name !== 'Member') people[uid].name = name;
      var stake = Math.floor(+b.a || 0);
      if (!(stake > 0)) return;
      people[uid].cash -= stake;
      var market = markets[Number(b.line)] || { state: 'open' };
      var hit = (market.pay || []).find(function (p) { return p.id === bid; });
      if (!hit) {
        people[uid].openStake += stake;
        people[uid].open.push({ a: stake });
        return;
      }
      people[uid].cash += hit.paid;
      people[uid].net += hit.paid - stake;
    });
    var self = raw && raw.self;
    if (self && self.uid && !people[self.uid]) people[self.uid] = { uid: self.uid, name: self.name || 'Member', net: 0, cash: 200, openStake: 0, open: [] };
    var list = Object.keys(people).map(function (k) { return people[k]; });
    list.sort(function (a, b) { return (b.cash + b.openStake) - (a.cash + a.openStake) || a.name.localeCompare(b.name); });
    return { people: list, markets: markets, payments: ToriiSettle.payments(list) };
  }
  G.profit = profit;
  G.settleMarket = settleMarket;
  G.board = board;
})(typeof window !== 'undefined' ? (window.BigFourPayout = window.BigFourPayout || {}) : (globalThis.BigFourPayout = globalThis.BigFourPayout || {}));
