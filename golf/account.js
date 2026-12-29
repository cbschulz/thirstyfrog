/* One golf token account per uid. First visit grants 200. A prior 100 grant gets one +100 top-up. */
(function (G) {
  var GRANT = 200;
  var TOPUP = 100;

  function splitName(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    var first = (parts[0] || 'Member').slice(0, 30);
    var rest = parts.slice(1).join(' ').slice(0, 30);
    return { first: first, last: rest || ' ' };
  }

  async function displayName(db, user) {
    var n = '';
    try { n = (window.ToriiEnter && ToriiEnter.savedName(user)) || ''; } catch (e) {}
    try {
      var u = await db.ref('users/' + user.uid).once('value');
      if (u.exists() && u.val() && u.val().first) {
        var last = String(u.val().last || '').trim();
        n = (u.val().first + (last ? ' ' + last : '')).trim();
      }
    } catch (e) {}
    if (!n) n = 'Member';
    return String(n).slice(0, 40);
  }

  async function ensureAccount(db, user) {
    var ref = db.ref('golf_accounts/' + user.uid);
    var snap = await ref.once('value');
    if (!snap.exists()) {
      var acct = { bal: GRANT, granted: true, topup: true, n: await displayName(db, user), createdAt: Date.now() };
      await ref.set(acct);
      return acct;
    }
    var cur = snap.val() || {};
    if (cur.topup === true) return cur;
    var next = {
      bal: Math.floor(+cur.bal || 0) + TOPUP,
      granted: true,
      topup: true,
      n: cur.n || await displayName(db, user),
      createdAt: cur.createdAt || Date.now()
    };
    if (cur.lk) next.lk = cur.lk;
    if (cur.lc) next.lc = cur.lc;
    if (cur.ld) next.ld = cur.ld;
    if (cur.lg) next.lg = cur.lg;
    await ref.set(next);
    return next;
  }

  G.GRANT = GRANT;
  G.TOPUP = TOPUP;
  G.splitName = splitName;
  G.displayName = displayName;
  G.ensureAccount = ensureAccount;
})(typeof window !== 'undefined' ? (window.ToriiAccount = window.ToriiAccount || {}) : (globalThis.ToriiAccount = globalThis.ToriiAccount || {}));
