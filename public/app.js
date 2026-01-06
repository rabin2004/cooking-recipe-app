const form = document.getElementById("surveyForm");
const recipesEl = document.getElementById("recipes");
const completedSectionEl = document.getElementById("completedSection");
const completedTabsEl = document.getElementById("completedTabs");
const completedHintEl = document.getElementById("completedHint");
const guestVideoSectionEl = document.getElementById("guestVideoSection");
const statusEl = document.getElementById("status");
const notesEl = document.getElementById("notes");
const resultsHintEl = document.getElementById("resultsHint");
const matchCarouselEl = document.getElementById("matchCarousel");
const matchPrevBtn = document.getElementById("matchPrev");
const matchNextBtn = document.getElementById("matchNext");
const matchIndicatorEl = document.getElementById("matchIndicator");
const resetBtn = document.getElementById("resetBtn");
const submitBtn = document.getElementById("submitBtn");
const authBtn = document.getElementById("authBtn");
const langSelect = document.getElementById("langSelect");
const visitorCountEl = document.getElementById("visitorCount");

const STORAGE_LOGGED_IN = "cookitup_logged_in";
const STORAGE_VISITOR_ID = "cookitup_visitor_id";

let hasSearched = false;

function t(key, vars) {
  return window.CookItUpI18n ? window.CookItUpI18n.t(key, vars) : key;
}

function getOrCreateVisitorId() {
  try {
    const existing = localStorage.getItem(STORAGE_VISITOR_ID);
    if (existing) return existing;
    const bytes = new Uint8Array(16);
    if (globalThis.crypto && globalThis.crypto.getRandomValues) {
      globalThis.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    const id = Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    localStorage.setItem(STORAGE_VISITOR_ID, id);
    return id;
  } catch {
    return `anon_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }
}

async function fetchVisitorCount() {
  if (!visitorCountEl) return;
  try {
    const resp = await fetch("/api/visitors");
    if (!resp.ok) throw new Error("Failed");
    const json = await resp.json();
    visitorCountEl.textContent = String(Number(json.count) || 0);
  } catch {
    visitorCountEl.textContent = "—";
  }
}

async function registerVisitor() {
  if (!visitorCountEl) return;
  visitorCountEl.textContent = "…";
  const visitorId = getOrCreateVisitorId();
  try {
    const resp = await fetch("/api/visitors/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId })
    });
    if (!resp.ok) {
      await fetchVisitorCount();
      return;
    }
    const json = await resp.json();
    visitorCountEl.textContent = String(Number(json.count) || 0);
  } catch {
    await fetchVisitorCount();
  }
}

function applyTranslations() {
  if (window.CookItUpI18n) window.CookItUpI18n.applyTranslations();
  syncAuthGatedSections();
}

const spiceInput = document.getElementById("spice");
const spiceLabel = document.getElementById("spiceLabel");

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(n) {
  return Math.min(1, Math.max(0, n));
}

function rgbToHex(r, g, b) {
  const toHex = (x) => Math.round(x).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function spiceColorForValue(value, min, max) {
  const t = clamp01((value - min) / (max - min));

  // 0..0.5: green -> blue, 0.5..1: blue -> red
  const green = { r: 34, g: 197, b: 94 };
  const blue = { r: 59, g: 130, b: 246 };
  const red = { r: 239, g: 68, b: 68 };

  if (t <= 0.5) {
    const k = t / 0.5;
    return rgbToHex(lerp(green.r, blue.r, k), lerp(green.g, blue.g, k), lerp(green.b, blue.b, k));
  }

  const k = (t - 0.5) / 0.5;
  return rgbToHex(lerp(blue.r, red.r, k), lerp(blue.g, red.g, k), lerp(blue.b, red.b, k));
}

function updateSpiceUI() {
  const value = Number(spiceInput.value);
  const min = Number(spiceInput.min || 0);
  const max = Number(spiceInput.max || 10);

  spiceLabel.textContent = String(value);

  const color = spiceColorForValue(value, min, max);
  const pct = ((value - min) / (max - min)) * 100;

  spiceInput.style.setProperty("--spice-color", color);
  spiceInput.style.setProperty("--spice-fill", `${pct}%`);
  spiceLabel.style.setProperty("--spice-color", color);
}

function buildFallbackImageDataUrl(title) {
  const safeTitle = String(title || "Recipe")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .slice(0, 36);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7c5cff" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#00d4ff" stop-opacity="0.40" />
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="#0b1020" />
      <rect x="30" y="30" width="840" height="540" rx="28" fill="url(#g)" />
      <text x="60" y="320" fill="rgba(255,255,255,0.92)" font-family="Inter, Segoe UI, Arial" font-size="44" font-weight="700">${safeTitle}</text>
      <text x="60" y="370" fill="rgba(255,255,255,0.72)" font-family="Inter, Segoe UI, Arial" font-size="20">Image unavailable</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function buildRecipeImageUrl(recipe) {
  if (recipe && recipe.imageUrl) return recipe.imageUrl;

  const query = String(recipe.imageQuery || recipe.title || "food")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, ",")
    .replaceAll(/^,+|,+$/g, "")
    .slice(0, 60);

  const seed = encodeURIComponent(recipe.id || recipe.title || "recipe");
  return `https://loremflickr.com/900/600/${query}?lock=${seed}`;
}

function setStatus(msg) {
  statusEl.textContent = msg;
}

function isLoggedIn() {
  try {
    return localStorage.getItem(STORAGE_LOGGED_IN) === "1";
  } catch {
    return false;
  }
}

function syncAuthGatedSections() {
  const loggedIn = isLoggedIn();

  if (completedSectionEl) completedSectionEl.style.display = loggedIn ? "block" : "none";
  if (guestVideoSectionEl) guestVideoSectionEl.style.display = loggedIn || hasSearched ? "none" : "block";

  if (authBtn) {
    authBtn.textContent = loggedIn ? t("auth_account") : t("auth_signin");
  }
}

function loadCompletedRecipes() {
  try {
    const raw = localStorage.getItem("cookitup_completed_recipes");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normalizeCompletedRecipes(list) {
  const out = [];
  const seen = new Set();
  for (const x of Array.isArray(list) ? list : []) {
    if (!x || !x.id) continue;
    const id = String(x.id);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      title: String(x.title || ""),
      imageUrl: x.imageUrl ? String(x.imageUrl) : null,
      completedAt: x.completedAt || null,
      cookCount: x.cookCount ? Number(x.cookCount) : 1,
      completed: true
    });
  }
  return out;
}

function renderCompletedTabs() {
  if (!completedSectionEl || !completedTabsEl || !completedHintEl) return;

  if (!isLoggedIn()) {
    completedTabsEl.innerHTML = "";
    completedHintEl.textContent = "";
    return;
  }

  const completed = normalizeCompletedRecipes(loadCompletedRecipes());
  completedTabsEl.innerHTML = "";

  if (!completed || completed.length === 0) {
    completedSectionEl.style.display = "block";
    completedHintEl.textContent = "Complete a recipe to see it here.";
    return;
  }

  completedSectionEl.style.display = "block";
  completedHintEl.textContent = "";

  for (const r of completed) {
    const a = document.createElement("a");
    a.className = "completed-tab";
    a.href = `recipe.html?id=${encodeURIComponent(r.id)}`;
    a.setAttribute("aria-label", `View ${r.title}`);

    const img = document.createElement("img");
    img.alt = r.title;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      img.onerror = null;
      img.src = buildFallbackImageDataUrl(r.title);
    };
    img.src = buildRecipeImageUrl(r);

    a.appendChild(img);

    const count = document.createElement("div");
    count.className = "completed-count";
    const n = Number(r.cookCount) || 1;
    count.textContent = `*${n}`;
    a.appendChild(count);

    completedTabsEl.appendChild(a);
  }
}

function clearResults() {
  recipesEl.innerHTML = "";
  notesEl.innerHTML = "";
  resultsHintEl.textContent = "Fill the survey to see recipes.";
  if (matchCarouselEl) matchCarouselEl.hidden = true;
  if (matchIndicatorEl) matchIndicatorEl.hidden = true;
}

function createBadge(text) {
  const span = document.createElement("span");
  span.className = "badge";
  span.textContent = text;
  return span;
}

let matchRecipes = [];
let matchIndex = 0;

function updateMatchControls() {
  if (!matchCarouselEl || !matchPrevBtn || !matchNextBtn || !matchIndicatorEl) return;
  const total = matchRecipes.length;
  const hasAny = total > 0;
  matchCarouselEl.hidden = !hasAny;
  matchIndicatorEl.hidden = !hasAny;
  matchPrevBtn.disabled = !hasAny || matchIndex <= 0;
  matchNextBtn.disabled = !hasAny || matchIndex >= total - 1;
  matchIndicatorEl.textContent = hasAny ? `${matchIndex + 1} / ${total}` : "";
}

function renderRecipeCard(r) {
  const card = document.createElement("article");
  card.className = "recipe";
  card.tabIndex = 0;
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", `View ingredients for ${r.title}`);
  card.addEventListener("click", () => {
    if (!r || !r.id) return;
    const next = `recipe.html?id=${encodeURIComponent(r.id)}`;
    if (!isLoggedIn()) {
      window.location.href = `login.html?next=${encodeURIComponent(next)}`;
      return;
    }
    window.location.href = next;
  });

  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!r || !r.id) return;
      const next = `recipe.html?id=${encodeURIComponent(r.id)}`;
      if (!isLoggedIn()) {
        window.location.href = `login.html?next=${encodeURIComponent(next)}`;
        return;
      }
      window.location.href = next;
    }
  });

  const media = document.createElement("div");
  media.className = "recipe-media";

  const img = document.createElement("img");
  img.className = "recipe-image";
  img.alt = r.title;
  img.loading = "lazy";
  img.referrerPolicy = "no-referrer";
  img.onerror = () => {
    img.onerror = null;
    img.src = buildFallbackImageDataUrl(r.title);
  };
  img.src = buildRecipeImageUrl(r);
  media.appendChild(img);

  const title = document.createElement("h3");
  title.className = "recipe-title";
  title.textContent = r.title;

  card.appendChild(media);
  card.appendChild(title);
  return card;
}

function renderMatchAtIndex() {
  recipesEl.innerHTML = "";
  const r = matchRecipes[matchIndex];
  if (!r) {
    updateMatchControls();
    return;
  }
  recipesEl.appendChild(renderRecipeCard(r));
  updateMatchControls();
}

function renderRecipes(recipes) {
  matchRecipes = Array.isArray(recipes) ? recipes.slice(0, 20) : [];
  matchIndex = 0;

  if (!matchRecipes || matchRecipes.length === 0) {
    recipesEl.innerHTML = "";
    resultsHintEl.textContent = "No matches found. Try different preferences.";
    if (matchCarouselEl) matchCarouselEl.hidden = true;
    if (matchIndicatorEl) matchIndicatorEl.hidden = true;
    return;
  }

  resultsHintEl.textContent = "Here are recipes matched to your preferences.";
  renderMatchAtIndex();
}

if (matchPrevBtn) {
  matchPrevBtn.addEventListener("click", () => {
    if (matchIndex <= 0) return;
    matchIndex -= 1;
    renderMatchAtIndex();
  });
}

if (matchNextBtn) {
  matchNextBtn.addEventListener("click", () => {
    if (matchIndex >= matchRecipes.length - 1) return;
    matchIndex += 1;
    renderMatchAtIndex();
  });
}

document.addEventListener("keydown", (e) => {
  if (!matchRecipes || matchRecipes.length <= 1) return;
  if (e.key === "ArrowLeft") {
    if (matchIndex <= 0) return;
    matchIndex -= 1;
    renderMatchAtIndex();
  }
  if (e.key === "ArrowRight") {
    if (matchIndex >= matchRecipes.length - 1) return;
    matchIndex += 1;
    renderMatchAtIndex();
  }
});

function renderNotes(notes) {
  notesEl.innerHTML = "";
  if (!notes || notes.length === 0) return;

  for (const n of notes) {
    const div = document.createElement("div");
    div.className = "note";
    div.textContent = n;
    notesEl.appendChild(div);
  }
}

spiceInput.addEventListener("input", () => {
  updateSpiceUI();
});

if (authBtn) {
  authBtn.addEventListener("click", () => {
    if (isLoggedIn()) {
      window.location.href = "account.html";
      return;
    }
    window.location.href = "login.html";
  });
}

resetBtn.addEventListener("click", () => {
  form.reset();
  updateSpiceUI();
  setStatus("");
  clearResults();
  renderCompletedTabs();
  hasSearched = false;
  syncAuthGatedSections();
  resetBtn.disabled = true;
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  hasSearched = true;
  syncAuthGatedSections();

  const data = new FormData(form);
  const payload = Object.fromEntries(data.entries());

  payload.spiceLevel = Number(payload.spiceLevel);
  payload.maxTimeMinutes = Number(payload.maxTimeMinutes);

  setStatus("Matching recipes...");
  submitBtn.disabled = true;

  try {
    const resp = await fetch("/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(text || `Request failed (${resp.status})`);
    }

    const json = await resp.json();
    renderNotes(json.notes);
    renderRecipes(json.recipes);
    renderCompletedTabs();
    resetBtn.disabled = false;
    setStatus("Done.");
  } catch (err) {
    clearResults();
    setStatus(`Error: ${err.message || String(err)}`);
  } finally {
    submitBtn.disabled = false;
  }
});

renderCompletedTabs();
clearResults();
updateSpiceUI();
syncAuthGatedSections();

if (langSelect) {
  const initial = window.CookItUpI18n ? window.CookItUpI18n.getLang() : "en";
  langSelect.value = initial;
  langSelect.addEventListener("change", () => {
    if (window.CookItUpI18n) {
      window.CookItUpI18n.setLang(String(langSelect.value || "en"));
      window.CookItUpI18n.applyTranslations();
    }
    syncAuthGatedSections();
  });
}
applyTranslations();

registerVisitor();
window.setInterval(fetchVisitorCount, 30000);
