/* Front-9 and back-9 gross scores settle the Colonial group markets. */
(function (G) {
  function playersOf(g) {
    var raw = g && g.players;
    if (Array.isArray(raw)) return raw.filter(Boolean);
    if (raw && typeof raw === 'object') return Object.keys(raw).sort().map(function (k) { return raw[k]; }).filter(Boolean);
    return [];
  }
  function linesOf(g) {
    var raw = g && g.lines;
    if (Array.isArray(raw)) return raw;
    if (raw && typeof raw === 'object') return Object.keys(raw).sort(function (a, b) { return Number(a) - Number(b); }).map(function (k) { return raw[k]; });
    return [];
  }
  function courseHcp(p) {
    if (!p) return null;
    if (p.courseHandicap != null && p.courseHandicap !== '') {
      var n = Number(p.courseHandicap);
      return Number.isFinite(n) ? Math.round(n) : null;
    }
    var hi = Number(p.handicapIndex);
    if (!Number.isFinite(hi)) return null;
    return Math.round(hi * (130 / 113) + 2);
  }
  function splitHcp(ch) {
    var n = Math.round(Number(ch) || 0);
    return { front: Math.ceil(n / 2), back: Math.floor(n / 2) };
  }
  function pid(p, i) {
    return (p && (p.id || p.name)) || String(i);
  }
  function scoreOf(scores, p, i) {
    var s = scores && (scores[pid(p, i)] || scores[p.name]);
    if (!s) return null;
    var f9 = Math.floor(Number(s.f9));
    var b9 = Math.floor(Number(s.b9));
    if (!Number.isFinite(f9) || !Number.isFinite(b9)) return null;
    return { f9: f9, b9: b9, n: s.n || '', t: s.t || 0, uid: s.uid || '' };
  }
  function card(group, scores) {
    var rows = playersOf(group).map(function (p, i) {
      var ch = courseHcp(p);
      var split = splitHcp(ch);
      var sc = scoreOf(scores, p, i);
      var gross = sc ? sc.f9 + sc.b9 : null;
      return {
        id: pid(p, i),
        name: p.name,
        ch: ch,
        f9h: split.front,
        b9h: split.back,
        f9: sc ? sc.f9 : null,
        b9: sc ? sc.b9 : null,
        gross: gross,
        net: gross == null || ch == null ? null : gross - ch,
        f9net: sc && ch != null ? sc.f9 - split.front : null,
        b9net: sc && ch != null ? sc.b9 - split.back : null,
        editor: sc ? sc.n : '',
        editedAt: sc ? sc.t : 0
      };
    });
    var complete = rows.length > 0 && rows.every(function (r) { return r.gross != null && r.net != null; });
    return { rows: rows, complete: complete };
  }
  function winnersBy(rows, key, lower) {
    var vals = rows.map(function (r) { return r[key]; }).filter(function (v) { return v != null; });
    if (!vals.length) return [];
    var best = lower ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
    return rows.filter(function (r) { return r[key] === best; });
  }
  function sideIdFor(line, name) {
    var sides = [];
    if (Array.isArray(line.outcomes)) {
      line.outcomes.forEach(function (o, i) { sides.push({ id: 'o' + i, label: o.name || o.player || '' }); });
    } else {
      sides.push({ id: 'over', label: 'Over ' + line.line }, { id: 'under', label: 'Under ' + line.line });
    }
    var want = String(name || '').trim().toLowerCase();
    var hit = sides.find(function (s) { return s.label.toLowerCase() === want || s.id === want; });
    return hit ? hit.id : null;
  }
  function ouResult(line, value) {
    if (value == null || line.line == null) return null;
    if (value > Number(line.line)) return 'over';
    if (value < Number(line.line)) return 'under';
    return { push: true };
  }
  function winnerResult(line, names) {
    var ids = names.map(function (n) { return sideIdFor(line, n); }).filter(Boolean);
    if (!ids.length) return null;
    if (ids.length === 1) return ids[0];
    return { winners: ids, deadheat: true };
  }
  function rankNet(rows) {
    return rows.slice().sort(function (a, b) { return a.net - b.net || a.name.localeCompare(b.name); });
  }
  function top2(rows, name) {
    var sorted = rankNet(rows);
    var me = rows.find(function (r) { return r.name === name; });
    if (!me) return null;
    var better = rows.filter(function (r) { return r.net < me.net; }).length;
    return better < 2;
  }
  function resultFor(line, rows) {
    var title = String(line.title || '');
    var kind = String(line.kind || '').toLowerCase();
    if (/^low net/i.test(title)) return winnerResult(line, winnersBy(rows, 'net', true).map(function (r) { return r.name; }));
    if (/^low gross/i.test(title)) return winnerResult(line, winnersBy(rows, 'gross', true).map(function (r) { return r.name; }));
    if (/best gross/i.test(title)) return ouResult(line, Math.min.apply(null, rows.map(function (r) { return r.gross; })));
    if (/front 9 leader/i.test(title)) return winnerResult(line, winnersBy(rows, 'f9net', true).map(function (r) { return r.name; }));
    if (/back 9 leader/i.test(title)) return winnerResult(line, winnersBy(rows, 'b9net', true).map(function (r) { return r.name; }));
    if (/top 2 finish/i.test(title)) {
      var yes = top2(rows, line.player);
      if (yes == null) return null;
      return sideIdFor(line, yes ? 'Yes' : 'No');
    }
    if (kind === 'h2h' || /head to head/i.test(title)) {
      var a = line.outcomes && line.outcomes[0] && line.outcomes[0].name;
      var b = line.outcomes && line.outcomes[1] && line.outcomes[1].name;
      var ra = rows.find(function (r) { return r.name === a; });
      var rb = rows.find(function (r) { return r.name === b; });
      if (!ra || !rb) return null;
      if (ra.net === rb.net) return { push: true };
      return sideIdFor(line, ra.net < rb.net ? a : b);
    }
    if (kind === 'ou' || line.line != null) {
      if (line.player) {
        var pr = rows.find(function (r) { return r.name === line.player; });
        if (!pr) return null;
        var val = /net score/i.test(title) ? pr.net : pr.gross;
        return ouResult(line, val);
      }
    }
    return null;
  }
  function apply(group, scores, overrides) {
    var built = card(group, scores);
    var lines = linesOf(group).map(function (line, i) {
      var copy = Object.assign({}, line);
      var over = overrides && (overrides[String(i)] || overrides[i]);
      if (line && line.retired) return copy;
      if (over && over.result != null && over.result !== '') {
        copy.status = 'settled';
        copy.result = over.result;
        copy.override = true;
        return copy;
      }
      if (!built.complete) return copy;
      var result = resultFor(line, built.rows);
      if (result == null) return copy;
      copy.status = 'settled';
      copy.result = result;
      copy.auto = true;
      return copy;
    });
    return { card: built, lines: lines };
  }
  G.courseHcp = courseHcp;
  G.splitHcp = splitHcp;
  G.card = card;
  G.apply = apply;
  G.resultFor = resultFor;
})(typeof window !== 'undefined' ? (window.ToriiScores = window.ToriiScores || {}) : (globalThis.ToriiScores = globalThis.ToriiScores || {}));
