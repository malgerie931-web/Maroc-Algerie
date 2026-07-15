// ============================================
// Zyrix - Content Bridge
// Loaded dynamically inside lovable.dev tabs
// ============================================

(function(){
  if (window.__pkBridgeReady) return;
  window.__pkBridgeReady = true;

  console.log("[Bridge] Active on tab");
  
  function syncBypass() {
    try {
      localStorage.setItem("__ql_bypass_active", "1");
      document.documentElement.setAttribute("data-ql-bypass", "1");
    } catch(e){}
  }
  
  syncBypass();
})();
