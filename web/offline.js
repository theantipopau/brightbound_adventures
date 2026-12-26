// The page's side of playing without the internet (see sw.js), and of putting
// the game on the home screen. The parent area calls BBOffline.
(function () {
  var asked = null, on = 'serviceWorker' in navigator && 'caches' in window;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); asked = e; });
  addEventListener('appinstalled', function () { asked = null; });
  // The game comes down first. This starts once there is something to play.
  var ready = !on ? Promise.resolve(null) : new Promise(function (done) {
    var late = setTimeout(start, 20000), begun = false;
    function start() {
      if (begun) return;
      begun = true; clearTimeout(late);
      navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; }).then(done, function () { on = false; done(null); });
    }
    addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.bb === 'playing') start(); });
    window.BBOffline = { start: start };
  });
  function send(what, tell) {
    return ready.then(function (reg) {
      if (!reg) throw new Error('unsupported');
      return new Promise(function (yes, no) {
        var line = new MessageChannel();
        line.port1.onmessage = function (e) {
          if ('part' in e.data) { if (tell) tell(e.data.part); return; }
          line.port1.close();
          if (e.data.error) no(new Error(e.data.error)); else yes(JSON.stringify(e.data.state));
        };
        reg.active.postMessage(what, [line.port2]);
      });
    });
  }
  ready.then(function (reg) { if (reg) setTimeout(function () { send({ do: 'settle' }).catch(function () { /* next time */ }); }, 5000); });
  /** What this browser fetched so far that starts with [address]. */
  function used(address) {
    return performance.getEntriesByType('resource').map(function (r) { return r.name; }).filter(function (n) { return n.indexOf(address) === 0; });
  }
  var home = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  window.BBOffline = Object.assign(window.BBOffline || {}, {
    can: function () { return on; },
    state: function () { window.BBOffline.start && window.BBOffline.start(); return send({ do: 'state' }); },
    keep: function (tell) {
      // Asks the browser not to clear it away. Any answer will do.
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
      return send({
        do: 'keep', fonts: used('https://fonts.gstatic.com/'),
        engine: used(location.origin + '/canvaskit/').map(function (n) { return new URL(n).pathname.slice(1); })
      }, tell);
    },
    drop: function () { return send({ do: 'drop' }); },
    /** How this device puts the game on its home screen: 'done', 'ask', 'share' or 'menu'. */
    home: function () { return home ? 'done' : asked ? 'ask' : apple ? 'share' : 'menu'; },
    install: function () { var a = asked; asked = null; if (a) a.prompt(); }
  });
})();
