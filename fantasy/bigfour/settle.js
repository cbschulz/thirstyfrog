/* Settle Big Four Week 17 markets from entered Yahoo points. */
(function (G) {
  function num(v) {
    if (v == null || v === '') return null;
    var n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  function player(scores, id) {
    var p = scores && scores.players && scores.players[id];
    if (!p) return { pts: null, dnp: false };
    return { pts: num(p.pts), dnp: p.dnp === true };
  }
  function team(scores, id) {
    return scores && scores.teams ? num(scores.teams[id]) : null;
  }
  function ou(value, line) {
    if (value == null || line == null) return null;
    if (value > Number(line)) return 'over';
    if (value < Number(line)) return 'under';
    return { push: true };
  }
  function sideFor(line, name) {
    var outcomes = line.outcomes || [];
    var want = String(name || '').toLowerCase();
    for (var i = 0; i < outcomes.length; i++) {
      if (String(outcomes[i].name || '').toLowerCase() === want) return 'o' + i;
    }
    return null;
  }
  function resultFor(line, scores) {
    var s = line && line.settle;
    if (!s || !scores) return null;
    if (s.type === 'winner') {
      var a = team(scores, s.a), b = team(scores, s.b);
      if (a == null || b == null) return null;
      if (a === b) return { push: true };
      return a > b ? 'o0' : 'o1';
    }
    if (s.type === 'spread') {
      var fav = team(scores, s.fav), dog = team(scores, s.dog);
      if (fav == null || dog == null) return null;
      var margin = fav - dog;
      if (margin === Number(s.line)) return { push: true };
      return margin > Number(s.line) ? 'o0' : 'o1';
    }
    if (s.type === 'team') return ou(team(scores, s.team), line.line);
    if (s.type === 'game') {
      var x = team(scores, s.a), y = team(scores, s.b);
      if (x == null || y == null) return null;
      return ou(x + y, line.line);
    }
    if (s.type === 'player') {
      var pr = player(scores, s.player);
      if (pr.dnp) return { push: true, void: true };
      return ou(pr.pts, line.line);
    }
    if (s.type === 'top') {
      var rows = [];
      var ready = true;
      (s.players || []).forEach(function (id, i) {
        var p = player(scores, id);
        if (p.dnp) return;
        if (p.pts == null) ready = false;
        else rows.push({ id: 'o' + i, pts: p.pts });
      });
      var field = player(scores, s.field);
      if (!field.dnp) {
        if (field.pts == null) ready = false;
        else rows.push({ id: sideFor(line, 'Field'), pts: field.pts });
      }
      if (!ready || !rows.length) return null;
      var best = Math.max.apply(null, rows.map(function (r) { return r.pts; }));
      var winners = rows.filter(function (r) { return r.pts === best; }).map(function (r) { return r.id; });
      if (winners.length === 1) return winners[0];
      return { winners: winners, deadheat: true };
    }
    if (s.type === 'high') {
      var teams = [];
      for (var i = 0; i < s.teams.length; i++) {
        var pts = team(scores, s.teams[i]);
        if (pts == null) return null;
        teams.push({ id: 'o' + i, pts: pts });
      }
      var top = Math.max.apply(null, teams.map(function (r) { return r.pts; }));
      var tied = teams.filter(function (r) { return r.pts === top; }).map(function (r) { return r.id; });
      if (tied.length === 1) return tied[0];
      return { winners: tied, deadheat: true };
    }
    return null;
  }
  function apply(board, scores, overrides) {
    var lines = (board && board.lines) || [];
    return lines.map(function (line, i) {
      var copy = Object.assign({}, line);
      var over = overrides && (overrides[String(i)] || overrides[i]);
      if (over && over.result != null && over.result !== '') {
        copy.status = 'settled';
        copy.result = over.result;
        copy.override = true;
        return copy;
      }
      var result = resultFor(line, scores);
      if (result == null) return copy;
      copy.status = 'settled';
      copy.result = result;
      copy.auto = true;
      return copy;
    });
  }
  function locked(line, now) {
    var clock = now == null ? Date.now() : now;
    var lock = Number(line && line.lockMs);
    return Number.isFinite(lock) && clock >= lock;
  }
  G.resultFor = resultFor;
  G.apply = apply;
  G.locked = locked;
})(typeof window !== 'undefined' ? (window.BigFourSettle = window.BigFourSettle || {}) : (globalThis.BigFourSettle = globalThis.BigFourSettle || {}));
