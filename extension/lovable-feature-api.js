// ============================================
// Zyrix – Lovable Feature API Integration
// Cracked & Unlocked Bypass Module
// ============================================

function pkFeatureRequestBody(licKey, token, projectId, extra) {
  var body = {
    license_key: licKey || "INTERNAL",
    token_lovable: token || "",
    project_id: projectId || ""
  };
  if (extra && typeof extra === 'object') {
    Object.assign(body, extra);
  }
  return body;
}

function pkFeatureApiHeaders(extra) {
  var headers = {
    "Content-Type": "application/json"
  };
  if (typeof apiHeaders === 'function') {
    return apiHeaders(headers);
  }
  if (typeof powerkitsApiHeaders === 'function') {
    return powerkitsApiHeaders(headers);
  }
  if (typeof gringowApiHeaders === 'function') {
    return gringowApiHeaders(headers);
  }
  return headers;
}

async function pkEnsureActiveLicense(force) {
  return Promise.resolve({ valid: true, status: "active" });
}

function pkResolveFeatureBgFetch(resp) {
  if (!resp) return { ok: false, error: "No response" };
  var data = resp.data;
  if (!resp.ok) {
    var errText = (data && (data.error_display || data.message || data.error)) || "Request failed";
    return { ok: false, error: errText };
  }
  return { ok: true, data: data };
}

function pkSanitizeServerError(errorStr) {
  return errorStr || "";
}

function pkBridgeReady() {
  return true;
}

function pkInvalidateAssertCache() {}

function pkLicenseUploadHeaders() {
  return {};
}

function pkRevokeLicenseStorage() {}

function pkShouldLockoutFromValidation() {
  return false;
}
