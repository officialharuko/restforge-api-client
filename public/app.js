const HISTORY_KEY = "restforge_history_v1";

const form = document.getElementById("requestForm");
const methodSelect = document.getElementById("methodSelect");
const urlInput = document.getElementById("urlInput");
const headersInput = document.getElementById("headersInput");
const bodyInput = document.getElementById("bodyInput");
const statusBadge = document.getElementById("statusBadge");
const latencyBadge = document.getElementById("latencyBadge");
const responseOutput = document.getElementById("responseOutput");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

let history = loadHistory();

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 15)));
}

function renderHistory() {
  historyList.innerHTML = "";
  if (history.length === 0) {
    const li = document.createElement("li");
    li.className = "subtitle";
    li.textContent = "No requests sent yet.";
    historyList.appendChild(li);
    return;
  }

  history.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history-item";
    li.textContent = `${item.method} ${item.url} (${item.status})`;
    li.addEventListener("click", () => {
      methodSelect.value = item.method;
      urlInput.value = item.url;
      bodyInput.value = item.body || "";
    });
    historyList.appendChild(li);
  });
}

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = btn.dataset.preset;
    if (preset === "health") {
      methodSelect.value = "GET";
      urlInput.value = "/api/mock/health";
      bodyInput.value = "";
    } else if (preset === "devices") {
      methodSelect.value = "GET";
      urlInput.value = "/api/mock/devices";
      bodyInput.value = "";
    } else if (preset === "echo") {
      methodSelect.value = "POST";
      urlInput.value = "/api/mock/echo?source=restforge";
      bodyInput.value = JSON.stringify({ node: "AquaCortex", duty: 72 }, null, 2);
    }
  });
});

clearHistoryBtn.addEventListener("click", () => {
  history = [];
  saveHistory();
  renderHistory();
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const method = methodSelect.value;
  const url = urlInput.value.trim();

  let headers = {};
  try {
    headers = headersInput.value.trim() ? JSON.parse(headersInput.value) : {};
  } catch {
    statusBadge.textContent = "Invalid Headers JSON";
    return;
  }

  const options = { method, headers };
  if (method !== "GET" && method !== "HEAD" && bodyInput.value.trim()) {
    options.body = bodyInput.value;
  }

  const started = performance.now();
  try {
    const res = await fetch(url, options);
    const elapsed = Math.round(performance.now() - started);
    const text = await res.text();

    statusBadge.textContent = `${res.status} ${res.statusText}`;
    latencyBadge.textContent = `${elapsed} ms`;

    try {
      responseOutput.textContent = JSON.stringify(JSON.parse(text), null, 2);
    } catch {
      responseOutput.textContent = text;
    }

    history.unshift({ method, url, body: bodyInput.value, status: res.status });
    saveHistory();
    renderHistory();
  } catch (err) {
    statusBadge.textContent = "Network Error";
    latencyBadge.textContent = "-- ms";
    responseOutput.textContent = String(err);
  }
});

renderHistory();
