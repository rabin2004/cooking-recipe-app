const signOutBtn = document.getElementById("signOutBtn");
const statusEl = document.getElementById("accountStatus");
const tabButtons = Array.from(document.querySelectorAll(".account-tab"));

const STORAGE_LOGGED_IN = "cookitup_logged_in";

function isLoggedIn() {
  try {
    return localStorage.getItem(STORAGE_LOGGED_IN) === "1";
  } catch {
    return false;
  }
}

function setStatus(msg) {
  if (!statusEl) return;
  statusEl.textContent = msg;
}

function t(key) {
  return window.CookItUpI18n ? window.CookItUpI18n.t(key) : key;
}

function setActiveTab(tabName) {
  for (const btn of tabButtons) {
    const isActive = btn && btn.dataset && btn.dataset.tab === tabName;
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    if (isActive) btn.focus({ preventScroll: true });

    const panelId = btn.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.hidden = !isActive;
  }
}

function getTabFromHash() {
  try {
    const raw = String(window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) return null;
    if (raw === "settings" || raw === "preferences" || raw === "subscriptions") return raw;
    return null;
  } catch {
    return null;
  }
}

function init() {
  if (!isLoggedIn()) {
    window.location.href = `login.html?next=${encodeURIComponent("account.html")}`;
    return;
  }

  for (const btn of tabButtons) {
    btn.addEventListener("click", () => {
      const tab = btn.dataset ? btn.dataset.tab : null;
      if (!tab) return;
      try {
        window.location.hash = `#${tab}`;
      } catch {
        // ignore
      }
      setActiveTab(tab);
    });
  }

  window.addEventListener("hashchange", () => {
    setActiveTab(getTabFromHash() || "settings");
  });

  setActiveTab(getTabFromHash() || "settings");

  if (signOutBtn) {
    signOutBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_LOGGED_IN);
      } catch {
        // ignore
      }

      setStatus(t("signed_out"));
      setTimeout(() => {
        window.location.href = "/";
      }, 250);
    });
  }
}

init();
