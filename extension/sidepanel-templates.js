// ============================================================
// Zyrix - Side Panel Templates (Static/HTML)
// Separated from business logic for easier maintenance
// ============================================================

const SP_SVG = {
  sparkles: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
  mic: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
  wrench: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  edit: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  shield: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  zap: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  msgSq: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  trendUp: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  palette: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="0.5"/><circle cx="17.5" cy="10.5" r="0.5"/><circle cx="8.5" cy="7.5" r="0.5"/><circle cx="6.5" cy="12" r="0.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  box: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  search: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
};

const SP_TEMPLATES = [
  { icon: SP_SVG.wrench, label: "Bugs", prompt: "Analyze the code and identify all bugs, errors, and failures. Fix each one and explain the problem and the solution applied." },
  { icon: SP_SVG.edit, label: "Refactor", prompt: "Create a complete step-by-step refactoring and system optimization plan." },
  { icon: SP_SVG.shield, label: "Errors", prompt: "Implement robust error handling throughout the code." },
  { icon: SP_SVG.zap, label: "Optimize", prompt: "Analyze and optimize system performance." },
  { icon: SP_SVG.msgSq, label: "Comments", prompt: "Add clear comments and documentation throughout the code." },
  { icon: SP_SVG.trendUp, label: "SEO", prompt: "Create a complete SEO creation and optimization plan for this website." },
  { icon: SP_SVG.palette, label: "UI", prompt: "Improve the user interface, making it more modern, responsive, and accessible." },
  { icon: SP_SVG.box, label: "Components", prompt: "Reorganize the code into reusable components." },
  { icon: SP_SVG.search, label: "Review", prompt: "Perform a complete code review, identifying quality, security, and performance issues." }
];

function spEscapeHtml(s) {
  if (!s) return '';
  const d = document.createElement('div');
  d.textContent = String(s);
  return d.innerHTML;
}

function spSanitizeUrl(url) {
  if (!url) return '';
  try {
    const p = new URL(url);
    return (p.protocol === 'http:' || p.protocol === 'https:') ? url : '';
  } catch(e) { return ''; }
}

function spTemplateLicenseGate() {
  return '<div class="sp-license-gate">' +
    '<div class="sp-lock-icon">🔐</div>' +
    '<p class="sp-gate-title">Activate License</p>' +
    '<p class="sp-gate-desc">Enter your license key to activate. Paste the key you received from your provider.</p>' +
    '<input class="sp-input" id="sp-license-input" placeholder="Your license key" spellcheck="false">' +
    '<button class="sp-btn-primary" id="sp-validate-btn">Validate License</button>' +
    '<div class="sp-log" id="sp-license-log"></div>' +
    '<div style="margin-top:16px;text-align:center">' +
      '<a href="' + ((typeof DISCORD_SUPPORT_URL !== "undefined" && DISCORD_SUPPORT_URL) || "https://t.me/Zyrix_010") + '" target="_blank" rel="noopener noreferrer" style="color:#0088cc;text-decoration:none;font-size:12px">✈️ Join Telegram Channel</a>' +
    '</div>' +
  '</div>';
}

function spTemplateMainUI(greeting, statusBadge) {
  return '<div id="sp-update-banner" style="display:none"></div>' +
    '<div class="sp-profile-card">' +
      '<div class="sp-profile-top"><span class="sp-profile-name" id="sp-name">' + greeting + '</span>' + statusBadge + '</div>' +
      '<div class="sp-sync-status" id="sp-sync">⏳ Waiting for sync...</div>' +
      '<div class="sp-trial-countdown" id="sp-countdown" style="display:none"></div>' +
    '</div>' +
    '<div id="sp-reseller-btn" style="display:none;margin-bottom:14px">' +
      '<a href="' + ((typeof DISCORD_SUPPORT_URL !== "undefined" && DISCORD_SUPPORT_URL) || "https://t.me/Zyrix_010") + '" target="_blank" rel="noopener noreferrer" class="pk-discord-cta">' +
        '✈️ Join Telegram Channel<span style="margin-left:auto;font-size:10px;opacity:0.6">→</span>' +
      '</a>' +
    '</div>' +
    spTemplateTabs('prompt', 0) +
    '<div id="sp-tab-content"></div>';
}

function spTemplatePromptContent() {
  return '<textarea class="sp-textarea" id="sp-msg" rows="3" placeholder="Type your command..." spellcheck="false"></textarea>' +
    '<div id="sp-attach-preview" class="sp-attach-preview" style="display:none"></div>' +
    '<div class="sp-action-bar">' +
      '<div class="sp-action-left"><label class="sp-toggle"><input type="checkbox" id="sp-modo-plano"><span class="sp-toggle-slider"></span></label><span class="sp-toggle-label">Plan</span></div>' +
      '<div class="sp-action-center">' +
        '<button class="sp-attach-btn" id="sp-attach-btn" title="Attach file">📎</button>' +
        '<button class="sp-tool-btn" id="sp-optimize" title="Optimize with AI">' + SP_SVG.sparkles + '</button>' +
        '<button class="sp-tool-btn" id="sp-speech" title="Voice">' + SP_SVG.mic + '</button>' +
      '</div>' +
      '<button class="sp-send-btn" id="sp-send">Send</button>' +
    '</div>' +
    '<input type="file" id="sp-file-input" multiple style="display:none" accept="*/*">' +
    '<div class="sp-log" id="sp-log"></div>' +
    '<div class="sp-gemini-section" style="border:1px solid #10b981;background:rgba(16,185,129,0.04);padding:12px;border-radius:8px;margin-bottom:14px;box-shadow:0 0 10px rgba(16,185,129,0.05)">' +
      '<div style="font-size:12px;font-weight:700;color:#10b981;margin-bottom:8px;display:flex;align-items:center;gap:6px">🤖 Gemini AI Injection (Free Bypass)</div>' +
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">' +
        '<label class="sp-toggle"><input type="checkbox" id="sp-gemini-enable" checked><span class="sp-toggle-slider"></span></label>' +
        '<span class="sp-toggle-label" style="font-size:11px">Enable Gemini Bypass</span>' +
      '</div>' +
      '<div id="sp-gemini-opts-container" style="margin-top:8px">' +
        '<div style="margin-bottom:6px">' +
          '<span style="font-size:10px;color:var(--ql-text-muted);display:block;margin-bottom:2px">Bypass Mode</span>' +
          '<select id="sp-gemini-mode" class="sp-input" style="height:28px;padding:2px 6px;font-size:11px;background:#0d0d12;border:1px solid var(--ql-border);color:var(--ql-text);width:100%;border-radius:4px">' +
            '<option value="proxy">Free Proxy (Zero-Config Server)</option>' +
            '<option value="direct">Direct Client (Input your API Key)</option>' +
          '</select>' +
        '</div>' +
        '<div id="sp-gemini-key-box" style="display:none;margin-bottom:6px">' +
          '<span style="font-size:10px;color:var(--ql-text-muted);display:block;margin-bottom:2px">Gemini API Key</span>' +
          '<div style="display:flex;gap:6px;align-items:center">' +
            '<input type="password" id="sp-gemini-key" class="sp-input" style="flex:1;height:28px;padding:2px 6px;font-size:11px;background:#0d0d12;border:1px solid var(--ql-border);color:var(--ql-text);border-radius:4px" placeholder="AIzaSy..." spellcheck="false">' +
            '<button id="sp-gemini-key-save" style="background:#10b981;color:#fff;border:none;padding:0 12px;height:28px;border-radius:4px;font-size:11px;cursor:pointer;font-weight:bold;white-space:nowrap">Save Key</button>' +
          '</div>' +
          '<span id="sp-gemini-key-status" style="display:none;font-size:10px;color:#10b981;margin-top:3px">✓ Key saved successfully!</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<span class="sp-shortcuts-title">QUICK SHORTCUTS</span>' +
    '<div class="sp-shortcuts-grid" id="sp-chips"></div>' +
    '<button type="button" class="sp-advanced-toggle" id="sp-advanced-toggle" aria-expanded="false" aria-controls="sp-advanced-panel">' +
      '<span class="sp-advanced-toggle-label">⚙️ Advanced Options</span>' +
      '<span class="sp-advanced-chevron" aria-hidden="true">▾</span>' +
    '</button>' +
    '<div class="sp-advanced-panel" id="sp-advanced-panel" hidden>' +
      '<button id="sp-remove-watermark" class="sp-watermark-btn">Remove Watermark</button>' +
      '<button id="sp-shield-btn" class="sp-shield-btn"><span id="sp-shield-label">Enable Shield</span></button>' +
      '<button id="sp-native-chat-btn" class="sp-shield-btn sp-btn-feature sp-btn-native-chat"><span id="sp-native-chat-label">Use Native Chat</span></button>' +
      '<button id="sp-download-project" class="sp-watermark-btn sp-btn-feature sp-btn-download">Download Source Code</button>' +
      '<button id="sp-quick-init" class="sp-watermark-btn sp-btn-feature sp-btn-quick-init">Create New Project</button>' +
      '<span class="sp-shortcuts-title sp-section-label">Powerkits Features</span>' +
      '<button id="sp-publish-project" class="sp-watermark-btn sp-btn-feature sp-btn-publish">🌐 Publish Project</button>' +
      '<button id="sp-enable-cloud" class="sp-watermark-btn sp-btn-feature sp-btn-cloud">☁️ Enable Lovable Cloud</button>' +
    '</div>' +
    '<div id="sp-gemini-results" style="display:none;margin:12px 0;padding:12px;background:#0b0b10;border:1px solid #10b981;border-radius:8px">' +
      '<div style="font-size:11px;font-weight:bold;color:#10b981;margin-bottom:8px">✨ Generated Files via Gemini</div>' +
      '<div id="sp-gemini-files-list" style="max-height:180px;overflow-y:auto;margin-bottom:8px"></div>' +
      '<button id="sp-gemini-inject-all" class="sp-btn-primary" style="background:#10b981;color:#000;font-size:11px;padding:5px 10px;height:auto;width:100%;margin-bottom:6px">🚀 Auto-Inject All Files into Lovable Workspace</button>' +
      '<button id="sp-gemini-send-chat" class="sp-btn-primary" style="background:#3b82f6;color:#fff;font-size:11px;padding:5px 10px;height:auto;width:100%">💬 Send directly to Lovable Chat</button>' +
      '<div id="sp-gemini-results-log" class="sp-log" style="margin-top:6px;font-size:10px"></div>' +
    '</div>' +
    '<div id="sp-download-status" class="sp-log" style="display:none"></div>';
}

function spTemplateStatusBadge(status) {
  return '<span class="sp-status-badge sp-badge-pro">PRO</span>';
}

function spTemplateAlert(title, message) {
  return '<div class="sp-alert-box">' +
    '<div class="sp-alert-icon">✅</div>' +
    '<div class="sp-alert-title">' + spEscapeHtml(title) + '</div>' +
    '<div class="sp-alert-message">' + spEscapeHtml(message) + '</div>' +
    '<button class="sp-alert-ok">OK</button>' +
  '</div>';
}

function spTemplateNotifItem(n) {
  const date = new Date(n.created_at).toLocaleDateString('en-US');
  const safeLink = spSanitizeUrl(n.link);
  const linkHtml = safeLink
    ? '<a href="' + spEscapeHtml(safeLink) + '" target="_blank" rel="noopener noreferrer" class="sp-notif-link">Open link →</a>'
    : '';
  return '<div class="sp-notif-item">' +
    '<div class="sp-notif-item-title">' + spEscapeHtml(n.title) + '</div>' +
    '<div class="sp-notif-item-msg">' + spEscapeHtml(n.message) + '</div>' +
    linkHtml +
    '<div class="sp-notif-item-date">' + date + '</div>' +
  '</div>';
}

function spTemplateUpdateBanner(version, changelog, dlUrl) {
  return '<div class="pk-update-banner">' +
    '<div class="pk-update-banner-head">' +
      '<span style="font-size:14px">🔔</span>' +
      '<strong class="pk-update-banner-title">New update v' + version + '!</strong>' +
    '</div>' +
    '<p class="pk-update-banner-text">' + (changelog || '') + '</p>' +
    (dlUrl ? '<a href="' + dlUrl + '" target="_blank" rel="noopener noreferrer" class="pk-update-banner-dl">Download v' + version + '</a>' : '') +
  '</div>';
}

function spTemplateCountdown(label, timeStr, pct, urgentClass) {
  return '<div class="sp-countdown-row">' +
    '<span>⏳</span>' +
    '<span class="sp-countdown-label">' + label + '</span>' +
    '<span class="sp-countdown-time">' + timeStr + '</span>' +
  '</div>' +
  '<div class="sp-trial-bar">' +
    '<div class="sp-trial-bar-fill' + urgentClass + '" style="width:' + pct + '%"></div>' +
  '</div>';
}

function spTemplateAttachItem(f, index) {
  const thumb = f.previewUrl
    ? '<img class="sp-attach-thumb" src="' + f.previewUrl + '" alt="">'
    : '<div class="sp-attach-icon">📄</div>';
  return '<div class="sp-attach-item' + (f.uploading ? ' sp-attach-uploading' : '') + '">' +
    thumb +
    '<div class="sp-attach-info">' +
      '<span class="sp-attach-name" title="' + spEscapeHtml(f.file_name) + '">' + spEscapeHtml(f.file_name) + '</span>' +
      '<span class="sp-attach-size">' + spEscapeHtml(f.sizeLabel) + '</span>' +
    '</div>' +
    '<button class="sp-attach-remove" data-idx="' + index + '">✕</button>' +
  '</div>';
}

function spTemplateTabs(activeTab, msgCount) {
  var countBadge = msgCount > 0 ? '<span class="sp-tab-badge">' + msgCount + '</span>' : '';
  return '<div class="sp-tabs">' +
    '<button class="sp-tab' + (activeTab === 'prompt' ? ' sp-tab-active' : '') + '" data-tab="prompt">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' +
      ' Prompt' +
    '</button>' +
    '<button class="sp-tab' + (activeTab === 'history' ? ' sp-tab-active' : '') + '" data-tab="history">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
      ' History ' + countBadge +
    '</button>' +
  '</div>';
}

function spTemplateChatEmpty() {
  return '<div class="sp-chat-empty">' +
    '<div class="sp-chat-empty-icon">💬</div>' +
    '<div class="sp-chat-empty-title">No messages</div>' +
    '<div class="sp-chat-empty-desc">Your sent prompts will appear here as history.</div>' +
  '</div>';
}

function spTemplateChatBubble(msg) {
  var statusClass = msg.status === 'error' ? 'sp-chat-status-err' : 'sp-chat-status-ok';
  var statusText = msg.status === 'error' ? '✗ Error' : '✓ Sent';
  var truncated = msg.text.length > 300 ? spEscapeHtml(msg.text.substring(0, 300)) + '…' : spEscapeHtml(msg.text);
  return '<div class="sp-chat-bubble" title="' + spEscapeHtml(msg.text) + '">' +
    truncated +
    '<div class="sp-chat-meta">' +
      '<span class="sp-chat-status ' + statusClass + '">' + statusText + '</span>' +
      '<span class="sp-chat-time">' + spFormatChatTime(msg.timestamp) + '</span>' +
      '<span class="sp-chat-check">✓✓</span>' +
    '</div>' +
  '</div>';
}

function spTemplateChatHistory(messages) {
  if (!messages || !messages.length) return spTemplateChatEmpty();
  var html = '<div class="sp-chat-messages">';
  var lastDate = '';
  for (var i = 0; i < messages.length; i++) {
    var m = messages[i];
    var dateLabel = spFormatChatDate(m.timestamp);
    if (dateLabel !== lastDate) {
      html += '<div class="sp-chat-date-divider"><span class="sp-chat-date-label">' + dateLabel + '</span></div>';
      lastDate = dateLabel;
    }
    html += spTemplateChatBubble(m);
  }
  html += '</div>';
  html += '<div class="sp-chat-actions">' +
    '<span class="sp-chat-count">' + messages.length + ' message' + (messages.length === 1 ? '' : 's') + '</span>' +
    '<button class="sp-chat-clear" id="sp-chat-clear">🗑 Clear History</button>' +
  '</div>';
  return html;
}
