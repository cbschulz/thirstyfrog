/* Shared opening lines, live prices, money-driven moves, and single-outcome offers. */
(function (G) {
  var COLORS = ['#1f7a4d', '#c45c26', '#2f5fbf', '#b42318', '#7b4de0', '#1493a8'];
  function clamp(n) { return Math.max(8, Math.min(92, Math.round(n))); }
  function clampMove(n, openC) {
    var lo = Math.min(8, openC);
    var hi = Math.max(92, openC);
    return Math.max(lo, Math.min(hi, Math.round(n)));
  }
  function oddsFromCents(c) {
    var p = Math.max(1, Math.min(99, Math.round(c)));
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
    return cents === openC;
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
  function livePrice(book, id) {
    if (!book) return null;
    var cur = book[id] || (book.now && book.now[id]);
    if (cur && +cur.c >= 1 && +cur.c <= 99) return Math.round(+cur.c);
    return null;
  }
  function liveSides(line, book) {
    return openingSides(line).map(function (s) {
      var live = livePrice(book, s.id);
      var cents = live != null ? live : s.cents;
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
  function openShareOf(sides) {
    var sum = 0;
    (sides || []).forEach(function (s) { sum += openCentsOf(s); });
    if (!(sum > 0)) sum = 1;
    var out = {};
    (sides || []).forEach(function (s) { out[s.id] = openCentsOf(s) / sum; });
    return out;
  }
  function move(sides, bets, lineIndex) {
    var bag = handleOf(sides, bets, lineIndex);
    var n = (sides || []).length || 1;
    var multi = n > 2;
    var opens = openShareOf(sides);
    return (sides || []).map(function (s) {
      var base = multi ? opens[s.id] : 1 / n;
      var share = bag.total ? bag.handle[s.id] / bag.total : base;
      var steps = Math.round((share - base) / 0.10);
      var delta = Math.max(-3, Math.min(3, steps * 2));
      var openC = openCentsOf(s);
      var cents = delta === 0 ? openC : clampMove(openC + delta, openC);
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
  function shortLabel(label) {
    var t = String(label || '');
    if (/Legal Limit/i.test(t)) return t.replace(/4x The Legal Limit/i, 'Legal Limit');
    if (/Highview Jacks/i.test(t)) return t.replace(/Highview Jacks/i, 'Highview');
    if (/Tulsa Drillers/i.test(t)) return t.replace(/Tulsa Drillers/i, 'Tulsa');
    var cut = t.split(',')[0].trim();
    var parts = cut.split(/\s+/);
    if (parts.length >= 2 && !/over|under|dave|field/i.test(cut)) return parts[parts.length - 1];
    return cut;
  }
  function buttonText(side) {
    return shortLabel(side.label) + ' ' + displayOdds(side);
  }
  function offers(line) {
    var sides = openingSides(line);
    return {
      kind: sides.length === 2 ? 'two' : 'multi',
      sides: sides.map(function (s) {
        return { id: s.id, label: s.label, odds: s.odds, cents: s.cents, button: buttonText(s) };
      })
    };
  }
  function complementary(label) {
    return /^(yes|no)$/i.test(String(label || '').trim());
  }
  function uniqueOutcomes(line) {
    var bag = offers(line);
    var ids = {};
    var labels = {};
    bag.sides.forEach(function (s) {
      if (ids[s.id]) throw new Error('duplicate id ' + s.id);
      var key = String(s.label || '').toLowerCase();
      if (labels[key]) throw new Error('duplicate label ' + s.label);
      ids[s.id] = true;
      labels[key] = true;
    });
    if (labels.yes && labels.no) throw new Error('complementary Yes/No');
    if (bag.sides.some(function (s) { return complementary(s.label); })) throw new Error('Yes/No outcome');
    return bag;
  }
  function colorFor(label, idx, theme) {
    var t = String(label || '');
    var dark = theme === 'dark';
    if (/Dave/i.test(t) || /Treger/i.test(t) || /^Over/i.test(t)) return dark ? '#3DDC97' : '#1f7a4d';
    if (/Legal Limit/i.test(t) || /Draper/i.test(t)) return dark ? '#FFB020' : '#c45c26';
    if (/Highview/i.test(t) || /McCoy/i.test(t)) return dark ? '#6EA8FF' : '#2f5fbf';
    if (/Tulsa/i.test(t) || /Wright/i.test(t) || /^Under/i.test(t)) return dark ? '#FF6B7A' : '#b42318';
    if (/Todd/i.test(t)) return dark ? '#C084FC' : '#7b4de0';
    if (/Field/i.test(t)) return dark ? '#E8E0C8' : '#666';
    var bright = ['#3DDC97', '#FFB020', '#6EA8FF', '#FF6B7A', '#C084FC', '#2DD4BF'];
    return (dark ? bright : COLORS)[idx % COLORS.length];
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
  function yScale(prepared, tight) {
    if (!tight) return function (c) { return 8 + (92 - c) * 0.84; };
    var minC = 100, maxC = 0;
    prepared.forEach(function (s) { s.points.forEach(function (p) { minC = Math.min(minC, p.c); maxC = Math.max(maxC, p.c); }); });
    var pad = Math.max(2, (maxC - minC) * 0.35);
    var lo = minC - pad, hi = maxC + pad;
    if (hi - lo < 6) { var mid = (minC + maxC) / 2; lo = mid - 3; hi = mid + 3; }
    return function (c) { return 8 + ((hi - c) / (hi - lo)) * 84; };
  }
  function chartPaths(series, wide, tight) {
    var prepared = (series || []).map(function (s) {
      var pts = (s.points || []).filter(function (p) { return p && Number.isFinite(+p.c); });
      if (pts.length === 1) pts = [pts[0], { t: pts[0].t + 1, c: pts[0].c }];
      return { color: s.color, label: s.label, points: pts, current: s.current };
    }).filter(function (s) { return s.points.length; });
    if (!prepared.length) return null;
    var minT = Infinity, maxT = -Infinity;
    prepared.forEach(function (s) { s.points.forEach(function (p) { if (p.t < minT) minT = p.t; if (p.t > maxT) maxT = p.t; }); });
    if (minT === maxT) maxT = minT + 1;
    var xMax = wide ? 78 : 100;
    var yOf = yScale(prepared, tight);
    var lead = prepared.slice().sort(function (a, b) { return b.current - a.current; })[0];
    var paths = prepared.map(function (s) {
      var d = s.points.map(function (p, i) {
        var x = ((p.t - minT) / (maxT - minT)) * xMax;
        var y = yOf(p.c);
        return (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
      }).join(' ');
      var last = s.points[s.points.length - 1];
      var lx = ((last.t - minT) / (maxT - minT)) * xMax;
      var ly = yOf(last.c);
      var fill = '';
      if (wide && lead && s.label === lead.label) {
        fill = '<path d="' + d + ' L' + lx.toFixed(2) + ' 96 L0 96 Z" fill="' + s.color + '" opacity="0.12"/>';
      }
      return fill + '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.2" vector-effect="non-scaling-stroke"/>' +
        '<circle cx="' + lx.toFixed(2) + '" cy="' + ly.toFixed(2) + '" r="2" fill="' + s.color + '"/>';
    }).join('');
    return { prepared: prepared, paths: paths, minT: minT, maxT: maxT };
  }
  function gameChart(series, range) {
    var clipped = (series || []).map(function (s) {
      var pts = clip(s.points, range);
      return { color: s.color, label: s.label, points: pts, current: s.current };
    });
    var built = chartPaths(clipped, true);
    if (!built) return '';
    var labels = built.prepared.map(function (s) {
      var last = s.points[s.points.length - 1];
      var y = 8 + (92 - last.c) * 0.84;
      return '<div class="endlab" style="top:' + y.toFixed(1) + '%;color:' + s.color + '"><b>' + Math.round(s.current) + '%</b><span>' + s.label + '</span></div>';
    }).join('');
    return '<div class="gamechart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Implied win percent">' + built.paths + '</svg><div class="endlabs">' + labels + '</div></div>';
  }
  function compactChart(series) {
    var built = chartPaths(series, false, true);
    if (!built) return '';
    var legend = built.prepared.map(function (s) {
      return '<span style="color:' + s.color + '"><i></i>' + s.label + ' ' + Math.round(s.current) + '%</span>';
    }).join('');
    return '<div class="minichart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Line movement">' + built.paths + '</svg><div class="minilegend">' + legend + '</div></div>';
  }
  function histPoints(rows, openCents, openT) {
    var pts = [{ c: openCents, t: openT || 1 }];
    Object.keys(rows || {}).forEach(function (k) {
      var p = rows[k];
      if (p && Number.isFinite(+p.c)) pts.push({ c: +p.c, t: +p.t || pts[pts.length - 1].t + 1 });
    });
    pts.sort(function (a, b) { return a.t - b.t; });
    return pts;
  }
  G.COLORS = COLORS;
  G.clip = clip;
  G.gameChart = gameChart;
  G.compactChart = compactChart;
  G.oddsFromCents = oddsFromCents;
  G.displayOdds = displayOdds;
  G.moveText = moveText;
  G.atOpening = atOpening;
  G.openingSides = openingSides;
  G.liveSides = liveSides;
  G.move = move;
  G.slipsForMarket = slipsForMarket;
  G.spark = spark;
  G.offers = offers;
  G.uniqueOutcomes = uniqueOutcomes;
  G.buttonText = buttonText;
  G.shortLabel = shortLabel;
  G.colorFor = colorFor;
  G.histPoints = histPoints;
  G.openShareOf = openShareOf;
  G.clampMove = clampMove;
})(typeof window !== 'undefined' ? (window.ToriiLines = window.ToriiLines || window.BigFourLines || {}) : (globalThis.ToriiLines = globalThis.ToriiLines || globalThis.BigFourLines || {}));
if (typeof window !== 'undefined') window.BigFourLines = window.ToriiLines;
else globalThis.BigFourLines = globalThis.ToriiLines;
