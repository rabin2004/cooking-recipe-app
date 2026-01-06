const path = require("path");
const fs = require("fs");
const fsp = require("fs/promises");
const express = require("express");

const fetchImpl = globalThis.fetch ? globalThis.fetch.bind(globalThis) : require("node-fetch");

const { getRecipeMatches, getRecipeById } = require("./src/recipes");

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const VISITOR_STORE_PATH = path.join(__dirname, "visitor-store.json");
const FEEDBACK_STORE_PATH = path.join(__dirname, "feedback-store.json");

function safeJsonParse(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function postJsonWithStatusAuth(url, body, headers) {
  const { controller, timeoutId } = withTimeout(20000);
  try {
    const resp = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(headers || {}) },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const text = await resp.text();
    const json = text ? safeJsonParse(text) : null;
    return { ok: resp.ok, status: resp.status, json, text };
  } catch (err) {
    return { ok: false, status: 0, json: null, text: err && err.message ? String(err.message) : "" };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function loadVisitorStore() {
  try {
    const raw = await fsp.readFile(VISITOR_STORE_PATH, "utf8");
    const parsed = safeJsonParse(raw);
    if (!parsed || typeof parsed !== "object") return { count: 0, ids: [] };
    const count = Number(parsed.count) || 0;
    const ids = Array.isArray(parsed.ids) ? parsed.ids.map((x) => String(x)) : [];
    return { count, ids };
  } catch {
    return { count: 0, ids: [] };
  }
}

async function saveVisitorStore(store) {
  const payload = {
    count: Number(store.count) || 0,
    ids: Array.isArray(store.ids) ? store.ids.map((x) => String(x)) : []
  };
  const tmp = `${VISITOR_STORE_PATH}.tmp`;
  await fsp.writeFile(tmp, JSON.stringify(payload), "utf8");
  await fsp.rename(tmp, VISITOR_STORE_PATH);
}

let visitorStorePromise = null;
function getVisitorStore() {
  if (!visitorStorePromise) visitorStorePromise = loadVisitorStore();
  return visitorStorePromise;
}

let visitorWriteQueue = Promise.resolve();
function queueVisitorWrite(fn) {
  visitorWriteQueue = visitorWriteQueue.then(fn, fn);
  return visitorWriteQueue;
}

let feedbackWriteQueue = Promise.resolve();
function queueFeedbackWrite(fn) {
  feedbackWriteQueue = feedbackWriteQueue.then(fn, fn);
  return feedbackWriteQueue;
}

async function loadFeedbackStore() {
  try {
    const raw = await fsp.readFile(FEEDBACK_STORE_PATH, "utf8");
    const parsed = safeJsonParse(raw);
    if (!parsed || typeof parsed !== "object") return { submissions: [] };
    const submissions = Array.isArray(parsed.submissions) ? parsed.submissions : [];
    return { submissions };
  } catch {
    return { submissions: [] };
  }
}

async function saveFeedbackStore(store) {
  const payload = {
    submissions: Array.isArray(store.submissions) ? store.submissions : []
  };
  const tmp = `${FEEDBACK_STORE_PATH}.tmp`;
  await fsp.writeFile(tmp, JSON.stringify(payload), "utf8");
  await fsp.rename(tmp, FEEDBACK_STORE_PATH);
}

function getCompanyFeedbackEmail() {
  const raw = process.env.COMPANY_FEEDBACK_EMAIL ? String(process.env.COMPANY_FEEDBACK_EMAIL) : "feedback@company.example";
  return raw.trim() || "feedback@company.example";
}

async function sendFeedbackEmailPlaceholder({ to, subject, text }) {
  const payload = {
    to,
    subject,
    text
  };
  // Placeholder: replace with real SMTP/Nodemailer implementation later.
  // eslint-disable-next-line no-console
  console.log("[feedback-email-placeholder]", JSON.stringify(payload));
}

app.use(express.json({ limit: "64kb" }));

app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON" });
    return;
  }
  next(err);
});
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/visitors", async (req, res) => {
  try {
    const store = await getVisitorStore();
    res.json({ count: Number(store.count) || 0 });
  } catch {
    res.status(500).json({ error: "Failed to load visitors" });
  }
});

app.post("/api/feedback", async (req, res) => {
  const body = req.body || {};
  const name = body.name ? String(body.name).trim() : "";
  const phone = body.phone ? String(body.phone).trim() : "";
  const email = body.email ? String(body.email).trim() : "";
  const message = body.message ? String(body.message).trim() : "";

  if (!email) {
    res.status(400).json({ error: "Email is required" });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Invalid email" });
    return;
  }

  if (!message) {
    res.status(400).json({ error: "Message is required" });
    return;
  }

  const entry = {
    id: `fb_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    ts: new Date().toISOString(),
    name,
    phone,
    email,
    message
  };

  try {
    await queueFeedbackWrite(async () => {
      const store = await loadFeedbackStore();
      store.submissions.unshift(entry);
      // Keep the store bounded.
      store.submissions = store.submissions.slice(0, 500);
      await saveFeedbackStore(store);
    });

    await sendFeedbackEmailPlaceholder({
      to: getCompanyFeedbackEmail(),
      subject: `New feedback (${entry.id})`,
      text: [
        `Submission: ${entry.id}`,
        `Time: ${entry.ts}`,
        `From: ${entry.email}`,
        entry.name ? `Name: ${entry.name}` : null,
        entry.phone ? `Phone: ${entry.phone}` : null,
        "",
        entry.message
      ]
        .filter(Boolean)
        .join("\n")
    });

    res.json({
      ok: true,
      id: entry.id,
      message: "Thanks! Your feedback was submitted successfully."
    });
  } catch {
    res.status(500).json({ error: "Failed to save feedback" });
  }
});

app.post("/api/visitors/register", async (req, res) => {
  const visitorId = req.body && req.body.visitorId ? String(req.body.visitorId).trim() : "";
  if (!visitorId) {
    res.status(400).json({ error: "Missing visitorId" });
    return;
  }

  try {
    await queueVisitorWrite(async () => {
      const store = await getVisitorStore();
      const exists = store.ids.includes(visitorId);
      if (!exists) {
        store.ids.push(visitorId);
        store.count = (Number(store.count) || 0) + 1;
        await saveVisitorStore(store);
      }
    });

    const store = await getVisitorStore();
    res.json({ count: Number(store.count) || 0 });
  } catch {
    res.status(500).json({ error: "Failed to register visitor" });
  }
});

function withTimeout(ms) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ms);
  return { controller, timeoutId };
}

async function fetchJson(url) {
  const { controller, timeoutId } = withTimeout(5000);
  try {
    const resp = await fetchImpl(url, { signal: controller.signal });
    if (!resp.ok) return null;
    return await resp.json();
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function fetchJsonWithStatus(url) {
  const { controller, timeoutId } = withTimeout(7000);
  try {
    const resp = await fetchImpl(url, { signal: controller.signal });
    const text = await resp.text();
    const json = text ? safeJsonParse(text) : null;
    return { ok: resp.ok, status: resp.status, json, text };
  } catch (err) {
    return { ok: false, status: 0, json: null, text: err && err.message ? String(err.message) : "" };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function postJsonWithStatus(url, body) {
  const { controller, timeoutId } = withTimeout(15000);
  try {
    const resp = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const text = await resp.text();
    const json = text ? safeJsonParse(text) : null;
    return { ok: resp.ok, status: resp.status, json, text };
  } catch (err) {
    return { ok: false, status: 0, json: null, text: err && err.message ? String(err.message) : "" };
  } finally {
    clearTimeout(timeoutId);
  }
}


app.get("/api/recipe/:id", async (req, res) => {
  const id = String(req.params.id || "").trim();
  if (!id) {
    res.status(400).json({ error: "Missing recipe id" });
    return;
  }

  const recipe = getRecipeById(id);
  if (!recipe) {
    res.status(404).json({ error: "Unknown recipe id" });
    return;
  }

  res.json({
    id,
    title: recipe.title,
    imageUrl: null,
    sourceUrl: null,
    ingredients: recipe.ingredients,
    instructions: recipe.steps ? recipe.steps.join("\n") : "",
    steps: recipe.steps || []
  });
});

app.post("/api/recipes", async (req, res) => {
  const preferences = req.body || {};
  const result = getRecipeMatches(preferences);
  const recipes = result.recipes.map((r) => ({
    id: r.id,
    title: r.title,
    imageUrl: null,
    sourceUrl: null,
    imageQuery: r.imageQuery || null
  }));
  res.json({
    preferences: result.normalizedPreferences,
    recipes,
    notes: result.notes
  });
});

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Cooking Recipe App running on http://localhost:${PORT}`);
});
