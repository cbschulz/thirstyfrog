/* Handle and bet counts from placed wagers. */
(function (G) {
  function summarize(bets, lineIndex, sides) {
    var rows = (sides || []).map(function (s) { return { id: s.id, label: s.label, tokens: 0, bets: 0 }; });
    var total = 0, count = 0;
    Object.keys(bets || {}).forEach(function (id) {
      var b = bets[id];
      if (!b || String(b.line) !== String(lineIndex)) return;
      var a = Math.floor(+b.a || 0);
      if (!(a > 0)) return;
      var row = rows.find(function (r) { return r.id === b.side; });
      if (!row) return;
      row.tokens += a;
      row.bets += 1;
      total += a;
      count += 1;
    });
    rows.forEach(function (r) { r.pct = total ? Math.round(r.tokens * 100 / total) : 0; });
    var lead = null;
    rows.forEach(function (r) { if (!lead || r.tokens > lead.tokens) lead = r; });
    if (lead && rows.filter(function (r) { return r.tokens === lead.tokens; }).length !== 1) lead = null;
    return { rows: rows, total: total, count: count, lead: lead };
  }
  function html(summary, esc) {
    var safe = esc || function (s) { return String(s == null ? '' : s); };
    if (!summary || !summary.count) return '<p class="trendnone">No action yet</p>';
    var lead = summary.lead ? '<p class="trendlead">Money trending: ' + safe(summary.lead.label) + '</p>' : '<p class="trendlead">Money trending: split</p>';
    return lead + summary.rows.map(function (r) {
      var bets = r.bets === 1 ? '1 bet' : r.bets + ' bets';
      return '<div class="trendrow"><span>' + safe(r.label) + '</span><i><b style="width:' + r.pct + '%"></b></i><em>' + r.pct + '% of $ · ' + bets + '</em></div>';
    }).join('');
  }
  G.summarize = summarize;
  G.html = html;
})(typeof window !== 'undefined' ? (window.ToriiTrend = window.ToriiTrend || {}) : (globalThis.ToriiTrend = globalThis.ToriiTrend || {}));
