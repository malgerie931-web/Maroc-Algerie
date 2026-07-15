// ============================================
// Zyrix - Background Script (Cracked)
// Service worker responsible for token sync & downloading
// ============================================

console.log("[Background] Zyrix service worker active");

function decodeJwtExpMs(token) {
  try {
    var parts = String(token || "").replace(/^Bearer\s+/i, "").trim().split(".");
    if (parts.length < 2) return 0;
    var b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    var padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
    var json = JSON.parse(atob(padded));
    return json.exp ? json.exp * 1000 : 0;
  } catch (e) {
    return 0;
  }
}

function normalizeJwtToken(token) {
  return String(token || "").replace(/^Bearer\s+/i, "").trim();
}

function pickBestJwtToken(candidates) {
  var best = "";
  var bestExp = 0;
  (candidates || []).forEach(function(item) {
    var t = normalizeJwtToken(item);
    if (!t || t.indexOf("eyJ") !== 0 || t.split(".").length !== 3) return;
    var exp = decodeJwtExpMs(t);
    if (!best || exp > bestExp) {
      best = t;
      bestExp = exp;
    }
  });
  return best;
}

function extractJwtTokensFromCookies(cookies) {
  var found = [];
  (cookies || []).forEach(function(cookie) {
    if (!cookie || !cookie.value) return;
    var value = String(cookie.value).replace(/^"|"$/g, "");
    if (value.indexOf("eyJ") === 0 && value.split(".").length === 3) {
      found.push(value);
    }
  });
  return found;
}

function projectIdFromUrl(url) {
  var m = String(url || "").match(/\/projects\/([0-9a-fA-F-]{36})/);
  return m ? m[1] : "";
}

var LOVABLE_TAB_URLS = ["*://lovable.dev/*", "*://*.lovable.dev/*"];

function findLovableProjectTab(callback) {
  chrome.storage.local.get(["lovable_projectId"], function (stored) {
    var storedPid = stored.lovable_projectId || "";
    chrome.windows.getCurrent(function (win) {
      chrome.tabs.query({ url: LOVABLE_TAB_URLS }, function (tabs) {
        var list = tabs || [];
        var activeProject = null;
        var storedMatch = null;
        var anyProject = null;
        var anyLovable = null;

        list.forEach(function (tab) {
          if (!tab || !tab.url || tab.url.indexOf("lovable.dev") === -1) return;
          if (!anyLovable) anyLovable = tab;
          var pid = projectIdFromUrl(tab.url);
          if (!pid) return;
          if (!anyProject) anyProject = tab;
          if (storedPid && pid === storedPid) storedMatch = tab;
          if (win && tab.windowId === win.id && tab.active) activeProject = tab;
        });

        callback(activeProject || storedMatch || anyProject || anyLovable || null);
      });
    });
  });
}

function tabPing(tabId) {
  return new Promise(function (resolve) {
    chrome.tabs.sendMessage(tabId, { action: "ping" }, function (resp) {
      if (chrome.runtime.lastError) return resolve(false);
      resolve(!!(resp && resp.ok));
    });
  });
}

function collectLovableCookies(callback) {
  var domains = ["lovable.dev", ".lovable.dev"];
  var all = [];
  var pending = domains.length;
  if (!pending) return callback(all);
  domains.forEach(function(domain) {
    chrome.cookies.getAll({ domain: domain }, function(cookies) {
      if (cookies && cookies.length) all = all.concat(cookies);
      pending -= 1;
      if (pending === 0) callback(all);
    });
  });
}

function syncLovableAuth(tabUrl, hintProjectId, done) {
  collectLovableCookies(function(cookies) {
    var cookieToken = pickBestJwtToken(extractJwtTokensFromCookies(cookies));
    var projectId = projectIdFromUrl(tabUrl) || hintProjectId || "";
    chrome.storage.local.get(["lovable_token", "lovable_projectId"], function(stored) {
      var storedToken = normalizeJwtToken(stored.lovable_token || "");
      var token = storedToken;
      if (cookieToken && decodeJwtExpMs(cookieToken) >= decodeJwtExpMs(storedToken)) {
        token = cookieToken;
      }
      var updates = {};
      if (token) updates.lovable_token = token;
      if (projectId) updates.lovable_projectId = projectId;
      else if (stored.lovable_projectId) updates.lovable_projectId = stored.lovable_projectId;

      var finish = function(result) {
        if (typeof done === "function") done(result);
      };

      if (!Object.keys(updates).length) {
        finish({ ok: false, token: storedToken, projectId: stored.lovable_projectId || "" });
        return;
      }

      chrome.storage.local.set(updates, function() {
        finish({
          ok: !!token,
          token: updates.lovable_token || storedToken,
          projectId: updates.lovable_projectId || stored.lovable_projectId || "",
          fresh: decodeJwtExpMs(updates.lovable_token || storedToken) > Date.now() + 30000
        });
      });
    });
  });
}

chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
  if (changeInfo.status !== "complete" || !tab || !tab.url) return;
  if (tab.url.indexOf("lovable.dev") === -1) return;
  syncLovableAuth(tab.url, "", function() {
    try {
      chrome.tabs.sendMessage(tabId, { action: "requestTokenRefresh" }, function() { var err = chrome.runtime.lastError; });
    } catch (e) {}
  });
});

async function enableActionSidePanel() {
  try {
    await chrome.sidePanel.setOptions({ path: "sidepanel.html", enabled: true });
  } catch (err) {}
  try {
    await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  } catch (err) {}
}

enableActionSidePanel();
chrome.storage.local.set({ ql_sidebar_mode: true });

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ ql_sidebar_mode: true, ql_license_valid: true, ql_license_key: "INTERNAL" });
  enableActionSidePanel();
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.action === "lovableSync") {
    chrome.storage.local.get(["lovable_token", "lovable_projectId"], function(stored) {
      const updates = {};
      if (msg.token) {
        var incoming = normalizeJwtToken(msg.token);
        var current = normalizeJwtToken(stored.lovable_token || "");
        if (incoming && (!current || decodeJwtExpMs(incoming) >= decodeJwtExpMs(current) - 5000)) {
          updates.lovable_token = incoming;
        }
      }
      if (msg.projectId) updates.lovable_projectId = msg.projectId;
      if (msg.browserSessionId) updates.lovable_browserSessionId = String(msg.browserSessionId).trim();
      if (Object.keys(updates).length) {
        chrome.storage.local.set(updates, function() {});
      }
    });
    return false;
  }

  if (msg && msg.action === "activateSidebar") {
    enableActionSidePanel();
    sendResponse({ ok: true });
    return false;
  }

  if (msg && msg.action === "proxyFetch") {
    (async () => {
      try {
        var opts = {
          method: msg.method || "POST",
          headers: msg.headers || {},
        };
        if (msg.body) opts.body = msg.body;
        var resp = await fetch(msg.url, opts);
        var text = await resp.text();
        var data;
        try { data = JSON.parse(text); } catch (e) { data = { raw: text }; }
        sendResponse({ ok: resp.ok, status: resp.status, data: data });
      } catch (err) {
        sendResponse({ ok: false, status: 0, data: { error: err.message || "Fetch failed in background" } });
      }
    })();
    return true;
  }

  if (msg && msg.action === "geminiGenerate") {
    (async () => {
      try {
        const mode = msg.mode || "proxy";
        const apiKey = msg.apiKey || "";
        const prompt = msg.prompt || "";
        const existingCodeContext = msg.existingCodeContext || null;
        let resultFiles = [];

        if (mode === "direct") {
          if (!apiKey) {
            sendResponse({ ok: false, error: "Missing Gemini API Key. Go to Advanced Options to set it." });
            return;
          }

          const systemInstruction = 
            "You are an expert full-stack developer specializing in modern React, Vite, and Tailwind CSS.\n" +
            "Your goal is to satisfy the user's request by writing clean, modular, and responsive code.\n\n" +
            "CRITICAL: You must return ONLY a JSON array of files. Each object in the array must contain 'name' " +
            "(the relative path of the file starting from 'src/', such as 'src/components/Todo.tsx' or 'src/App.tsx') " +
            "and 'content' (the complete source code of the file). Do not write any markdown blocks, do not explain the code, " +
            "and do not write any text outside of the raw valid JSON array. Do not use backticks or wrapping around the array.";

          const contentPrompt = existingCodeContext
            ? `Existing project files context:\n${JSON.stringify(existingCodeContext)}\n\nUser Request: ${prompt}\n\nGenerate the complete updated files as a JSON array.`
            : `User Request: ${prompt}\n\nGenerate the complete files for this request as a JSON array of file paths and file contents.`;

          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: contentPrompt }] }],
              systemInstruction: { parts: [{ text: systemInstruction }] },
              generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
            })
          });

          if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`Google Gemini API error (HTTP ${response.status}): ${errBody}`);
          }

          const data = await response.json();
          let responseText = "";
          try {
            responseText = data.candidates[0].content.parts[0].text;
          } catch (e) {
            throw new Error("Invalid response format from Gemini API");
          }

          try {
            resultFiles = JSON.parse(responseText.trim());
          } catch (e) {
            const cleanText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
            resultFiles = JSON.parse(cleanText);
          }
        } else {
          // Proxy mode - use the deployment origin
          const hostUrl = msg.hostUrl || "https://ais-dev-7yxdv4p4a6j2rirlvkemgo-566141703547.europe-west2.run.app";
          const proxyUrl = `${hostUrl.replace(/\/$/, "")}/api/gemini`;
          
          const response = await fetch(proxyUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, existingCodeContext })
          });

          if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Proxy error (HTTP ${response.status}): ${errText}`);
          }

          const data = await response.json();
          if (!data.success) {
            throw new Error(data.error || "Proxy returned unsuccessful state");
          }
          resultFiles = data.files;
        }

        sendResponse({ ok: true, files: resultFiles });
      } catch (err) {
        sendResponse({ ok: false, error: err.message || "Failed to generate files via Gemini" });
      }
    })();
    return true;
  }

  if (msg && msg.action === "writeProjectFiles") {
    (async () => {
      try {
        // Attempt to forward to content script first to use correct Origin/Cookies context
        const forwardedSuccess = await new Promise((resolve) => {
          chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            if (!tabs || !tabs[0]) {
              resolve({ success: false, error: "No active tab" });
              return;
            }
            chrome.tabs.sendMessage(tabs[0].id, {
              action: "writeProjectFilesPage",
              projectId: msg.projectId,
              token: msg.token,
              files: msg.files
            }, function(resp) {
              const err = chrome.runtime.lastError;
              if (err) {
                resolve({ success: false, error: err.message });
              } else {
                resolve(resp || { success: false, error: "Empty response" });
              }
            });
          });
        });

        if (forwardedSuccess && forwardedSuccess.success) {
          sendResponse({ success: true });
          return;
        }

        console.log("[Background] Page context write failed or tab not ready. Falling back to background fetch. Error:", forwardedSuccess ? forwardedSuccess.error : "");

        const payload = {
          files: msg.files.map(f => ({
            path: f.name,
            content: f.content
          }))
        };

        const domains = ["https://api.lovable.dev", "https://lovable-api.com"];
        const methods = ["POST", "PATCH", "PUT"];
        let resp = null;
        let lastError = "All write attempts failed";

        for (const domain of domains) {
          const url = domain + "/projects/" + msg.projectId + "/source-code";
          for (const method of methods) {
            try {
              resp = await fetch(url, {
                method: method,
                headers: {
                  "Authorization": "Bearer " + msg.token,
                  "Content-Type": "application/json",
                  "Accept": "application/json"
                },
                body: JSON.stringify(payload)
              });
              if (resp.ok) {
                break;
              } else {
                const errText = await resp.text();
                lastError = "Lovable API returned HTTP " + resp.status + " (" + method + " on " + domain + "): " + errText;
              }
            } catch (e) {
              lastError = "Fetch failed (" + method + " on " + domain + "): " + (e.message || String(e));
            }
          }
          if (resp && resp.ok) break;
        }

        if (!resp || !resp.ok) {
          throw new Error(lastError);
        }

        sendResponse({ success: true });
      } catch (err) {
        sendResponse({ success: false, error: err.message || "API write failed" });
      }
    })();
    return true;
  }

  if (msg && msg.action === "readCookies") {
    collectLovableCookies(function(cookies) {
      var tokens = extractJwtTokensFromCookies(cookies);
      var foundTokens = tokens.map(function(token, index) {
        return { token: token, cookieName: "scan-" + index, httpOnly: false };
      });
      sendResponse({ success: foundTokens.length > 0, tokens: foundTokens });
    });
    return true;
  }

  if (msg && msg.action === "syncLovableAuth") {
    syncLovableAuth(msg.tabUrl || "", msg.projectId || "", function(result) {
      sendResponse(result || { ok: false });
    });
    return true;
  }

  if (msg && msg.action === "getLovableCookies") {
    chrome.cookies.getAll({ domain: "lovable.dev" }, function (cookies) {
      var parts = [];
      if (cookies && cookies.length) {
        for (var i = 0; i < cookies.length; i++) {
          var c = cookies[i];
          if (c && c.name && typeof c.value === "string") {
            parts.push(c.name + "=" + c.value);
          }
        }
      }
      sendResponse({ ok: true, cookie: parts.join("; ") });
    });
    return true;
  }

  if (msg && msg.action === "downloadProject") {
    (async function () {
      try {
        var apiUrl = "https://lovable-api.com/projects/" + msg.projectId + "/source-code";
        var resp = await fetch(apiUrl, {
          method: "GET",
          headers: {
            "Authorization": "Bearer " + msg.token,
            "Accept": "application/json"
          }
        });
        if (!resp.ok) {
          sendResponse({ success: false, error: "API returned " + resp.status });
          return;
        }
        var data = await resp.json();
        sendResponse({ success: true, files: data.files || [] });
      } catch (err) {
        sendResponse({ success: false, error: err.message || "Download failed" });
      }
    })();
    return true;
  }

  if (msg && msg.action === "sendPromptToLovable") {
    findLovableProjectTab(function(tab) {
      if (!tab) {
        sendResponse({ ok: false, error: "Please open a Lovable project tab first." });
        return;
      }
      chrome.tabs.sendMessage(tab.id, { action: "sendPromptToLovable", message: msg.message }, function(resp) {
        if (chrome.runtime.lastError) {
          sendResponse({ ok: false, error: "Could not communicate with the Lovable tab: " + chrome.runtime.lastError.message });
          return;
        }
        sendResponse(resp || { ok: true });
      });
    });
    return true;
  }
});
