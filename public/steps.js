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
          <stop offset="0%" stop-color="#d4af37" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#ffd56a" stop-opacity="0.40" />
        </linearGradient>
      </defs>
      <rect width="900" height="600" fill="#0a0a0a" />
      <rect x="30" y="30" width="840" height="540" rx="28" fill="url(#g)" />
      <text x="60" y="320" fill="rgba(245,245,245,0.92)" font-family="Inter, Segoe UI, Arial" font-size="44" font-weight="700">${safeTitle}</text>
      <text x="60" y="370" fill="rgba(245,245,245,0.72)" font-family="Inter, Segoe UI, Arial" font-size="20">Image unavailable</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getRecipeIdFromUrl() {
  const url = new URL(window.location.href);
  return url.searchParams.get("id");
}

function getRunTokenFromUrl() {
  const url = new URL(window.location.href);
  return url.searchParams.get("run");
}

function isLoggedIn() {
  try {
    return localStorage.getItem("cookitup_logged_in") === "1";
  } catch {
    return false;
  }
}

function t(key, vars) {
  return window.CookItUpI18n ? window.CookItUpI18n.t(key, vars) : key;
}

function setStatus(text) {
  const el = document.getElementById("stepsStatus");
  el.textContent = text;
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

function saveCompletedRecipes(list) {
  try {
    localStorage.setItem("cookitup_completed_recipes", JSON.stringify(list));
  } catch {
    // ignore
  }
}

function upsertCompletedRecipe(item) {
  const list = loadCompletedRecipes();
  const id = item && item.id ? String(item.id) : "";
  if (!id) return;

  const existing = list.find((x) => x && String(x.id) === id);
  const existingCount = existing && Number(existing.cookCount) ? Number(existing.cookCount) : 0;
  const cookCount = existingCount + 1;

  const next = [
    {
      id,
      title: String(item.title || ""),
      imageUrl: item.imageUrl ? String(item.imageUrl) : null,
      completedAt: Date.now(),
      cookCount
    },
    ...list.filter((x) => x && String(x.id) !== id)
  ].slice(0, 12);

  saveCompletedRecipes(next);
}

function getProgressKey(recipeId) {
  return `cookitup_steps_${encodeURIComponent(recipeId)}`;
}

function loadProgress(recipeId) {
  try {
    const raw = sessionStorage.getItem(getProgressKey(recipeId));
    if (!raw) return { index: 0 };
    const parsed = JSON.parse(raw);
    const idx = Number(parsed && parsed.index);
    if (Number.isFinite(idx) && idx >= 0) return { index: idx };
    return { index: 0 };
  } catch {
    return { index: 0 };
  }
}

function saveProgress(recipeId, index) {
  try {
    sessionStorage.setItem(getProgressKey(recipeId), JSON.stringify({ index }));
  } catch {
    // ignore
  }
}

function resetProgressForNewRun(recipeId) {
  try {
    sessionStorage.removeItem(getProgressKey(recipeId));
  } catch {
    // ignore
  }
}

function renderSingleStep({ recipeId, steps, index }) {
  const progressEl = document.getElementById("stepProgress");
  const cardEl = document.getElementById("stepCard");
  const doneEl = document.getElementById("stepDone");
  const numEl = document.getElementById("stepNumber");
  const textEl = document.getElementById("stepText");
  const cookedBtn = document.getElementById("cookedBtn");

  if (!Array.isArray(steps) || steps.length === 0) {
    if (progressEl) progressEl.textContent = "";
    if (cardEl) cardEl.style.display = "none";
    if (cookedBtn) cookedBtn.style.display = "none";
    setStatus(t("steps_no_steps"));
    return;
  }

  const isDone = index >= steps.length;
  if (isDone) {
    if (progressEl) progressEl.textContent = t("completed_of", { done: steps.length, total: steps.length });
    if (cardEl) cardEl.style.display = "none";
    if (cookedBtn) cookedBtn.style.display = "inline-flex";
    setStatus(t("steps_all_done"));
    return;
  }

  if (cookedBtn) cookedBtn.style.display = "none";
  if (cardEl) cardEl.style.display = "flex";
  if (doneEl) doneEl.checked = false;

  const stepNumber = index + 1;
  if (progressEl) progressEl.textContent = t("step_of", { current: stepNumber, total: steps.length });
  if (numEl) numEl.textContent = `${stepNumber}.`;
  if (textEl) textEl.textContent = steps[index];
  setStatus(t("steps_check_box"));

  if (doneEl) {
    doneEl.onchange = () => {
      if (!doneEl.checked) return;
      const nextIndex = index + 1;
      saveProgress(recipeId, nextIndex);
      // small delay for perceived feedback
      setTimeout(() => renderSingleStep({ recipeId, steps, index: nextIndex }), 180);
    };
  }
}

async function init() {
  if (!isLoggedIn()) {
    const next = `${window.location.pathname.replace(/^\//, "")}${window.location.search}`;
    window.location.href = `login.html?next=${encodeURIComponent(next)}`;
    return;
  }

  const id = getRecipeIdFromUrl();
  const runToken = getRunTokenFromUrl();
  const titleEl = document.getElementById("stepsTitle");
  const imageEl = document.getElementById("stepsImage");
  const backEl = document.getElementById("backToIngredients");
  const cookedBtn = document.getElementById("cookedBtn");

  let loadedRecipe = null;

  if (!id) {
    titleEl.textContent = t("steps_missing_id_title");
    setStatus(t("steps_missing_id_hint"));
    imageEl.src = buildFallbackImageDataUrl("Missing id");
    return;
  }

  // If this page load was initiated as a new cook run, reset progress once,
  // then remove the run param so refresh keeps your place.
  if (runToken) {
    resetProgressForNewRun(id);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("run");
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
  }

  if (backEl) backEl.href = `recipe.html?id=${encodeURIComponent(id)}`;

  if (cookedBtn) {
    cookedBtn.addEventListener("click", () => {
      if (loadedRecipe) {
        upsertCompletedRecipe({
          id,
          title: loadedRecipe.title,
          imageUrl: loadedRecipe.imageUrl || null
        });
      }
      window.location.href = `/?completed=${encodeURIComponent(id)}`;
    });
  }

  setStatus(t("steps_loading"));

  try {
    const resp = await fetch(`/api/recipe/${encodeURIComponent(id)}`);
    if (!resp.ok) throw new Error(`Request failed (${resp.status})`);

    const recipe = await resp.json();
    loadedRecipe = recipe;

    titleEl.textContent = recipe.title;

    imageEl.alt = recipe.title;
    imageEl.referrerPolicy = "no-referrer";
    imageEl.loading = "lazy";
    imageEl.onerror = () => {
      imageEl.onerror = null;
      imageEl.src = buildFallbackImageDataUrl(recipe.title);
    };
    imageEl.src = recipe.imageUrl || buildFallbackImageDataUrl(recipe.title);

    const steps = Array.isArray(recipe.steps) ? recipe.steps : [];
    const progress = loadProgress(id);
    renderSingleStep({ recipeId: id, steps, index: progress.index });
  } catch (err) {
    titleEl.textContent = t("steps_could_not_load");
    setStatus(err.message || String(err));
    imageEl.src = buildFallbackImageDataUrl("Error");
  }
}

init();
