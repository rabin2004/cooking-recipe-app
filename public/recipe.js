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
  const el = document.getElementById("detailStatus");
  el.textContent = text;
}

function updateHaveAllButton() {
  const btn = document.getElementById("haveAllBtn");
  const boxes = Array.from(document.querySelectorAll("#ingredientList input[type='checkbox']"));
  if (!btn) return;

  if (boxes.length === 0) {
    btn.style.display = "none";
    return;
  }

  const allChecked = boxes.every((b) => b.checked);
  btn.style.display = allChecked ? "inline-flex" : "none";
}

function renderIngredients(recipe) {
  const list = document.getElementById("ingredientList");
  const countEl = document.getElementById("ingredientCount");
  list.innerHTML = "";

  if (countEl) {
    const total = recipe.ingredients ? recipe.ingredients.length : 0;
    countEl.textContent =
      total === 1 ? t("ingredient_count_one") : t("ingredient_count_many", { n: total });
  }

  if (!recipe.ingredients || recipe.ingredients.length === 0) {
    setStatus(t("recipe_no_ingredients"));
    return;
  }

  for (const ing of recipe.ingredients) {
    const row = document.createElement("label");
    row.className = "check";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.addEventListener("change", updateHaveAllButton);

    const text = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = ing.name;

    text.appendChild(name);

    if (ing.measure) {
      const measure = document.createElement("div");
      measure.className = "muted";
      measure.textContent = ing.measure;
      text.appendChild(measure);
    }

    row.appendChild(cb);
    row.appendChild(text);
    list.appendChild(row);
  }

  updateHaveAllButton();
}

async function init() {
  if (!isLoggedIn()) {
    const next = `${window.location.pathname.replace(/^\//, "")}${window.location.search}`;
    window.location.href = `login.html?next=${encodeURIComponent(next)}`;
    return;
  }

  const id = getRecipeIdFromUrl();
  const titleEl = document.getElementById("recipeTitle");
  const metaEl = document.getElementById("recipeMeta");
  const imageEl = document.getElementById("recipeImage");
  const haveAllBtn = document.getElementById("haveAllBtn");

  if (haveAllBtn) {
    haveAllBtn.addEventListener("click", () => {
      window.location.href = `steps.html?id=${encodeURIComponent(id)}&run=${Date.now()}`;
    });
  }

  if (!id) {
    titleEl.textContent = t("recipe_missing_id_title");
    setStatus(t("recipe_missing_id_hint"));
    imageEl.src = buildFallbackImageDataUrl("Missing id");
    return;
  }

  setStatus(t("recipe_loading"));

  try {
    const resp = await fetch(`/api/recipe/${encodeURIComponent(id)}`);
    if (!resp.ok) throw new Error(`Request failed (${resp.status})`);

    const recipe = await resp.json();

    titleEl.textContent = recipe.title;
    metaEl.textContent = t("recipe_ingredients_checklist");

    imageEl.alt = recipe.title;
    imageEl.referrerPolicy = "no-referrer";
    imageEl.loading = "lazy";
    imageEl.onerror = () => {
      imageEl.onerror = null;
      imageEl.src = buildFallbackImageDataUrl(recipe.title);
    };
    imageEl.src = recipe.imageUrl || buildFallbackImageDataUrl(recipe.title);

    renderIngredients(recipe);
    setStatus(t("recipe_tip"));
  } catch (err) {
    titleEl.textContent = t("recipe_could_not_load");
    setStatus(err.message || String(err));
    imageEl.src = buildFallbackImageDataUrl("Error");
  }
}

init();
