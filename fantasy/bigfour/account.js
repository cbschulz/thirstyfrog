/* One Big Four token account per uid. First visit grants 200. Separate from golf. */
(function (G) {
  var GRANT = 200;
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
    var ref = db.ref('fantasy_accounts/' + user.uid);
    var snap = await ref.once('value');
    if (snap.exists()) return snap.val();
    var acct = { bal: GRANT, granted: true, n: await displayName(db, user), createdAt: Date.now() };
    await ref.set(acct);
    return acct;
  }
  G.ensureAccount = ensureAccount;
  G.displayName = displayName;
})(window.BigFourAccount = window.BigFourAccount || {});
