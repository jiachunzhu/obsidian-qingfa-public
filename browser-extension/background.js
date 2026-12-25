const DEFAULT_PORT = 19876;
const RECONNECT_ALARM = "geo-bridge-reconnect";
const KEEPALIVE_ALARM = "geo-bridge-keepalive";

let ws = null;
let currentPort = DEFAULT_PORT;
let connected = false;
const attachedTabs = new Set();

function detectBrowserName() {
  const ua = navigator.userAgent || "";
  if (ua.includes("Edg/")) return "Edge";
  if (ua.includes("Chrome/")) return "Chrome";
  return "Chromium";
}

function updateBadge(isConnected) {
  connected = isConnected;
  try {
    chrome.action.setBadgeText({ text: isConnected ? "ON" : "" });
    chrome.action.setBadgeBackgroundColor({ color: isConnected ? "#10b981" : "#9ca3af" });
  } catch {
    // ignore
  }
}

async function loadPort() {
  try {
    const data = await chrome.storage.local.get({ bridgePort: DEFAULT_PORT });
    const parsed = Number(data.bridgePort);
    if (Number.isInteger(parsed) && parsed >= 1024 && parsed <= 65535) {
      currentPort = parsed;
    } else {
      currentPort = DEFAULT_PORT;
    }
  } catch {
    currentPort = DEFAULT_PORT;
  }
  return currentPort;
}

function sendJson(obj) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(obj));
  }
}

function scheduleReconnect() {
  chrome.alarms.create(RECONNECT_ALARM, { delayInMinutes: 0.08 });
}

async function connectWs(force = false) {
  if (!force && ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    return;
  }
  if (ws) {
    try {
      ws.onclose = null;
      ws.onerror = null;
      ws.close();
    } catch {
      // ignore
    }
    ws = null;
  }

  const port = await loadPort();
  const url = `ws://127.0.0.1:${port}/geo-bridge`;

  try {
    const sock = new WebSocket(url);
    ws = sock;

    sock.onopen = () => {
      updateBadge(true);
      sendJson({
        type: "hello",
        browser: detectBrowserName(),
        version: chrome.runtime.getManifest().version
      });
    };

    sock.onmessage = (event) => {
      void handleIncoming(String(event.data || ""));
    };

    sock.onclose = () => {
      if (ws === sock) {
        ws = null;
      }
      updateBadge(false);
      scheduleReconnect();
    };

    sock.onerror = () => {
      updateBadge(false);
    };
  } catch {
    updateBadge(false);
    scheduleReconnect();
  }
}

async function handleOpenTab(params) {
  const url = String(params?.url || "about:blank");
  const tab = await chrome.tabs.create({ url, active: true });

  if (!tab || typeof tab.id !== "number") {
    throw new Error("创建浏览器标签页失败");
  }

  const tabId = tab.id;
  if (!attachedTabs.has(tabId)) {
    await chrome.debugger.attach({ tabId }, "1.3");
    attachedTabs.add(tabId);
  }

  return { tabId };
}

async function handleCdp(params) {
  const tabId = Number(params?.tabId);
  const method = String(params?.method || "");
  const cmdParams = params?.params && typeof params.params === "object" ? params.params : {};

  if (!Number.isInteger(tabId) || !method) {
    throw new Error("无效的 CDP 转发参数");
  }

  if (!attachedTabs.has(tabId)) {
    await chrome.debugger.attach({ tabId }, "1.3");
    attachedTabs.add(tabId);
  }

  const result = await chrome.debugger.sendCommand({ tabId }, method, cmdParams);
  return result || {};
}

async function handleDetachTab(params) {
  const tabId = Number(params?.tabId);
  if (!Number.isInteger(tabId)) return { ok: true };
  if (attachedTabs.has(tabId)) {
    attachedTabs.delete(tabId);
    try {
      await chrome.debugger.detach({ tabId });
    } catch {
      // 标签页可能已关闭或已手动取消调试
    }
  }
  return { ok: true };
}

async function handleIncoming(raw) {
  let msg;
  try {
    msg = JSON.parse(raw);
  } catch {
    return;
  }

  if (msg.type === "ping") {
    sendJson({ type: "pong", ts: Date.now() });
    return;
  }

  const id = msg.id;
  const action = msg.action;
  if (typeof id !== "number" || typeof action !== "string") return;

  try {
    let result;
    if (action === "getInfo") {
      result = {
        browser: detectBrowserName(),
        version: chrome.runtime.getManifest().version,
        port: currentPort
      };
    } else if (action === "openTab") {
      result = await handleOpenTab(msg.params);
    } else if (action === "cdp") {
      result = await handleCdp(msg.params);
    } else if (action === "detachTab") {
      result = await handleDetachTab(msg.params);
    } else {
      throw new Error(`未知桥接指令: ${action}`);
    }
    sendJson({ id, result });
  } catch (err) {
    sendJson({
      id,
      error: {
        message: err instanceof Error ? err.message : String(err)
      }
    });
  }
}

chrome.debugger.onDetach.addListener((source) => {
  if (typeof source.tabId === "number") {
    attachedTabs.delete(source.tabId);
  }
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === RECONNECT_ALARM || alarm.name === KEEPALIVE_ALARM) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      sendJson({ type: "ping", ts: Date.now() });
    } else {
      void connectWs();
    }
  }
});

chrome.runtime.onMessage.addListener((req, _sender, sendResponse) => {
  if (req?.type === "getStatus") {
    sendResponse({
      connected,
      port: currentPort,
      browser: detectBrowserName(),
      version: chrome.runtime.getManifest().version
    });
    return true;
  }
  if (req?.type === "reconnect") {
    const nextPort = Number(req.port);
    const saveTask =
      Number.isInteger(nextPort) && nextPort >= 1024 && nextPort <= 65535
        ? chrome.storage.local.set({ bridgePort: nextPort })
        : Promise.resolve();
    saveTask.then(() => connectWs(true)).then(() => {
      sendResponse({ ok: true });
    });
    return true;
  }
  return false;
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(KEEPALIVE_ALARM, { periodInMinutes: 0.4 });
  void connectWs(true);
});

chrome.runtime.onStartup.addListener(() => {
  chrome.alarms.create(KEEPALIVE_ALARM, { periodInMinutes: 0.4 });
  void connectWs(true);
});

// Service Worker 激活时立即建立连接
chrome.alarms.create(KEEPALIVE_ALARM, { periodInMinutes: 0.4 });
void connectWs();
