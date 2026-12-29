/* End-of-day settle-up. Client-side only: no payout writes. */
(function (G) {
  function profit(amount, cents, won) {
    var a = Math.floor(Number(amount));
    var p = Math.floor(Number(cents));
    if (!(a > 0)) return 0;
    if (!won) return -a;
    if (p < 1 || p > 99) return 0;
    return Math.floor(a * 100 / p) - a;
  }
  function resultBits(line) {
    var r = line && line.result;
    if (r == null || r === '') return [];
    var bits = [];
    if (typeof r === 'string' || typeof r === 'number') bits.push(r);
    else if (typeof r === 'object') {
      bits.push(r.side, r.id, r.outcome, r.label, r.name, r.player);
      var many = r.winners || r.deadheat;
      if (Array.isArray(many)) many.forEach(function (x) { bits.push(x); });
    }
    return bits.filter(function (x) { return x != null && x !== '' && x !== true; }).map(function (x) { return String(x).trim().toLowerCase(); });
  }
  function sideWins(line, sideId, sideLabel) {
    var want = resultBits(line);
    if (!want.length) return null;
    var id = String(sideId || '').toLowerCase();
    var label = String(sideLabel || '').toLowerCase();
    var hit = false;
    want.forEach(function (w) { if (w === id || (label && w === label)) hit = true; });
    return hit;
  }
  function winShare(line, sideId, sideLabel) {
    var won = sideWins(line, sideId, sideLabel);
    if (won == null) return null;
    if (!won) return 0;
    var r = line && line.result;
    var many = r && typeof r === 'object' ? (r.winners || (Array.isArray(r.deadheat) ? r.deadheat : null)) : null;
    var n = Array.isArray(many) ? many.filter(Boolean).length : 1;
    if (n < 1) n = 1;
    return 1 / n;
  }
  function linesOf(g) {
    var raw = g && g.lines;
    if (Array.isArray(raw)) return raw;
    if (raw && typeof raw === 'object') return Object.keys(raw).sort().map(function (k) { return raw[k]; });
    return [];
  }
  function payments(people) {
    var debt = people.filter(function (p) { return p.net < 0; }).map(function (p) { return { name: p.name, left: -p.net }; });
    var cred = people.filter(function (p) { return p.net > 0; }).map(function (p) { return { name: p.name, left: p.net }; });
    debt.sort(function (a, b) { return b.left - a.left || a.name.localeCompare(b.name); });
    cred.sort(function (a, b) { return b.left - a.left || a.name.localeCompare(b.name); });
    var out = [], i = 0, j = 0;
    while (i < debt.length && j < cred.length) {
      var pay = Math.min(debt[i].left, cred[j].left);
      if (pay > 0) out.push({ from: debt[i].name, to: cred[j].name, amt: pay });
      debt[i].left -= pay;
      cred[j].left -= pay;
      if (debt[i].left === 0) i++;
      if (cred[j].left === 0) j++;
    }
    return out;
  }
  function totalReturn(amount, cents, won) {
    var a = Math.floor(Number(amount));
    if (!(a > 0) || !won) return 0;
    var p = Math.floor(Number(cents));
    if (p < 1 || p > 99) return 0;
    var share = won === true ? 1 : Number(won);
    if (!(share > 0)) return 0;
    return Math.floor(Math.floor(a * 100 / p) * share);
  }
  function walk(raw) {
    var groups = raw && raw.groups || {};
    var people = {};
    var pending = false;
    Object.keys(groups).forEach(function (gid) {
      var g = groups[gid] || {};
      var lines = linesOf(g);
      var bets = (raw.bets && raw.bets[gid]) || {};
      var act = (raw.activity && raw.activity[gid]) || {};
      Object.keys(bets).forEach(function (bid) {
        var b = bets[bid];
        if (!b) return;
        var uid = b.uid || bid;
        var info = act[bid] || {};
        var name = info.n || b.n || 'Member';
        if (!people[uid]) people[uid] = { uid: uid, name: name, net: 0, open: [], cash: 200, openStake: 0 };
        if (name && name !== 'Member') people[uid].name = name;
        var line = lines[Number(b.line)] || {};
        var title = info.title || line.title || 'Market';
        var label = info.label || b.label || b.side || '';
        var stake = Math.floor(+b.a || 0);
        if (!(stake > 0)) return;
        var status = String(line.status || '').toLowerCase();
        var won = b.st === 'won' ? 1 : b.st === 'lost' ? 0 : null;
        var push = line.result && typeof line.result === 'object' && line.result.push;
        if (won === null && status === 'settled' && push) won = 'push';
        if (won === null && status === 'settled') won = winShare(line, b.side, label);
        people[uid].cash -= stake;
        if (won === null) {
          pending = true;
          people[uid].openStake += stake;
          people[uid].open.push({ title: title, label: label, a: stake });
          return;
        }
        var paid = won === 'push' ? stake : totalReturn(b.a, b.px, won);
        people[uid].cash += paid;
        people[uid].net += paid - stake;
      });
    });
    var self = raw && raw.self;
    if (self && self.uid && !people[self.uid]) {
      people[self.uid] = { uid: self.uid, name: self.name || 'Member', net: 0, open: [], cash: 200, openStake: 0 };
    }
    return { people: people, pending: pending };
  }
  function summarize(raw) {
    var walked = walk(raw);
    var list = Object.keys(walked.people).map(function (k) { return walked.people[k]; });
    list.sort(function (a, b) { return b.net - a.net || a.name.localeCompare(b.name); });
    var open = list.some(function (p) { return p.open.length; });
    return { pending: walked.pending || open, people: list, payments: (walked.pending || open) ? [] : payments(list) };
  }
  function byBankroll(a, b) {
    return (b.cash + b.openStake) - (a.cash + a.openStake) || a.name.localeCompare(b.name);
  }
  function board(raw) {
    var walked = walk(raw);
    var list = Object.keys(walked.people).map(function (k) { return walked.people[k]; });
    list.sort(byBankroll);
    return { pending: walked.pending, people: list, payments: payments(list) };
  }
  function money(n) {
    var neg = Number(n) < 0;
    var abs = Math.abs(Math.round(Number(n) * 100) / 100);
    var parts = String(abs).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + '$' + parts.join('.');
  }
  function sectionsHTML(view, esc) {
    var safe = esc || function (s) { return String(s == null ? '' : s); };
    var people = (view && view.people) || [];
    var lb = people.length ? people.map(function (p, i) {
      var mark = ['🥇', '🥈', '🥉'][i] || ((i + 1) + '.');
      return '<div><span>' + mark + ' <b>' + safe(p.name) + '</b></span><span>' + money(p.cash) + ' <small>+ ' + money(p.openStake) + ' in open bets</small></span></div>';
    }).join('') : '<div>No players yet.</div>';
    var ow;
    if (!people.length) ow = '<div>No players yet.</div>';
    else {
      ow = people.map(function (p) {
        var net = Math.round(p.net * 100) / 100;
        var cls = net > 0 ? 'up' : net < 0 ? 'dn' : '';
        var txt = (net > 0 ? '+' : '') + money(net).replace('$-', '-$');
        return '<div><span>' + safe(p.name) + '</span><span class="' + cls + '">' + txt + '</span></div>';
      }).join('');
      var pays = ((view && view.payments) || []).map(function (p) {
        return safe(p.from) + ' pays ' + safe(p.to) + ' ' + money(p.amt);
      });
      ow += '<div class="settleup"><b>Settle-up:</b> ' + (pays.length ? pays.join(' · ') : 'All square so far.') + '</div>';
    }
    return '<div class="standings"><h2>Leaderboard</h2><p class="sub">Cash on hand, plus open bets at cost (stakes still riding).</p><div class="card lb">' + lb + '</div><h2>Who owes who</h2><p class="sub">Settled results only, versus the $200 start. Winners are paid from the losers\' stakes; the House pays nothing.</p><div class="card ow">' + ow + '</div></div>';
  }
  G.profit = profit;
  G.sideWins = sideWins;
  G.winShare = winShare;
  G.payments = payments;
  G.summarize = summarize;
  G.board = board;
  G.money = money;
  G.sectionsHTML = sectionsHTML;
})(typeof window !== 'undefined' ? (window.ToriiSettle = window.ToriiSettle || {}) : (globalThis.ToriiSettle = globalThis.ToriiSettle || {}));
