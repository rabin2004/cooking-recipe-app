const form = document.getElementById("feedbackForm");
const submitBtn = document.getElementById("fbSubmit");
const statusEl = document.getElementById("fbStatus");

function setStatus(msg) {
  if (!statusEl) return;
  statusEl.textContent = msg;
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? String(el.value || "").trim() : "";
}

function isValidEmail(email) {
  const s = String(email || "").trim();
  if (!s) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      name: getVal("fbName"),
      phone: getVal("fbPhone"),
      email: getVal("fbEmail"),
      message: getVal("fbMessage")
    };

    if (!payload.message) {
      setStatus("Please enter a message.");
      return;
    }

    if (!payload.email || !isValidEmail(payload.email)) {
      setStatus("Please enter a valid email.");
      return;
    }

    submitBtn.disabled = true;
    setStatus("Submitting...");

    try {
      const resp = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(text || `Request failed (${resp.status})`);
      }

      const json = await resp.json();
      form.reset();
      if (json && json.id) {
        const msg = json && json.message ? String(json.message) : "Feedback submitted successfully.";
        setStatus(`${msg} Confirmation: ${String(json.id)}`);
      } else {
        setStatus("Feedback submitted successfully.");
      }
    } catch (err) {
      setStatus(`Error: ${err.message || String(err)}`);
    } finally {
      submitBtn.disabled = false;
    }
  });
}
