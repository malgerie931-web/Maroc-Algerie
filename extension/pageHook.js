// ============================================
// Zyrix - Lovable page Hook
// Runs on lovable.dev to extract authorization tokens
// ============================================

(function(){
  console.log("[PageHook] Active on Lovable");

  // Hook into local storage sync
  try {
    const origGetItem = localStorage.getItem;
    localStorage.getItem = function(key) {
      const val = origGetItem.apply(this, arguments);
      if (key && key.includes("supabase.auth.token") && val) {
        try {
          const parsed = JSON.parse(val);
          if (parsed && parsed.currentSession && parsed.currentSession.access_token) {
            window.postMessage({
              type: "lovableTokenFound",
              token: parsed.currentSession.access_token,
              projectId: window.location.pathname.split("/projects/")[1]?.split("/")[0] || ""
            }, "*");
          }
        } catch(e){}
      }
      return val;
    };
  } catch(e){}
})();
