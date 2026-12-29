/* Opening lines, live prices, and modest money-driven moves. */
(function (G) {
  function clamp(n) { return Math.max(8, Math.min(92, Math.round(n))); }
  function oddsFromCents(c) {
    var p = clamp(c);
    if (p >= 50) return '-' + Math.round(p * 100 / (100 - p));
    return '+' + Math.round((100 - p) * 100 / p);
  }
  function openCentsOf(side) {
    if (side && side.openCents != null && Number.isFinite(+side.openCents)) return Math.round(+side.openCents);
    return side && Number.isFinite(+side.cents) ? Math.round(+side.cents) : 50;
  }
  function atOpening(side) {
    if (!side) return true;
    var openC = openCentsOf(side);
    var cents = Math.round(+side.cents);
    return cents === openC || cents === clamp(openC);
  }
  function displayOdds(side) {
    if (atOpening(side) && side && side.openOdds != null && side.openOdds !== '') return String(side.openOdds);
    return oddsFromCents(side && side.cents);
  }
  function moveText(side) {
    var open = side && side.openOdds != null && side.openOdds !== '' ? String(side.openOdds) : displayOdds(side);
    if (atOpening(side)) return 'Open ' + open;
    return 'Open ' + open + ' → Now ' + displayOdds(side);
  }
  function openingSides(line) {
    return ToriiGolf.marketSides(line).map(function (s) {
      return { id: s.id, label: s.label, odds: String(s.odds), cents: s.cents, openOdds: String(s.odds), openCents: s.cents };
    });
  }
  function liveSides(line, book) {
    return openingSides(line).map(function (s) {
      var cur = book && book[s.id];
      var cents = cur && +cur.c >= 8 && +cur.c <= 92 ? Math.round(+cur.c) : s.cents;
      var side = { id: s.id, label: s.label, cents: cents, openOdds: s.openOdds, openCents: s.openCents };
      side.odds = displayOdds(side);
      return side;
    });
  }
  function handleOf(sides, bets, lineIndex) {
    var handle = {};
    var total = 0;
    (sides || []).forEach(function (s) { handle[s.id] = 0; });
    Object.keys(bets || {}).forEach(function (id) {
      var b = bets[id];
      if (!b || String(b.line) !== String(lineIndex)) return;
      var a = Math.floor(+b.a || 0);
      if (!(a > 0) || handle[b.side] == null) return;
      handle[b.side] += a;
      total += a;
    });
    return { handle: handle, total: total };
  }
  function move(sides, bets, lineIndex) {
    var bag = handleOf(sides, bets, lineIndex);
    var n = (sides || []).length || 1;
    return (sides || []).map(function (s) {
      var share = bag.total ? bag.handle[s.id] / bag.total : 1 / n;
      var steps = Math.round((share - 1 / n) / 0.10);
      var delta = Math.max(-3, Math.min(3, steps * 2));
      var openC = openCentsOf(s);
      var cents = clamp(clamp(openC) + delta);
      var next = { id: s.id, cents: cents, openOdds: s.openOdds, openCents: openC };
      next.odds = displayOdds(next);
      next.moved = cents !== Math.round(+s.cents);
      return next;
    });
  }
  function slipsForMarket(sel, lineIndex) {
    if (!sel || String(sel.line) !== String(lineIndex) || !sel.side) return [];
    return [String(sel.side)];
  }
  function spark(points) {
    var pts = (points || []).filter(function (p) { return p && Number.isFinite(+p.c); });
    if (pts.length < 2) return '';
    var minT = pts[0].t, maxT = pts[pts.length - 1].t;
    if (minT === maxT) maxT = minT + 1;
    var d = pts.map(function (p, i) {
      var x = ((p.t - minT) / (maxT - minT)) * 100;
      var y = 100 - Math.max(0, Math.min(100, p.c));
      return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }).join(' ');
    return '<svg class="sparkline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>';
  }
  function clip(points, range, now) {
    var span = range === '1h' ? 3600000 : range === '1d' ? 86400000 : range === '1w' ? 604800000 : 0;
    var cut = span ? (now || Date.now()) - span : 0;
    var pts = (points || []).filter(function (p) { return p && Number.isFinite(+p.c) && (!cut || p.t >= cut); });
    if (!pts.length && points && points.length) pts = [points[points.length - 1]];
    return pts;
  }
  function gameChart(series, range) {
    var prepared = (series || []).map(function (s) {
      var pts = clip(s.points, range);
      if (pts.length === 1) pts = [pts[0], { t: pts[0].t + 1, c: pts[0].c }];
      return { color: s.color, label: s.label, points: pts, current: s.current };
    }).filter(function (s) { return s.points.length; });
    if (!prepared.length) return '';
    var minT = Infinity, maxT = -Infinity;
    prepared.forEach(function (s) { s.points.forEach(function (p) { if (p.t < minT) minT = p.t; if (p.t > maxT) maxT = p.t; }); });
    if (minT === maxT) maxT = minT + 1;
    var lead = prepared.slice().sort(function (a, b) { return b.current - a.current; })[0];
    var paths = prepared.map(function (s) {
      var d = s.points.map(function (p, i) {
        var x = ((p.t - minT) / (maxT - minT)) * 78;
        var y = 8 + (92 - p.c) * 0.84;
        return (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
      }).join(' ');
      var last = s.points[s.points.length - 1];
      var lx = ((last.t - minT) / (maxT - minT)) * 78;
      var ly = 8 + (92 - last.c) * 0.84;
      var fill = '';
      if (lead && s.label === lead.label) {
        fill = '<path d="' + d + ' L' + lx.toFixed(2) + ' 96 L0 96 Z" fill="' + s.color + '" opacity="0.12"/>';
      }
      return fill + '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.4" vector-effect="non-scaling-stroke"/>' +
        '<circle cx="' + lx.toFixed(2) + '" cy="' + ly.toFixed(2) + '" r="2.2" fill="' + s.color + '"/>';
    }).join('');
    var labels = prepared.map(function (s) {
      var last = s.points[s.points.length - 1];
      var y = 8 + (92 - last.c) * 0.84;
      return '<div class="endlab" style="top:' + y.toFixed(1) + '%;color:' + s.color + '"><b>' + Math.round(s.current) + '%</b><span>' + s.label + '</span></div>';
    }).join('');
    return '<div class="gamechart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Implied win percent">' + paths + '</svg><div class="endlabs">' + labels + '</div></div>';
  }
  G.clip = clip;
  G.gameChart = gameChart;
  G.oddsFromCents = oddsFromCents;
  G.displayOdds = displayOdds;
  G.moveText = moveText;
  G.atOpening = atOpening;
  G.openingSides = openingSides;
  G.liveSides = liveSides;
  G.move = move;
  G.slipsForMarket = slipsForMarket;
  G.spark = spark;
})(typeof window !== 'undefined' ? (window.BigFourLines = window.BigFourLines || {}) : (globalThis.BigFourLines = globalThis.BigFourLines || {}));
