/* First visit: a Turkish-language browser on an English page goes to the
   Turkish page. An explicit choice (the EN/TR switch) is remembered and wins.
   Crawlers and automated browsers are never redirected, so both languages
   stay indexable. Runs before first paint to avoid a flash. */
(function () {
  try {
    var n = navigator;
    if (n.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(n.userAgent)) return;
    var p = location.pathname;
    var onTr = p === '/tr' || p.indexOf('/tr/') === 0;
    var pref = localStorage.getItem('lang');
    var want = pref;
    if (!want) {
      var l = (n.languages && n.languages[0]) || n.language || '';
      if (!onTr && /^tr\b/i.test(l)) want = 'tr';
    }
    var rest = location.search + location.hash;
    if (want === 'tr' && !onTr) location.replace((p === '/' ? '/tr/' : '/tr' + p) + rest);
    else if (want === 'en' && onTr) location.replace((p.slice(3) || '/') + rest);
  } catch (e) {}
})();
