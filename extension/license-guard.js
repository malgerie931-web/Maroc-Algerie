// ============================================================
// Zyrix - License Guard (Bypassed & Disabled)
// Disabled anti-debugging and anti-tamper loops
// ============================================================

(function(){
  console.log("[Bypass] License guard loop successfully disabled.");

  window._pkS = {
    lock: function(n, v) {
      try {
        Object.defineProperty(window, n, {
          configurable: true,
          writable: true,
          value: v
        });
      } catch(e) {}
    },
    check: function() {},
    hash: function(s) { return "h_" + s.length; },
    destroy: function() {}
  };
})();
