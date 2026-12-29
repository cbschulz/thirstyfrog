/* Death Match uses the shared Torii line engine. */
(function (G) {
  if (typeof ToriiLines === 'undefined') return;
  Object.keys(ToriiLines).forEach(function (k) { G[k] = ToriiLines[k]; });
})(typeof window !== 'undefined' ? (window.BigFourLines = window.ToriiLines || window.BigFourLines || {}) : (globalThis.BigFourLines = globalThis.ToriiLines || globalThis.BigFourLines || {}));
