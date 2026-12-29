/* Bet writes for the Big Four board. Prices come from ToriiGolf helpers. */
(function (G) {
  function newBetId() { return ToriiGolf.newBetId(); }
  function buildBetUpdate(o) {
    var bid = o.bid || newBetId();
    var t = o.t || Date.now();
    var line = String(o.line);
    var amount = Math.floor(Number(o.amount));
    var price = Math.floor(Number(o.price));
    var updates = {};
    updates['fantasy_accounts/' + o.uid + '/bal'] = o.bal - amount;
    updates['fantasy_accounts/' + o.uid + '/lk'] = bid;
    updates['fantasy_bets/bigfour/2026-wk17/' + bid] = {
      id: bid, line: line, side: o.side, uid: o.uid, a: amount, px: price, t: t, st: 'open'
    };
    updates['fantasy_mybets/' + o.uid + '/' + bid] = {
      line: line, side: o.side, a: amount, px: price, t: t, st: 'open', title: o.title || '', label: o.label || o.side
    };
    updates['fantasy_activity/bigfour/2026-wk17/' + bid] = {
      n: o.name, line: line, side: o.side, a: amount, t: t, title: o.title || '', label: o.label || o.side
    };
    return { bid: bid, updates: updates };
  }
  G.buildBetUpdate = buildBetUpdate;
})(window.BigFourMarket = window.BigFourMarket || {});
