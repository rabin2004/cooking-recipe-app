const form = document.getElementById("signupForm");
const statusEl = document.getElementById("signupStatus");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const STORAGE_USER = "cookitup_username";
const STORAGE_REMEMBER = "cookitup_remember_username";
const STORAGE_FLASH = "cookitup_flash";

function setStatus(msg) {
  if (!statusEl) return;
  statusEl.textContent = msg;
}

function t(key) {
  return window.CookItUpI18n ? window.CookItUpI18n.t(key) : key;
}

function getVal(el) {
  return el ? String(el.value || "").trim() : "";
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = getVal(nameInput);
    const email = getVal(emailInput);
    const phone = getVal(phoneInput);
    const username = getVal(usernameInput);
    const password = passwordInput ? String(passwordInput.value || "") : "";
    const confirm = confirmPasswordInput ? String(confirmPasswordInput.value || "") : "";

    if (!name || !email || !phone || !username || !password || !confirm) {
      setStatus(t("signup_err_fields"));
      return;
    }

    if (password !== confirm) {
      setStatus(t("signup_err_mismatch"));
      return;
    }

    try {
      localStorage.setItem(STORAGE_USER, username);
      localStorage.setItem(STORAGE_REMEMBER, "1");
      sessionStorage.setItem(STORAGE_FLASH, t("signup_flash_created"));
    } catch {
      // ignore
    }

    setStatus(t("signup_ok_redirect"));

    setTimeout(() => {
      window.location.href = "login.html";
    }, 450);
  });
}
