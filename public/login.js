const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const rememberUsernameCb = document.getElementById("rememberUsername");
const statusEl = document.getElementById("loginStatus");

const STORAGE_USER = "cookitup_username";
const STORAGE_REMEMBER = "cookitup_remember_username";
const STORAGE_FLASH = "cookitup_flash";
const STORAGE_LOGGED_IN = "cookitup_logged_in";

function setStatus(msg) {
  if (!statusEl) return;
  statusEl.textContent = msg;
}

function t(key) {
  return window.CookItUpI18n ? window.CookItUpI18n.t(key) : key;
}

function loadRememberedUsername() {
  try {
    const remember = localStorage.getItem(STORAGE_REMEMBER) === "1";
    const username = localStorage.getItem(STORAGE_USER) || "";

    if (rememberUsernameCb) rememberUsernameCb.checked = remember;
    if (remember && usernameInput) usernameInput.value = username;
  } catch {
    // ignore
  }
}

function getNextFromUrl() {
  try {
    const url = new URL(window.location.href);
    const raw = url.searchParams.get("next");
    if (!raw) return null;

    // Only allow same-origin relative paths
    if (raw.startsWith("/") || raw.startsWith("recipe.html") || raw.startsWith("steps.html")) return raw;
    if (raw.startsWith("http://") || raw.startsWith("https://")) return null;
    return raw;
  } catch {
    return null;
  }
}

function consumeFlashMessage() {
  try {
    const msg = sessionStorage.getItem(STORAGE_FLASH);
    if (!msg) return;
    sessionStorage.removeItem(STORAGE_FLASH);
    setStatus(String(msg));
  } catch {
    // ignore
  }
}

function persistUsernameChoice() {
  try {
    const remember = Boolean(rememberUsernameCb && rememberUsernameCb.checked);
    localStorage.setItem(STORAGE_REMEMBER, remember ? "1" : "0");

    if (remember) {
      const u = usernameInput ? String(usernameInput.value || "").trim() : "";
      localStorage.setItem(STORAGE_USER, u);
    } else {
      localStorage.removeItem(STORAGE_USER);
    }
  } catch {
    // ignore
  }
}

loadRememberedUsername();
consumeFlashMessage();

if (rememberUsernameCb) {
  rememberUsernameCb.addEventListener("change", () => {
    persistUsernameChoice();
  });
}

if (usernameInput) {
  usernameInput.addEventListener("input", () => {
    if (rememberUsernameCb && rememberUsernameCb.checked) persistUsernameChoice();
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput ? String(usernameInput.value || "").trim() : "";
    const password = passwordInput ? String(passwordInput.value || "") : "";

    if (!username || !password) {
      setStatus(t("login_err_missing"));
      return;
    }

    persistUsernameChoice();

    try {
      localStorage.setItem(STORAGE_LOGGED_IN, "1");
    } catch {
      // ignore
    }

    setStatus(t("login_ok_redirect"));

    setTimeout(() => {
      const next = getNextFromUrl();
      window.location.href = next || "/";
    }, 400);
  });
}
