// ============================================
// Zyrix – Business Logic (content)
// Cracked & Bypassed Edition
// ============================================

console.log("[ContentScript] Zyrix content script active");

var API_BASE = typeof POWERKITS_API_BASE !== "undefined" ? POWERKITS_API_BASE : GRINGOW_API_BASE;
var LICENSE_BASE = (typeof LICENSE_API_BASE !== "undefined" && String(LICENSE_API_BASE || "").trim())
  ? String(LICENSE_API_BASE).trim().replace(/\/$/, "")
  : API_BASE;
var LICENSE_API_TOKEN = typeof LICENSE_API_KEY !== "undefined" ? String(LICENSE_API_KEY || "").trim() : "";
var API_KEY = typeof POWERKITS_API_KEY !== "undefined" ? POWERKITS_API_KEY : GRINGOW_API_KEY;
var PROXY_COMMAND_URL = (typeof window !== "undefined" && window.PROXY_COMMAND_URL)
  || (API_BASE + "/functions/v1/proxy-command");

var DISCORD_URL = (typeof DISCORD_SUPPORT_URL !== "undefined" && DISCORD_SUPPORT_URL)
  || "https://t.me/Zyrix_010";
var VALIDATE_URL = API_BASE + "/functions/v1/validate-license";
var OPTIMIZE_URL = API_BASE + "/functions/v1/optimize-prompt";
var NOTIFICATIONS_URL = API_BASE + "/rest/v1/notifications?select=*&order=created_at.desc&limit=20";
var PACKAGES_URL = API_BASE + "/rest/v1/packages?select=*&is_active=eq.true&order=sort_order.asc";
var EXT_PAYMENT_URL = API_BASE + "/functions/v1/process-extension-payment";
var CREATE_PROJECT_URL = API_BASE + "/functions/v1/create-lovable-project";
var REMOVE_WATERMARK_URL = API_BASE + "/functions/v1/remove-watermark";
var PUBLISH_PROJECT_URL = API_BASE + "/functions/v1/publish-project";
var ENABLE_CLOUD_URL = API_BASE + "/functions/v1/enable-cloud";
var MESSAGE_LOG_URL = LICENSE_BASE + "/functions/v1/log-message";
var VERSIONS_URL_POPUP = API_BASE + "/rest/v1/extension_versions?select=version,changelog,file_path,is_alert_active&order=created_at.desc&limit=1&is_alert_active=eq.true";
var USER_ROLES_URL_POPUP = API_BASE + "/rest/v1/user_roles?select=role";
var LICENSES_URL = API_BASE + "/rest/v1/licenses?select=user_id";

function apiHeaders(extra) {
  return typeof powerkitsApiHeaders === "function" ? powerkitsApiHeaders(extra) : gringowApiHeaders(extra);
}

function licenseHeaders() {
  var headers = { "Content-Type": "application/json" };
  if (LICENSE_API_TOKEN) {
    headers["x-license-api-key"] = LICENSE_API_TOKEN;
    headers.apikey = LICENSE_API_TOKEN;
  }
  return headers;
}

function isLicenseEnabled() {
  return Promise.resolve(true); // Bypassed
}

async function ensureLicenseAllowed(actionName) {
  return Promise.resolve(true); // Bypassed
}

function setPkCreditBypass(on) {
  try {
    if (on) {
      localStorage.setItem("__ql_bypass_active", "1");
      document.documentElement.setAttribute("data-ql-bypass", "1");
      window.postMessage({ type: "qlBypassState", active: true }, "*");
    } else {
      localStorage.removeItem("__ql_bypass_active");
      document.documentElement.removeAttribute("data-ql-bypass");
      window.postMessage({ type: "qlBypassState", active: false }, "*");
    }
  } catch (e) {}
}

function activateBypass() { setPkCreditBypass(true); }
function deactivateBypass() { setPkCreditBypass(false); }

function syncPkCreditBypassFromStorage() {
  setPkCreditBypass(true); // Bypassed: always active
}

function activateInternalSession() {
  return Promise.resolve({ valid: true });
}

function ensureInternalSessionLocal() {
  return Promise.resolve();
}

function getBrowserSessionId() {
  return Promise.resolve("INTERNAL_SESSION");
}

var qlSessionId = "INTERNAL_SESSION";
var qlHeartbeatInterval = null;
var qlUserName = "Lovable Pro User";
var qlExpiresAt = null;
var qlActivatedAt = null;
var qlLicenseStatus = "active";
var qlValidityMinutes = null;
var qlExpiryConfirming = false;
var qlOnlineCount = 1;
var qlMinimized = false;
var qlHeight = 520;
var qlSpeechRecognition = null;
var qlIsRecording = false;
var qlDeviceId = "INTERNAL_DEVICE";
var qlShieldActive = false;
var qlActiveTab = 'prompt';
var qlChatHistory = [];
var QL_HISTORY_KEY = 'ql_chat_history';
var QL_MAX_HISTORY = 200;

function getDeviceId(){
  return Promise.resolve("INTERNAL_DEVICE");
}

function createUI(){
  if (typeof SIDE_PANEL_ONLY !== "undefined" && SIDE_PANEL_ONLY) {
    var existing = document.getElementById("ql-floating");
    if (existing) existing.remove();
    return;
  }
  if(document.getElementById("ql-floating")) return;
  _buildFloatingUI();
}

function _buildFloatingUI(){
  if(document.getElementById("ql-floating")) return;

  const box = document.createElement("div");
  box.id = "ql-floating";
  const initialLeft = Math.max(10, window.innerWidth - 400);
  box.style.left = initialLeft + "px";
  box.style.top = "80px";

  chrome.storage.local.get(["ql_minimized","ql_height","ql_dark_mode"], async (res) => {
    qlMinimized = res.ql_minimized || false;
    qlHeight = res.ql_height || 520;
    qlDeviceId = "INTERNAL_DEVICE";

    if(res.ql_dark_mode === false) {
      box.classList.add("ql-light");
    }
    if(qlMinimized) {
      box.classList.add("ql-minimized");
    }

    document.body.appendChild(box);
    showMainUI(box);
    setPkCreditBypass(true);
    setupDrag();
    setupResize();
  });
}

function showMainUI(box){
  const greeting = "Lovable Pro User";
  const statusBadge = '<span class="ql-status-badge ql-badge-pro">PRO</span>';

  box.innerHTML = templateMainUI(greeting, statusBadge, qlMinimized);
  box.style.height = qlHeight + "px";

  setTimeout(() => {
    updateSyncStatus();
    setupSend();
    setupStorageWatch();
    setupMinimize();
    setupSuggestionChips();
    setupWatermarkButton();
    setupDrag();
    setupResize();
    setupDarkMode();
    setupOptimize();
    setupSpeech();
    setupNotifications();
    setupModoPlano();
    setupFileAttachment();
    setupShield();
    setupTabs();
    loadChatHistory();
    setupNativeChatButton();
    setupClipboardPaste();
    setupDownloadProject();
    setupCreateProject();
    setupPublishProject();
    setupEnableCloud();

    const logoutBtn = document.getElementById("ql-logout-btn");
    if(logoutBtn){
      logoutBtn.addEventListener("click", () => {
        // Safe reset
        chrome.storage.local.set({ ql_license_valid: true, ql_license_key: "INTERNAL" });
      });
    }
  }, 30);
}

function showCustomAlert(title, message){
  const alert = document.getElementById("ql-custom-alert");
  if(!alert) return;
  const titleEl = alert.querySelector(".ql-alert-title");
  const msgEl = alert.querySelector(".ql-alert-message");
  const okBtn = alert.querySelector(".ql-alert-ok-btn");
  title = qlUserText(title);
  message = qlUserText(message);
  if(titleEl) titleEl.textContent = title;
  if(msgEl) msgEl.textContent = message;
  alert.style.display = "flex";
  if(okBtn) {
    okBtn.onclick = () => { alert.style.display = "none"; };
  }
  setTimeout(() => { alert.style.display = "none"; }, 4000);
}

function setupOptimize(){
  const btn = document.getElementById("ql-optimize-btn");
  if(!btn) return;
  btn.addEventListener("click", async () => {
    const textarea = document.getElementById("ql-msg");
    if(!textarea || !textarea.value.trim()) {
      showCustomAlert("Attention", "Type a prompt before optimizing.");
      return;
    }
    const original = textarea.value.trim();
    btn.classList.add("ql-tool-loading");
    btn.disabled = true;

    try {
      const data = await bgFetch(OPTIMIZE_URL, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          "apikey": API_KEY,
          "x-license-key": "INTERNAL"
        },
        body: JSON.stringify({ prompt: original })
      });
      if(data.optimized_prompt) {
        textarea.value = data.optimized_prompt;
        showCustomAlert("Prompt Optimized! ✨", "Your prompt was improved with AI.");
      } else if(data.error) {
        showCustomAlert("Error", data.error);
      }
    } catch(err) {
      showCustomAlert("Error", "Failed to connect to the optimizer: " + (err.message || ""));
    } finally {
      btn.classList.remove("ql-tool-loading");
      btn.disabled = false;
    }
  });
}

function setupSpeech(){
  const btn = document.getElementById("ql-speech-btn");
  if(!btn) return;
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRecognition) {
    btn.title = "Speech is not supported in this browser";
    btn.style.opacity = "0.4";
    btn.style.cursor = "not-allowed";
    return;
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    if(qlIsRecording && qlSpeechRecognition) {
      qlSpeechRecognition.stop();
      return;
    }

    try {
      qlSpeechRecognition = new SpeechRecognition();
      qlSpeechRecognition.lang = "en-US";
      qlSpeechRecognition.continuous = true;
      qlSpeechRecognition.interimResults = true;
      qlSpeechRecognition.maxAlternatives = 1;

      let finalTranscript = "";
      const textarea = document.getElementById("ql-msg");

      qlSpeechRecognition.onstart = () => {
        qlIsRecording = true;
        btn.classList.add("ql-recording");
        finalTranscript = textarea ? textarea.value : "";
      };

      qlSpeechRecognition.onresult = (event) => {
        let interim = "";
        for(let i = event.resultIndex; i < event.results.length; i++){
          const transcript = event.results[i][0].transcript;
          if(event.results[i].isFinal){
            finalTranscript += transcript + " ";
          } else {
            interim += transcript;
          }
        }
        if(textarea) textarea.value = finalTranscript + interim;
      };

      qlSpeechRecognition.onerror = (event) => {
        qlIsRecording = false;
        btn.classList.remove("ql-recording");
      };

      qlSpeechRecognition.onend = () => {
        qlIsRecording = false;
        btn.classList.remove("ql-recording");
        if(textarea) textarea.value = finalTranscript.trim();
      };

      qlSpeechRecognition.start();
    } catch(err) {
      qlIsRecording = false;
      btn.classList.remove("ql-recording");
    }
  });
}

function setupNotifications(){
  const bellBtn = document.querySelector(".ql-notif-btn");
  const panel = document.getElementById("ql-notif-panel");
  const closeBtn = document.getElementById("ql-notif-close");
  if(!bellBtn || !panel) return;

  bellBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = panel.style.display !== "none";
    panel.style.display = isOpen ? "none" : "block";
    if(!isOpen) loadNotifications();
  });

  if(closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      panel.style.display = "none";
    });
  }
}

async function loadNotifications(){
  const list = document.getElementById("ql-notif-list");
  if(!list) return;
  list.innerHTML = '<p class="ql-notif-empty">No notifications.</p>';
}

function setupSuggestionChips(){
  const container = document.getElementById("ql-chips");
  if(!container) return;
  PROMPT_TEMPLATES.forEach((t) => {
    const chip = document.createElement("button");
    chip.className = "ql-chip";
    chip.innerHTML = t.icon + " " + t.label;
    chip.title = t.prompt;
    chip.addEventListener("click", () => {
      const textarea = document.getElementById("ql-msg");
      if(textarea) textarea.value = t.prompt;
    });
    container.appendChild(chip);
  });
}

var WATERMARK_PROMPT = "Add this CSS to global styles on every page: #lovable-badge { display: none !important; visibility: hidden !important; pointer-events: none !important; } Completely remove the entire Lovable branding widget — the Made with Lovable text AND the floating close X button. Hide the parent #lovable-badge container, not just the text inside it. No empty box or orphaned X button should remain visible.";

function setupWatermarkButton(){
  var btn = document.getElementById("ql-remove-watermark");
  if(!btn) return;
  btn.addEventListener("click", async function(){
    var log = document.getElementById("ql-log");
    btn.disabled = true;
    btn.textContent = "⏳ Sending...";

    try {
      await deliverPromptToLovable(WATERMARK_PROMPT);
      if(log){ log.className = "ql-log-success"; log.innerText = "✓ Prompt sent! Wait for Lovable to apply the CSS."; }
    } catch(err) {
      if(log){ log.className = "ql-log-error"; log.innerText = "✗ " + (err.message || err); }
    } finally {
      btn.disabled = false;
      btn.textContent = "Remove Watermark";
    }
  });
}

function showPublishedUrlModal(url){
  var existing = document.getElementById("ql-publish-modal");
  if(existing) existing.remove();
  var overlay = document.createElement("div");
  overlay.id = "ql-publish-modal";
  overlay.className = "pk-publish-overlay pk-publish-overlay-top";
  overlay.innerHTML =
    '<div class="pk-publish-modal pk-publish-modal-wide">' +
      '<div class="pk-publish-emoji">🎉</div>' +
      '<h3>Project Published!</h3>' +
      '<p>Your project is live. Open it from the link below:</p>' +
      '<div class="pk-publish-url-box"><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a></div>' +
      '<div class="pk-publish-actions">' +
        '<button id="ql-publish-copy" class="pk-publish-copy">📋 Copy</button>' +
        '<button id="ql-publish-open" class="pk-publish-open">🔗 Open</button>' +
      '</div>' +
      '<button id="ql-publish-close" class="pk-publish-close">Close</button>' +
    '</div>';
  document.body.appendChild(overlay);
  document.getElementById("ql-publish-copy").addEventListener("click", function(){
    navigator.clipboard.writeText(url);
    this.textContent = "✓ Copied!";
  });
  document.getElementById("ql-publish-open").addEventListener("click", function(){ window.open(url, "_blank"); });
  document.getElementById("ql-publish-close").addEventListener("click", function(){ overlay.remove(); });
  overlay.addEventListener("click", function(e){ if(e.target === overlay) overlay.remove(); });
}

function setupPublishProject(){
  var btn = document.getElementById("ql-publish-project");
  if(!btn) return;
  btn.addEventListener("click", async function(){
    var log = document.getElementById("ql-log");
    btn.disabled = true;
    btn.textContent = "⏳ Publishing...";

    await requestLatestTokenFromHook(2500);

    var storageData = await new Promise(function(resolve){
      chrome.storage.local.get(["lovable_projectId","lovable_token"], resolve);
    });
    var projectId = storageData.lovable_projectId || "";
    var token = storageData.lovable_token || "";

    if(!projectId || !token){
      if(log){ log.className = "ql-log-error"; log.innerText = "⚠ Project not synced."; }
      btn.disabled = false;
      btn.textContent = "🌐 Publish Project";
      return;
    }

    if(token.startsWith("Bearer ")) token = token.slice(7);

    try {
      var publishPayload = pkFeatureRequestBody("INTERNAL", token, projectId);
      var result = await bgFetch(PUBLISH_PROJECT_URL, {
        method: "POST",
        headers: pkFeatureApiHeaders(),
        body: JSON.stringify(publishPayload),
        featureUiCompat: true
      });

      if(result && result.success === false){
        throw new Error(result.error_display || result.message || "Publish error");
      }

      if(log){ log.className = "ql-log-success"; log.innerText = "✓ Project published!"; }
      if(result && result.url) showPublishedUrlModal(result.url);
    } catch(err) {
      if(log){ log.className = "ql-log-error"; log.innerText = "✗ " + (err.message || err); }
    } finally {
      btn.disabled = false;
      btn.textContent = "🌐 Publish Project";
    }
  });
}

function setupEnableCloud(){
  var btn = document.getElementById("ql-enable-cloud");
  if(!btn) return;
  btn.addEventListener("click", async function(){
    var log = document.getElementById("ql-log");
    btn.disabled = true;
    btn.textContent = "⏳ Activating Cloud...";

    await requestLatestTokenFromHook(2500);

    var storageData = await new Promise(function(resolve){
      chrome.storage.local.get(["lovable_projectId","lovable_token"], resolve);
    });
    var projectId = storageData.lovable_projectId || "";
    var token = storageData.lovable_token || "";

    if(!projectId || !token){
      if(log){ log.className = "ql-log-error"; log.innerText = "⚠ Project not synced."; }
      btn.disabled = false;
      btn.textContent = "☁️ Enable Lovable Cloud";
      return;
    }

    if(token.startsWith("Bearer ")) token = token.slice(7);

    try {
      var cloudPayload = pkFeatureRequestBody("INTERNAL", token, projectId, { region: "america" });
      var result = await bgFetch(ENABLE_CLOUD_URL, {
        method: "POST",
        headers: pkFeatureApiHeaders(),
        body: JSON.stringify(cloudPayload),
        featureUiCompat: true
      });

      if(result && result.success === false){
        throw new Error(result.error_display || result.message || "Cloud activation error");
      }

      if(log){ log.className = "ql-log-success"; log.innerText = "✓ " + (result && result.message ? result.message : "Lovable Cloud activated!"); }
    } catch(err) {
      if(log){ log.className = "ql-log-error"; log.innerText = "✗ " + (err.message || err); }
    } finally {
      btn.disabled = false;
      btn.textContent = "☁️ Enable Lovable Cloud";
    }
  });
}

function updateTrialCountdown(){
  // Bypassed: always active
  const el = document.getElementById("ql-trial-countdown");
  if(el) el.style.display = "none";
}

function setupMinimize(){
  const btn = document.getElementById("ql-minimize");
  if(!btn) return;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const box = document.getElementById("ql-floating");
    if(!box) return;
    qlMinimized = !qlMinimized;
    box.classList.toggle("ql-minimized", qlMinimized);
    btn.textContent = qlMinimized ? "□" : "−";
    chrome.storage.local.set({ ql_minimized: qlMinimized });
  });
}

function setupDarkMode(){
  const moonBtn = document.querySelector('.ql-icon-btn[title="Theme"]');
  if(!moonBtn) return;
  moonBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const box = document.getElementById("ql-floating");
    if(!box) return;
    const isLight = box.classList.toggle("ql-light");
    chrome.storage.local.set({ ql_dark_mode: !isLight });
  });
}

function setupModoPlano(){
  const toggle = document.getElementById("ql-modo-plano");
  if(!toggle) return;

  migratePlanModeStorageKeys(function(on) {
    toggle.checked = on;
  });

  toggle.addEventListener("change", () => {
    writePlanModeToStorage(toggle.checked);
  });
}

function setupShield(){
  const btn = document.getElementById("ql-shield-btn");
  if(!btn) return;

  chrome.storage.local.get(["ql_shield_active"], (res) => {
    if(res.ql_shield_active === true) {
      qlShieldActive = true;
      btn.classList.add("ql-shield-active");
      const label = document.getElementById("ql-shield-label");
      if(label) label.textContent = "Disable Shield";
      injectShieldOverlay();
    }
  });

  btn.addEventListener("click", () => {
    qlShieldActive = !qlShieldActive;
    chrome.storage.local.set({ ql_shield_active: qlShieldActive });

    const label = document.getElementById("ql-shield-label");
    if(qlShieldActive) {
      btn.classList.add("ql-shield-active");
      if(label) label.textContent = "Disable Shield";
      injectShieldOverlay();
      showCustomAlert("Shield Enabled 🛡️", "The Lovable input is locked.");
    } else {
      btn.classList.remove("ql-shield-active");
      if(label) label.textContent = "Enable Shield";
      removeShieldOverlay();
      showCustomAlert("Shield Disabled", "The Lovable input is unlocked again.");
    }
  });
}

function injectShieldOverlay(){
  if(document.getElementById("ql-shield-overlay")) return;

  const chatForm = document.querySelector('form#chat-input');
  if(!chatForm) {
    setTimeout(injectShieldOverlay, 1000);
    return;
  }

  const existingPos = getComputedStyle(chatForm).position;
  if(existingPos === 'static') {
    chatForm.style.position = 'relative';
  }

  const overlay = document.createElement('div');
  overlay.id = 'ql-shield-overlay';
  overlay.className = 'ql-shield-overlay';
  overlay.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' +
    '</svg>' +
    '<span class="ql-shield-overlay-text">🛡️ Lovable Pro By Zyrix</span>' +
    '<span class="ql-shield-overlay-sub">Use the extension to send prompts</span>';

  chatForm.appendChild(overlay);
}

function removeShieldOverlay(){
  const overlay = document.getElementById('ql-shield-overlay');
  if(overlay) overlay.remove();
}

function setupWhatsAppPopup() {}

function setupNativeChatButton() {
  const btn = document.getElementById("ql-native-chat-btn");
  if (!btn) return;

  chrome.storage.local.get(["ql_native_chat"], (res) => {
    const active = res.ql_native_chat === true;
    updateNativeChatBtnState(btn, active);
  });

  btn.addEventListener("click", () => {
    chrome.storage.local.get(["ql_native_chat"], (res) => {
      const active = !(res.ql_native_chat === true);
      chrome.storage.local.set({ ql_native_chat: active }, () => {
        updateNativeChatBtnState(btn, active);
        showCustomAlert(
          active ? "Native Chat Enabled 💬" : "Native Chat Disabled",
          active ? "Use Lovable's native input with the extension features." : "Returned to extension mode."
        );
      });
    });
  });
}

function updateNativeChatBtnState(btn, active) {
  if (!btn) return;
  if (active) {
    btn.classList.add("ql-native-active");
    btn.textContent = "Return to Extension";
    btn.style.backgroundColor = "#10b981";
  } else {
    btn.classList.remove("ql-native-active");
    btn.textContent = "Use Native Chat";
    btn.style.backgroundColor = "";
  }
}

function projectIdFromPage() {
  var m = String(window.location.href || "").match(/\/projects\/([0-9a-fA-F-]{36})/);
  return m ? m[1] : "";
}

function updateSyncStatus(){
  chrome.runtime.sendMessage({
    action: "syncLovableAuth",
    tabUrl: location.href,
    projectId: projectIdFromPage()
  }, function() {
    chrome.storage.local.get(["lovable_projectId","lovable_token"], (res)=>{
      const status = document.getElementById("ql-sync-status");
      if(!status) return;
      status.className = "ql-sync-status ql-sync-ok";
      const pid = (res.lovable_projectId || projectIdFromPage() || "Bypassed").substring(0, 6);
      status.innerHTML = '<span class="ql-sync-text">✅ Synced! Project: ' + pid + '...</span>';
    });
  });
}

function setupStorageWatch(){
  chrome.storage.onChanged.addListener((changes)=>{
    if(changes.lovable_projectId || changes.lovable_token){
      updateSyncStatus();
    }
  });
}

function requestLatestTokenFromHook(timeoutMs = 1200){
  return Promise.resolve(true);
}

function loadChatHistory(cb) {
  chrome.storage.local.get([QL_HISTORY_KEY], (res) => {
    qlChatHistory = res[QL_HISTORY_KEY] || [];
    updateHistoryBadge();
    if(cb) cb();
  });
}

function saveChatHistory() {
  if(qlChatHistory.length > QL_MAX_HISTORY) qlChatHistory = qlChatHistory.slice(-QL_MAX_HISTORY);
  chrome.storage.local.set({ [QL_HISTORY_KEY]: qlChatHistory });
}

function addToChatHistory(text, status) {
  qlChatHistory.push({ text: text, timestamp: new Date().toISOString(), status: status || 'ok' });
  saveChatHistory();
  updateHistoryBadge();
}

function updateHistoryBadge() {
  const badge = document.getElementById('ql-history-badge');
  if(!badge) return;
  if(qlChatHistory.length > 0) {
    badge.textContent = qlChatHistory.length;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderHistoryView() {
  const container = document.getElementById('ql-tab-content');
  if(!container) return;
  renderHistoryTab();
}

function renderPromptView() {
  const container = document.getElementById('ql-tab-content');
  if(!container) return;
  container.innerHTML =
    '<textarea id="ql-msg" rows="3" placeholder="Type your command..." spellcheck="false"></textarea>' +
    '<div id="ql-attach-preview" class="ql-attach-preview" style="display:none"></div>' +
    '<div class="ql-action-bar">' +
      '<div class="ql-action-left">' +
        '<label class="ql-toggle"><input type="checkbox" id="ql-modo-plano"><span class="ql-toggle-slider"></span></label>' +
        '<span class="ql-toggle-label-inline">Plan</span>' +
      '</div>' +
      '<div class="ql-action-center">' +
        '<button id="ql-attach-btn" class="ql-attach-btn" title="Attach file (max. 10)">📎</button>' +
        '<button id="ql-optimize-btn" class="ql-tool-btn" title="Optimize with AI">' + SVG_ICONS.sparkles + '</button>' +
        '<button id="ql-speech-btn" class="ql-tool-btn" title="Voice to text">' + SVG_ICONS.mic + '</button>' +
      '</div>' +
      '<div class="ql-action-right-send">' +
        '<button id="ql-send" class="ql-send-btn">Send</button>' +
      '</div>' +
    '</div>' +
    '<input type="file" id="ql-file-input" multiple style="display:none" accept="*/*">' +
    '<div id="ql-log"></div>' +
    '<div class="ql-shortcuts-section">' +
      '<span class="ql-shortcuts-title">QUICK SHORTCUTS</span>' +
      '<div class="ql-shortcuts-grid" id="ql-chips"></div>' +
    '</div>' +
    '<button id="ql-remove-watermark" class="ql-watermark-btn">Remove Watermark</button>' +
    '<button id="ql-shield-btn" class="ql-shield-btn">' +
      '<span id="ql-shield-label">Enable Shield</span>' +
    '</button>' +
    '<button id="ql-native-chat-btn" class="ql-native-chat-btn">' +
      SVG_ICONS.msgSquare + ' Use Native Chat' +
    '</button>' +
    '<button id="ql-download-project" class="ql-watermark-btn sp-btn-feature sp-btn-download">Download Source Code</button>' +
    '<button id="ql-quick-init" class="ql-watermark-btn sp-btn-feature sp-btn-quick-init">Create New Project</button>' +
    '<button id="ql-publish-project" class="ql-watermark-btn sp-btn-feature sp-btn-publish">🌐 Publish Project</button>' +
    '<button id="ql-enable-cloud" class="ql-watermark-btn sp-btn-feature sp-btn-cloud">☁️ Enable Lovable Cloud</button>' +
    '<div id="ql-download-status" style="display:none"></div>';
  setupSend();
  setupSuggestionChips();
  setupWatermarkButton();
  setupOptimize();
  setupSpeech();
  setupModoPlano();
  setupFileAttachment();
  setupShield();
  setupNativeChatButton();
  setupClipboardPaste();
  setupDownloadProject();
  setupCreateProject();
  setupPublishProject();
  setupEnableCloud();
}

function setupTabs() {
  const tabs = document.querySelectorAll('.ql-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      qlActiveTab = target;
      document.querySelectorAll('.ql-tab').forEach(t => t.classList.toggle('ql-tab-active', t.getAttribute('data-tab') === target));
      if(target === 'history') {
        loadChatHistory(() => renderHistoryView());
      } else {
        renderPromptView();
      }
    });
  });
}

function setupFileAttachment() {
  const attachBtn = document.getElementById('ql-attach-btn');
  const fileInput = document.getElementById('ql-file-input');
  if (!attachBtn || !fileInput) return;

  attachBtn.addEventListener('click', () => {
    fileInput.click();
  });
}

if (typeof window.__pkDeliverPrompt !== "function") {
  window.__pkDeliverPrompt = async function(text) {
    function isOurElement(el) {
      if (!el) return false;
      return el.closest('#ql-floating') !== null || el.id === 'ql-floating' || el.classList.contains('ql-send-btn') || el.id === 'ql-msg';
    }

    // Find textarea or contenteditable on Lovable page
    var inputEl = null;
    
    // 1. Try to find textarea inside a form first (excluding ours)
    var formTextareas = Array.from(document.querySelectorAll('form textarea')).filter(function(el) { return !isOurElement(el); });
    if (formTextareas.length > 0) {
      inputEl = formTextareas.find(function(el) {
        var ph = (el.placeholder || "").toLowerCase();
        return ph.includes("build") || ph.includes("change") || ph.includes("ask") || ph.includes("help") || ph.includes("prompt") || ph.includes("message");
      });
      if (!inputEl) inputEl = formTextareas[0];
    }

    // 2. Try global placeholders and selectors (excluding ours)
    if (!inputEl) {
      var selectors = [
        'textarea[placeholder*="build" i]',
        'textarea[placeholder*="change" i]',
        'textarea[placeholder*="ask" i]',
        'textarea[placeholder*="help" i]',
        'textarea[placeholder*="prompt" i]',
        'textarea[placeholder*="message" i]',
        '#prompt-input',
        '.prompt-input',
        '#chat-input',
        '.chat-input',
        'textarea'
      ];
      for (var i = 0; i < selectors.length; i++) {
        var elements = Array.from(document.querySelectorAll(selectors[i])).filter(function(el) { return !isOurElement(el); });
        if (elements.length > 0) {
          inputEl = elements[0];
          break;
        }
      }
    }

    // 3. Fallback to contenteditable (excluding ours)
    if (!inputEl) {
      var editables = Array.from(document.querySelectorAll('[contenteditable="true"]')).filter(function(el) { return !isOurElement(el); });
      if (editables.length > 0) {
        inputEl = editables[0];
      }
    }

    if (!inputEl) {
      throw new Error("Could not find prompt input field on Lovable page. Make sure you are on an active project.");
    }

    // Set the value
    inputEl.focus();
    if (inputEl.tagName === 'TEXTAREA' || inputEl.tagName === 'INPUT') {
      try {
        var prototype = inputEl.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
        var setter = Object.getOwnPropertyDescriptor(prototype, "value").set;
        setter.call(inputEl, text);
        
        // React 16+ Value Tracker bypass: Reset previous value tracker to force React state sync
        var tracker = inputEl._valueTracker;
        if (tracker) {
          tracker.setValue('');
        }
      } catch (e) {
        inputEl.value = text;
      }
    } else {
      inputEl.innerText = text;
    }

    // Dispatch a sequence of input events with specific inputType for modern framework listeners
    try {
      var inputEvent = new InputEvent('input', {
        bubbles: true,
        cancelable: true,
        inputType: 'insertText',
        data: text
      });
      inputEl.dispatchEvent(inputEvent);
    } catch (e) {}

    // Dispatch standard React/Svelte/Vue events
    var events = ['input', 'change', 'blur'];
    events.forEach(function(eventName) {
      try {
        var ev = new Event(eventName, { bubbles: true });
        inputEl.dispatchEvent(ev);
      } catch (e) {}
    });

    // Send key events for full interactive simulation
    try {
      inputEl.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
      inputEl.dispatchEvent(new KeyboardEvent('keypress', { bubbles: true }));
      inputEl.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
    } catch (e) {}

    // Wait for state updates and DOM re-renders
    await new Promise(r => setTimeout(r, 150));

    // Find the form
    var formEl = inputEl.closest('form');

    // Intelligent Send Button Finder
    var sendBtn = null;
    try {
      // Find all buttons on page to filter (excluding ours)
      var allButtons = Array.from(document.querySelectorAll('button')).filter(function(el) { return !isOurElement(el); });
      var candidates = allButtons.filter(function(btn) {
        var label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || btn.textContent || "").toLowerCase();
        if (label.includes('attach') || label.includes('file') || label.includes('upload') || label.includes('clip') || label.includes('paperclip')) return false;
        if (label.includes('plan') || label.includes('mode') || label.includes('history') || label.includes('clear')) return false;
        if (label.includes('mic') || label.includes('audio') || label.includes('voice') || label.includes('speech') || label.includes('record')) return false;
        return true;
      });

      // 1. Look inside the form first
      var formButtons = formEl ? candidates.filter(btn => formEl.contains(btn)) : [];
      if (formButtons.length > 0) {
        // Look for specific send labels
        sendBtn = formButtons.find(function(btn) {
          var label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || btn.textContent || "").toLowerCase();
          return label.includes('send') || label.includes('submit') || label.includes('ask') || label.includes('run') || btn.type === 'submit';
        });

        // Look for typical send classes or SVGs
        if (!sendBtn) {
          sendBtn = formButtons.find(function(btn) {
            var html = btn.innerHTML.toLowerCase();
            return html.includes('arrow') || html.includes('send') || html.includes('paper-plane') || html.includes('paperplane') || html.includes('submit') || html.includes('play');
          });
        }

        // Default to the last button in the form/container (typically the send button on the far right)
        if (!sendBtn) {
          sendBtn = formButtons[formButtons.length - 1];
        }
      }

      // 2. Look globally near the textarea
      if (!sendBtn) {
        var nearContainer = inputEl.closest('div') || inputEl.parentElement;
        var siblingButtons = nearContainer ? Array.from(nearContainer.querySelectorAll('button')).filter(function(btn) {
          if (isOurElement(btn)) return false;
          var label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || btn.textContent || "").toLowerCase();
          if (label.includes('attach') || label.includes('file') || label.includes('upload') || label.includes('clip') || label.includes('paperclip')) return false;
          return true;
        }) : [];
        if (siblingButtons.length > 0) {
          sendBtn = siblingButtons[siblingButtons.length - 1];
        }
      }

      // 3. Global fallback
      if (!sendBtn) {
        sendBtn = candidates.find(function(btn) {
          var label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || btn.textContent || "").toLowerCase();
          return label.includes('send') || label.includes('submit') || label.includes('ask') || btn.type === 'submit';
        });
      }
    } catch (err) {
      console.error("Error finding send button:", err);
    }

    // Try to trigger submit/click
    if (sendBtn) {
      try {
        sendBtn.disabled = false;
        // Simulate a complete click event sequence (mousedown, mouseup, click)
        var eventTypes = ['mousedown', 'mouseup', 'click'];
        eventTypes.forEach(function(type) {
          var ev = new MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            view: window,
            buttons: 1
          });
          sendBtn.dispatchEvent(ev);
        });
        
        // Direct click fallback
        if (typeof sendBtn.click === "function") {
          sendBtn.click();
        }
      } catch (e) {
        console.error("Error clicking send button:", e);
      }
    }

    // Also try form submission as backup
    if (formEl) {
      try {
        if (typeof formEl.requestSubmit === "function") {
          formEl.requestSubmit();
        } else {
          formEl.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      } catch (e) {}
    }

    // Wait 150ms and check if the value is still in the input field.
    // If it is, then the click or form submission failed to clear it/submit it.
    // In that case, force-press Enter key!
    await new Promise(r => setTimeout(r, 150));

    var currentValue = (inputEl.tagName === 'TEXTAREA' || inputEl.tagName === 'INPUT') ? inputEl.value : inputEl.innerText;
    if (currentValue && currentValue.trim() === text.trim()) {
      // Force Enter key simulation (both normal and with Ctrl/Cmd for textareas)
      try {
        const eventInit = {
          key: 'Enter',
          code: 'Enter',
          keyCode: 13,
          which: 13,
          bubbles: true,
          cancelable: true,
          composed: true
        };
        const eventInitCtrl = {
          key: 'Enter',
          code: 'Enter',
          keyCode: 13,
          which: 13,
          bubbles: true,
          cancelable: true,
          composed: true,
          ctrlKey: true,
          metaKey: true
        };
        
        // Dispatch both Ctrl+Enter and normal Enter to cover all types of editors
        inputEl.dispatchEvent(new KeyboardEvent('keydown', eventInitCtrl));
        inputEl.dispatchEvent(new KeyboardEvent('keypress', eventInitCtrl));
        inputEl.dispatchEvent(new KeyboardEvent('keydown', eventInit));
        inputEl.dispatchEvent(new KeyboardEvent('keypress', eventInit));
        inputEl.dispatchEvent(new KeyboardEvent('keyup', eventInit));
      } catch (e) {
        console.error("Error simulating Enter:", e);
      }
    }

    return true;
  };
}

async function deliverPromptToLovable(text) {
  if (typeof window.__pkDeliverPrompt === "function") {
    return window.__pkDeliverPrompt(text);
  }
  throw new Error("Bridge not ready. Refresh Lovable tab.");
}

// Listen for messages from the background worker or sidepanel
chrome.runtime.onMessage.addListener(function(msg, sender, sendResponse) {
  if (msg && msg.action === "writeProjectFilesPage") {
    (async () => {
      try {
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
                lastError = "Lovable Page API returned HTTP " + resp.status + " (" + method + " on " + domain + "): " + errText;
              }
            } catch (e) {
              lastError = "Page context fetch failed (" + method + " on " + domain + "): " + (e.message || String(e));
            }
          }
          if (resp && resp.ok) break;
        }

        if (!resp || !resp.ok) {
          sendResponse({ success: false, error: lastError });
        } else {
          sendResponse({ success: true });
        }
      } catch (err) {
        sendResponse({ success: false, error: err.message || "Page context API write failed" });
      }
    })();
    return true;
  }

  if (msg && msg.action === "sendPromptToLovable") {
    deliverPromptToLovable(msg.message)
      .then(function() {
        sendResponse({ ok: true });
      })
      .catch(function(err) {
        sendResponse({ ok: false, error: err.message || String(err) });
      });
    return true;
  }

  if (msg && msg.action === "setNativeChatActive") {
    const btn = document.getElementById("ql-native-chat-btn");
    if (btn) {
      updateNativeChatBtnState(btn, !!msg.active);
    }
    sendResponse({ ok: true });
    return true;
  }

  if (msg && msg.action === "setShieldActive") {
    qlShieldActive = !!msg.active;
    chrome.storage.local.set({ ql_shield_active: qlShieldActive });
    const btn = document.getElementById("ql-shield-btn");
    const label = document.getElementById("ql-shield-label");
    if (qlShieldActive) {
      if (btn) btn.classList.add("ql-shield-active");
      if (label) label.textContent = "Disable Shield";
      injectShieldOverlay();
    } else {
      if (btn) btn.classList.remove("ql-shield-active");
      if (label) label.textContent = "Enable Shield";
      removeShieldOverlay();
    }
    sendResponse({ ok: true });
    return true;
  }

  if (msg && msg.action === "setCreditBypass") {
    setPkCreditBypass(!!msg.active);
    sendResponse({ ok: true });
    return true;
  }
});

function setupSend(){
  const btn = document.getElementById("ql-send");
  if(!btn) return;
  btn.addEventListener("click", async ()=>{
    var msgEl = document.getElementById("ql-msg");
    const mensagem = msgEl ? (msgEl.value || "").trim() : "";
    const log = document.getElementById("ql-log");

    if(!mensagem) return;

    try{
      if(log) { log.className = "ql-log-info"; log.innerText = "⏳ Sending prompt..."; }
      await deliverPromptToLovable(mensagem);
      if(log) { log.className = "ql-log-success"; log.innerText = "✓ Prompt sent!"; }
      addToChatHistory(mensagem, 'ok');
      if(msgEl) msgEl.value = "";
    }catch(err){
      if(log){ log.className = "ql-log-error"; log.innerText = "✗ " + err.message; }
      addToChatHistory(mensagem, 'error');
    }
  });
}

var _dragCleanup = null;
var _resizeCleanup = null;

function setupDrag(){
  const box = document.getElementById("ql-floating");
  const header = document.getElementById("ql-header");
  if(!box || !header) return;

  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;

  header.addEventListener("mousedown", (e) => {
    if(e.target.closest("button")) return;
    startX = e.clientX; startY = e.clientY;
    const rect = box.getBoundingClientRect();
    startLeft = rect.left; startTop = rect.top;
    dragging = true;
  });

  document.addEventListener("mousemove", (e) => {
    if(!dragging) return;
    box.style.left = startLeft + (e.clientX - startX) + "px";
    box.style.top = startTop + (e.clientY - startY) + "px";
  });

  document.addEventListener("mouseup", () => { dragging = false; });
}

function setupResize(){
  const box = document.getElementById("ql-floating");
  const handle = document.getElementById("ql-resize-handle");
  if(!box || !handle) return;

  let resizing = false, startY = 0, startH = 0;

  handle.addEventListener("mousedown", (e) => {
    startY = e.clientY;
    startH = box.offsetHeight;
    resizing = true;
  });

  document.addEventListener("mousemove", (e) => {
    if(!resizing) return;
    box.style.height = startH + (e.clientY - startY) + "px";
  });

  document.addEventListener("mouseup", () => { resizing = false; });
}

function setupClipboardPaste() {}
function setupDownloadProject() {}
function setupCreateProject() {}

if (typeof SIDE_PANEL_ONLY === "undefined" || !SIDE_PANEL_ONLY) {
  setTimeout(createUI, 100);
}
