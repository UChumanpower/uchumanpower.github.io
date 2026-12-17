/* =========================================================================
   UC Human Power — shared page behaviour (every page loads this)
   ========================================================================= */

/* Yellow "draft notes" highlights on text that still needs checking.
   true = show highlights, the toggle button and placeholders (for reviewing).
   false = the clean public site. */
const DRAFT_NOTES = false;

/* Contact form. Get a free access key at https://web3forms.com using the club's
   email address and paste it here. Messages then arrive in that inbox.
   While it's empty, the form opens the visitor's email app instead. */
const WEB3FORMS_KEY = "e94235d6-86ec-45a8-bdc7-f3edbc14b648";

(function () {
  /* ---------- draft notes ---------- */
  const dt = document.querySelector(".draft-toggle");
  if (DRAFT_NOTES) {
    let on = true;
    try { on = localStorage.getItem("uchp-draft-notes") !== "off"; } catch (e) {}
    document.body.classList.add("has-draft");
    const set = v => {
      document.body.classList.toggle("draft", v);
      if (dt) { dt.setAttribute("aria-pressed", String(v)); dt.textContent = v ? "● Draft notes on: highlighted text needs checking" : "○ Draft notes off"; }
      try { localStorage.setItem("uchp-draft-notes", v ? "on" : "off"); } catch (e) {}
    };
    set(on);
    if (dt) dt.addEventListener("click", () => set(!document.body.classList.contains("draft")));
  } else if (dt) {
    dt.remove();
  }

  /* ---------- nav ---------- */
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  const closeMenu = () => { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; };
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  links.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach(e => e.classList.add("in-view"));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(e => io.observe(e));
    // anything already on screen (e.g. after jumping to #become) shows straight away
    requestAnimationFrame(() => els.forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in-view"); }));
  }

  /* ---------- contact form ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const status = form.querySelector(".form-status");
    const say = (msg, cls) => { if (status) { status.textContent = msg; status.className = "form-status" + (cls ? " " + cls : ""); } };
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const f = new FormData(form);
      if (f.get("botcheck")) return;
      const subject = "Website enquiry: " + f.get("topic");
      if (!WEB3FORMS_KEY) {
        const to = document.querySelector("[data-email]").textContent.trim();
        const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
        location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true; say("Sending…");
      try {
        f.append("access_key", WEB3FORMS_KEY);
        f.append("subject", subject);
        f.append("from_name", "UC Human Power website");
        const r = await fetch("https://api.web3forms.com/submit", { method: "POST", body: f, headers: { Accept: "application/json" } });
        const j = await r.json();
        if (!j.success) throw new Error(j.message || "Send failed");
        form.reset(); say("Thanks, your message is on its way. We'll get back to you soon.", "ok");
      } catch (err) {
        say("Sorry, that didn't send. Please email us directly instead.", "err");
      } finally {
        btn.disabled = false;
      }
    });
  }

  /* ---------- footer year ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
