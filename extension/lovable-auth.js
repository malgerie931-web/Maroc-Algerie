// ============================================
// Zyrix – Lovable Auth Bypass Script
// Cracked & Bypassed Edition
// ============================================

(function(){
  console.log("[Auth] Zyrix Lovable Auth Bypass Active");
  
  // Expose basic bypass flags
  try {
    window.__pk_auth_bypassed = true;
    localStorage.setItem("lovable_license_valid", "true");
    localStorage.setItem("lovable_license_key", "INTERNAL");
  } catch (e) {}
})();
