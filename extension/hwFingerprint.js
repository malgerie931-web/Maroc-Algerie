// ============================================
// Zyrix – Hardware Fingerprint (Cracked / Safe Fallback)
// Fast, stable, non-blocking hardware identity
// ============================================

let _cachedFingerprint = null;

async function getHardwareFingerprint() {
  if (_cachedFingerprint) return _cachedFingerprint;

  return new Promise((resolve) => {
    try {
      chrome.storage.local.get(["ql_hw_fingerprint"], (res) => {
        if (res && res.ql_hw_fingerprint) {
          _cachedFingerprint = res.ql_hw_fingerprint;
          resolve(_cachedFingerprint);
        } else {
          const fallback = (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : "dev_" + Math.random().toString(36).substring(2, 15);
          _cachedFingerprint = fallback;
          chrome.storage.local.set({ ql_hw_fingerprint: fallback });
          resolve(fallback);
        }
      });
    } catch (e) {
      const fallback = "dev_" + Math.random().toString(36).substring(2, 15);
      _cachedFingerprint = fallback;
      resolve(fallback);
    }
  });
}
