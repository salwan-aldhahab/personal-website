// Contact form: validation, service pre-selection and sending through FormSubmit.
// Without JavaScript the form still posts straight to FormSubmit, which then
// returns the visitor to this page with ?sent=1.

const form = document.getElementById("contact-form");
const success = document.getElementById("form-success");
const statusEl = document.getElementById("form-status");
const submitBtn = form.querySelector(".btn--submit");
const submitLabel = submitBtn.querySelector(".btn__label");

const ENDPOINT = "https://formsubmit.co/ajax/salwan.aldhahab@gmail.com";

// Confirmation email FormSubmit sends to the client after they submit.
const AUTORESPONSE =
  "Thanks for reaching out! I've received your project request and will email you within 1–2 business days to set up a time to talk. — Salwan Aldhahab, aldhahab.me/services";

const params = new URLSearchParams(window.location.search);

function showSuccess() {
  form.hidden = true;
  success.hidden = false;
  success.focus();
  success.scrollIntoView({ block: "center" });
}

// Back from a no-JavaScript submission
if (params.get("sent") === "1") {
  showSuccess();
}

// Pre-select the service picked on the Services page (?service=03)
const wanted = params.get("service");
if (wanted) {
  const box = form.querySelector(`input[name="services"][data-id="${CSS.escape(wanted)}"]`);
  if (box) box.checked = true;
}

// ── Validation ───────────────────────────────────────────────
const checks = [
  {
    el: form.elements.name,
    error: "name-error",
    test: (v) => v.trim().length > 1,
    msg: "Please enter your name.",
  },
  {
    el: form.elements.email,
    error: "email-error",
    test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    msg: "Please enter a valid email so I can reply.",
  },
  {
    el: form.elements.message,
    error: "message-error",
    test: (v) => v.trim().length >= 20,
    msg: "Please add a few words about what you need (at least 20 characters).",
  },
];

function setError(input, errorId, msg) {
  const errorEl = document.getElementById(errorId);
  errorEl.textContent = msg;
  if (input) {
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) {
      const ids = new Set((input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean));
      ids.add(errorId);
      input.setAttribute("aria-describedby", [...ids].join(" "));
    }
  }
}

function serviceBoxes() {
  return Array.from(form.querySelectorAll('input[name="services"]'));
}

function validate() {
  let firstBad = null;

  checks.forEach(({ el, error, test, msg }) => {
    const ok = test(el.value);
    setError(el, error, ok ? "" : msg);
    if (!ok && !firstBad) firstBad = el;
  });

  const anyService = serviceBoxes().some((b) => b.checked);
  setError(null, "services-error", anyService ? "" : "Please pick at least one option.");
  document.getElementById("services-field").classList.toggle("is-invalid", !anyService);
  if (!anyService && !firstBad) firstBad = serviceBoxes()[0];

  return firstBad;
}

// Clear an error as soon as it is fixed
checks.forEach(({ el, error, test }) => {
  el.addEventListener("input", () => {
    if (el.getAttribute("aria-invalid") === "true" && test(el.value)) setError(el, error, "");
  });
});
serviceBoxes().forEach((b) =>
  b.addEventListener("change", () => {
    if (serviceBoxes().some((x) => x.checked)) {
      setError(null, "services-error", "");
      document.getElementById("services-field").classList.remove("is-invalid");
    }
  })
);

// ── Sending ──────────────────────────────────────────────────
function setSending(sending) {
  submitBtn.disabled = sending;
  submitBtn.classList.toggle("is-sending", sending);
  submitLabel.textContent = sending ? "Sending…" : "Send message";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.textContent = "";
  statusEl.classList.remove("is-error");

  const firstBad = validate();
  if (firstBad) {
    firstBad.focus();
    statusEl.textContent = "Please fix the highlighted fields.";
    statusEl.classList.add("is-error");
    return;
  }

  // Bots fill the hidden field; pretend it worked and send nothing.
  if (form.elements._honey.value) {
    showSuccess();
    return;
  }

  const data = new FormData(form);
  const payload = {
    _subject: `New project request: ${data.getAll("services").join(", ")}`,
    _template: "table",
    _captcha: "false",
    _autoresponse: AUTORESPONSE,
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    phone: data.get("phone").trim() || "Not given",
    business: data.get("business").trim() || "Not given",
    services: data.getAll("services").join(", "),
    message: data.get("message").trim(),
    timeline: data.get("timeline") || "Not given",
    meeting: data.get("meeting"),
    availability: data.get("availability").trim() || "Not given",
  };

  setSending(true);
  // FormSubmit's free server can take several seconds (it also sends the
  // client's confirmation email), so reassure the visitor and give up after 30 s.
  const slowNote = setTimeout(() => {
    statusEl.textContent = "Still sending… this can take up to 15 seconds. Please keep this page open.";
  }, 3000);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok || String(result.success) !== "true") {
      throw new Error(result.message || `HTTP ${res.status}`);
    }
    clearTimeout(slowNote);
    clearTimeout(timeout);
    statusEl.textContent = "";
    showSuccess();
  } catch (err) {
    clearTimeout(slowNote);
    clearTimeout(timeout);
    statusEl.classList.add("is-error");
    statusEl.innerHTML =
      'Sorry, your message couldn’t be sent. Please try again, or email me directly at ' +
      '<a href="mailto:salwan.aldhahab@gmail.com?subject=Services%20inquiry">salwan.aldhahab@gmail.com</a>.';
    setSending(false);
  }
});
