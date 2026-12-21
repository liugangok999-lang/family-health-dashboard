(() => {
  "use strict";
  const dataScript = document.currentScript;
  const appPath = dataScript?.dataset.app || "./app.js";
  const DATA_KEY = "body-metrics-online-data-v1";
  const REPORT_KEY = "body-metrics-online-report-key-v1";
  const LOCK_KEY = "body-metrics-online-lock-v1";
  const MAX_ATTEMPTS = 5;
  const LOCK_MS = 60000;
  const STYLE_ID = "online-lock-style";
  document.documentElement.classList.add("online-locked");
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      html.online-locked body > :not(#onlineLock):not(script):not(style) { display: none !important; }
      #onlineLock { position: fixed; z-index: 9999; inset: 0; display: grid; place-items: center; overflow: auto; padding: 22px; color: #eff8f2; font-family: "PingFang SC","Microsoft YaHei",system-ui,sans-serif; background: radial-gradient(circle at 76% 16%, rgba(103,216,191,.18), transparent 28rem), linear-gradient(145deg,#0d1d19,#153a30 58%,#285d4b); }
      #onlineLock * { box-sizing: border-box; }
      .online-lock-card { width: min(460px, 100%); border: 1px solid rgba(255,255,255,.16); border-radius: 28px; background: rgba(8,24,20,.52); box-shadow: 0 28px 90px rgba(0,0,0,.38); padding: 31px; backdrop-filter: blur(18px); }
      .online-lock-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 27px; }
      .online-lock-mark { display: grid; width: 44px; height: 44px; place-items: center; border-radius: 15px; background: #63d8bf; color: #08211b; font-size: 23px; font-weight: 900; }
      .online-lock-brand strong, .online-lock-brand span { display: block; }
      .online-lock-brand strong { font-size: 17px; }
      .online-lock-brand span { color: rgba(239,248,242,.57); font-size: 10px; font-weight: 700; letter-spacing: .17em; }
      .online-lock-brand .online-lock-mark { color: #08211b; font-size: 23px; font-weight: 900; letter-spacing: 0; }
      .online-lock-card h1 { margin: 0 0 8px; font-size: 29px; line-height: 1.2; letter-spacing: -.035em; }
      .online-lock-card > p { margin: 0 0 22px; color: rgba(239,248,242,.68); font-size: 13px; line-height: 1.75; }
      .online-lock-card form { display: grid; gap: 13px; }
      .online-field { display: grid; gap: 7px; }
      .online-lock-card label { display: block; margin: 0; color: rgba(239,248,242,.78); font-size: 11px; font-weight: 750; }
      .online-lock-card input { width: 100%; height: 47px; border: 1px solid rgba(255,255,255,.19); border-radius: 13px; outline: 0; background: rgba(255,255,255,.08); color: #fff; font-family: "PingFang SC","Microsoft YaHei",system-ui,sans-serif; font-size: 15px; padding: 0 14px; }
      .online-lock-card input:focus { border-color: #63d8bf; box-shadow: 0 0 0 3px rgba(99,216,191,.15); }
      .online-lock-card button[type=submit] { width: 100%; height: 47px; border: 0; border-radius: 13px; background: #63d8bf; color: #08211b; font-size: 14px; font-weight: 850; padding: 0 20px; cursor: pointer; }
      .online-lock-card button[type=submit]:disabled { cursor: wait; opacity: .62; }
      .online-lock-error { min-height: 18px; margin: -3px 0 0; color: #ff9ca3; font-size: 11px; font-weight: 650; line-height: 1.55; }
      .online-lock-note { display: flex; gap: 9px; border-top: 1px solid rgba(255,255,255,.11); color: rgba(239,248,242,.53); font-size: 10px; line-height: 1.65; margin-top: 20px; padding-top: 17px; }
      .online-lock-note b { color: #63d8bf; }
      #onlineLockButton { position: fixed; z-index: 70; left: 16px; bottom: 16px; border: 1px solid var(--line,#d7e7df); border-radius: 999px; background: var(--surface,#fff); box-shadow: 0 8px 24px rgba(14,32,28,.16); color: var(--ink,#24352f); font: 700 11px "PingFang SC","Microsoft YaHei",system-ui,sans-serif; padding: 8px 12px; cursor: pointer; }
      @media (max-width:640px) { #onlineLockButton { bottom: 86px; } .online-lock-card { padding: 25px 20px; } }
    `;
    document.head.appendChild(style);
  }

  function fromBase64(value) {
    const binary = atob(value);
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  }

  function toBase64(bytes) {
    let binary = "";
    for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  function renderLock(message = "") {
    let lock = document.getElementById("onlineLock");
    if (!lock) {
      lock = document.createElement("div");
      lock.id = "onlineLock";
      lock.innerHTML = `
        <section class="online-lock-card" role="dialog" aria-modal="true" aria-labelledby="onlineLockTitle">
          <div class="online-lock-brand"><span class="online-lock-mark">家</span><div><strong>家庭健康看板</strong><span>PRIVATE HEALTH ARCHIVE</span></div></div>
          <h1 id="onlineLockTitle">登录家庭健康看板</h1>
          <p>家庭健康数据已加密保存。请输入用户名和密码，验证通过后只在此浏览器标签页内解密。</p>
          <form id="onlineUnlockForm">
            <div class="online-field"><label for="onlineUsername">用户名</label><input id="onlineUsername" name="username" type="text" autocomplete="username" placeholder="请输入用户名" required /></div>
            <div class="online-field"><label for="onlinePassword">密码</label><input id="onlinePassword" name="password" type="password" autocomplete="current-password" placeholder="请输入密码" required /></div>
            <button type="submit">登录并查看</button>
            <div class="online-lock-error" id="onlineLockError" role="alert"></div>
          </form>
          <div class="online-lock-note"><b>●</b><span>线上文件只包含加密内容。关闭标签页或点击“锁定档案”会清除本次临时解密状态。</span></div>
        </section>`;
      document.body.appendChild(lock);
    }
    const usernameInput = document.getElementById("onlineUsername");
    const passwordInput = document.getElementById("onlinePassword");
    const error = document.getElementById("onlineLockError");
    const form = document.getElementById("onlineUnlockForm");
    const button = form.querySelector("button");
    if (message) error.textContent = message;
    function readLock() {
      try {
        return JSON.parse(localStorage.getItem(LOCK_KEY) || "{}");
      } catch {
        return {};
      }
    }
    function writeLock(value) {
      try { localStorage.setItem(LOCK_KEY, JSON.stringify(value)); } catch {}
    }
    function lockMessage() {
      const lock = readLock();
      const remaining = Number(lock.until || 0) - Date.now();
      return remaining > 0 ? "尝试次数过多，请在 " + Math.ceil(remaining / 1000) + " 秒后重试" : "";
    }
    const initialLock = lockMessage();
    if (initialLock) error.textContent = initialLock;
    form.onsubmit = async (event) => {
      event.preventDefault();
      const locked = lockMessage();
      if (locked) {
        error.textContent = locked;
        return;
      }
      error.textContent = "";
      button.disabled = true;
      button.textContent = "正在验证…";
      try {
        await unlock(usernameInput.value.trim(), passwordInput.value);
        writeLock({ attempts: 0, until: 0 });
      } catch (unlockError) {
        const lock = readLock();
        const attempts = Number(lock.attempts || 0) + 1;
        if (attempts >= MAX_ATTEMPTS) {
          writeLock({ attempts: 0, until: Date.now() + LOCK_MS });
          error.textContent = "尝试次数过多，请在 60 秒后重试";
        } else {
          writeLock({ attempts, until: 0 });
          error.textContent = "用户名或密码错误，还可尝试 " + (MAX_ATTEMPTS - attempts) + " 次";
        }
        button.disabled = false;
        button.textContent = "登录并查看";
        passwordInput.select();
      } finally {
        if (!document.documentElement.classList.contains("online-locked")) {
          button.disabled = true;
        }
      }
    };
    setTimeout(() => (usernameInput.value ? passwordInput : usernameInput).focus(), 30);
  }

  async function decryptDataset(username, password) {
    const response = await fetch("./encrypted-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("无法读取加密档案文件");
    const payload = await response.json();
    const secret = username + String.fromCharCode(0) + password;
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: fromBase64(payload.salt), iterations: payload.iterations, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      true,
      ["decrypt"]
    );
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: fromBase64(payload.iv), additionalData: new TextEncoder().encode("body-metrics-online-v1") },
      key,
      fromBase64(payload.ciphertext)
    );
    return { data: JSON.parse(new TextDecoder().decode(plain)), key };
  }

  async function loadReportKey(cachedKey = "") {
    if (cachedKey) {
      return crypto.subtle.importKey("raw", fromBase64(cachedKey), { name: "AES-GCM" }, false, ["decrypt"]);
    }
    const stored = sessionStorage.getItem(REPORT_KEY);
    if (!stored) throw new Error("登录状态已失效，请重新登录后查看原报告。");
    return crypto.subtle.importKey("raw", fromBase64(stored), { name: "AES-GCM" }, false, ["decrypt"]);
  }

  function createReportArchive(cachedKey = "") {
    let indexPromise = null;
    async function open(reportId) {
      const popup = window.open("about:blank", "_blank");
      if (popup) popup.document.body.textContent = "正在安全解密原报告…";
      try {
        const key = await loadReportKey(cachedKey);
        if (!indexPromise) {
          indexPromise = fetch("./encrypted-reports.json", { cache: "no-store" }).then((response) => {
            if (!response.ok) throw new Error("无法读取加密报告索引");
            return response.json();
          });
        }
        const index = await indexPromise;
        const entry = index.reports?.[reportId];
        if (!entry) throw new Error("找不到这份报告原件");
        const plain = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv: fromBase64(entry.iv), additionalData: new TextEncoder().encode("body-metrics-report-v1") },
          key,
          fromBase64(entry.ciphertext)
        );
        const blobUrl = URL.createObjectURL(new Blob([plain], { type: "application/pdf" }));
        if (popup) popup.location.replace(blobUrl);
        else {
          const link = document.createElement("a");
          link.href = blobUrl;
          link.target = "_blank";
          link.rel = "noopener";
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10 * 60 * 1000);
        return blobUrl;
      } catch (error) {
        try { popup?.close(); } catch {}
        throw error;
      }
    }
    return { open };
  }

  function startApplication(data, cachedKey = "") {
    window.MIGRATED_DATA = data;
    window.HealthReportArchive = createReportArchive(cachedKey);
    document.documentElement.classList.remove("online-locked");
    document.getElementById("onlineLock")?.remove();
    const appScript = document.createElement("script");
    appScript.src = appPath;
    appScript.onload = addLockButton;
    appScript.onerror = () => renderLock("网站脚本载入失败，请刷新重试");
    document.body.appendChild(appScript);
  }

  async function unlock(username, password) {
    if (!username || !password) throw new Error("请输入用户名和密码");
    const { data, key } = await decryptDataset(username, password);
    const rawKey = await crypto.subtle.exportKey("raw", key);
    try { sessionStorage.setItem(DATA_KEY, JSON.stringify(data)); } catch {}
    try { sessionStorage.setItem(REPORT_KEY, toBase64(rawKey)); } catch {}
    startApplication(data, toBase64(rawKey));
  }

  function addLockButton() {
    if (document.getElementById("onlineLockButton")) return;
    const button = document.createElement("button");
    button.id = "onlineLockButton";
    button.type = "button";
    button.textContent = "锁定档案";
    button.onclick = () => {
      try { sessionStorage.removeItem(DATA_KEY); } catch {}
      try { sessionStorage.removeItem(REPORT_KEY); } catch {}
      location.reload();
    };
    document.body.appendChild(button);
  }

  try {
    const cached = sessionStorage.getItem(DATA_KEY);
    if (cached && sessionStorage.getItem(REPORT_KEY)) startApplication(JSON.parse(cached));
    else renderLock();
  } catch {
    renderLock();
  }
})();