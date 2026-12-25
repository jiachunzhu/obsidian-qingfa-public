const dotEl = document.getElementById("dot");
const statusTextEl = document.getElementById("statusText");
const browserTagEl = document.getElementById("browserTag");
const verPillEl = document.getElementById("verPill");
const portInputEl = document.getElementById("portInput");
const reconnectBtnEl = document.getElementById("reconnectBtn");

function renderStatus(res) {
  if (!res) return;
  if (res.connected) {
    dotEl.classList.add("ok");
    statusTextEl.textContent = "已连接 Obsidian";
  } else {
    dotEl.classList.remove("ok");
    statusTextEl.textContent = "等待 Obsidian 连接";
  }
  browserTagEl.textContent = res.browser || "Browser";
  verPillEl.textContent = `v${res.version || "1.1.2"}`;
  if (res.port && document.activeElement !== portInputEl) {
    portInputEl.value = String(res.port);
  }
}

function refresh() {
  chrome.runtime.sendMessage({ type: "getStatus" }, (res) => {
    if (!chrome.runtime.lastError && res) {
      renderStatus(res);
    }
  });
}

reconnectBtnEl.addEventListener("click", () => {
  const port = Number(portInputEl.value);
  statusTextEl.textContent = "正在重连...";
  chrome.runtime.sendMessage({ type: "reconnect", port }, () => {
    setTimeout(refresh, 600);
  });
});

refresh();
setInterval(refresh, 1500);
