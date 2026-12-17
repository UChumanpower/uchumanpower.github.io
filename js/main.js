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
    const btn = form.querySelector(".send-btn");
    const btnLabel = btn.querySelector(".send-label");
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const say = (msg, cls) => { if (status) { status.textContent = msg; status.className = "form-status" + (cls ? " " + cls : ""); } };
    const setBtn = (state, text) => { btn.dataset.state = state; btnLabel.textContent = text; };

    // Restart a CSS animation class, even if it's already on, and take it off when it finishes
    const replay = (el, cls) => {
      el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
      const done = e => { if (e.target === el && !e.pseudoElement) { el.classList.remove(cls); el.removeEventListener("animationend", done); } };
      el.addEventListener("animationend", done);
    };

    // Message placeholder changes with the topic
    const topic = form.elements.topic, message = form.elements.message;
    const hints = {
      "Sponsorship": "Tell us a bit about your company and how you'd like to support the team.",
      "Joining the team": "What are you studying, and what would you like to work on?",
      "Outreach visit": "Your school or event, the date, and roughly how many students.",
      "Media": "Who you're with, what the story is, and your deadline.",
      "Something else": "How can we help?"
    };
    const setHint = () => { message.placeholder = hints[topic.value] || "How can we help?"; };
    topic.addEventListener("change", setHint);
    setHint();

    // Field checks: return an error message, or "" when the field is fine
    const checks = {
      name: v => v ? "" : "Please enter your name.",
      email: v => !v ? "Please enter your email."
        : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "That email doesn't look right.",
      message: v => v ? "" : "Please enter your message."
    };
    // "2 things to fix above": counts down as fields get fixed, clears at zero
    let shownLeft = 0;
    const sayLeft = () => {
      const left = form.querySelectorAll("[aria-invalid]").length;
      if (left === shownLeft) return;
      shownLeft = left;
      say(left === 0 ? "" : left === 1 ? "One thing to fix above." : left + " things to fix above.", left ? "err" : "");
    };
    const check = name => {
      const el = form.elements[name], err = document.getElementById("cf-" + name + "-err");
      const problem = checks[name](el.value.trim());
      if (problem) { el.setAttribute("aria-invalid", "true"); err.textContent = problem; err.hidden = false; }
      else { el.removeAttribute("aria-invalid"); err.textContent = ""; err.hidden = true; }
      return !problem;
    };
    Object.keys(checks).forEach(name => {
      const el = form.elements[name];
      // Fields are only checked on Send (checking on blur shifted the button mid-click).
      // Once a field is flagged, it updates as you type and clears the moment it's right.
      el.addEventListener("input", () => {
        if (el.hasAttribute("aria-invalid")) { check(name); if (shownLeft) sayLeft(); }
      });
    });

    // Sparkle burst out of the button when a message sends
    const sparkle = () => {
      if (reduceMotion) return;
      const colours = ["#fff", "#ff1a1a", "#fff", "#ff8080"];
      const n = 16;
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        const angle = (i / n) * Math.PI * 2 + Math.random() * 0.35;
        const dist = 42 + Math.random() * 44;
        s.className = "spark";
        s.style.setProperty("--dx", (Math.cos(angle) * dist * 1.35).toFixed(1) + "px");
        s.style.setProperty("--dy", (Math.sin(angle) * dist).toFixed(1) + "px");
        s.style.setProperty("--s", (6 + Math.random() * 9).toFixed(1) + "px");
        s.style.setProperty("--r", Math.round(90 + Math.random() * 180) + "deg");
        s.style.setProperty("--delay", Math.round(Math.random() * 90) + "ms");
        s.style.background = colours[i % colours.length];
        s.addEventListener("animationend", () => s.remove());
        btn.appendChild(s);
      }
    };

    let resetTimer;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (btn.dataset.state === "sending") return;
      const f = new FormData(form);
      if (f.get("botcheck")) return;

      // Anything wrong: flag every bad field, shake the form, buzz phones, jump to the first problem
      const bad = Object.keys(checks).filter(name => !check(name));
      if (bad.length) {
        shownLeft = -1; sayLeft();
        replay(form, "is-shaking");
        bad.forEach(name => replay(form.elements[name], "is-pulsing"));
        form.elements[bad[0]].focus();
        try { if (navigator.vibrate) navigator.vibrate([40, 30, 40]); } catch (err) {}
        return;
      }

      const subject = "Website enquiry: " + f.get("topic");
      if (!WEB3FORMS_KEY) {
        const to = document.querySelector("[data-email]").textContent.trim();
        const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
        location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
      }

      clearTimeout(resetTimer);
      btn.style.minWidth = btn.offsetWidth + "px";   // stops the button jumping in width as its text changes
      btn.disabled = true; setBtn("sending", "Sending…"); shownLeft = 0; say("");
      try {
        f.append("access_key", WEB3FORMS_KEY);
        f.append("subject", subject);
        f.append("from_name", "UC Human Power website");
        const r = await fetch("https://api.web3forms.com/submit", { method: "POST", body: f, headers: { Accept: "application/json" } });
        const j = await r.json();
        if (!j.success) throw new Error(j.message || "Send failed");
        form.reset(); setHint();
        setBtn("sent", "Sent!");
        replay(btn, "is-popping");
        sparkle();
        say("Thanks, your message is on its way. We'll get back to you soon.", "ok");
        resetTimer = setTimeout(() => { setBtn("idle", "Send message"); btn.disabled = false; }, 4000);
      } catch (err) {
        setBtn("idle", "Send message"); btn.disabled = false;
        replay(btn, "is-shaking");
        say("Sorry, that didn't send. Please email us directly instead.", "err");
      }
    });
  }

  /* ---------- footer year ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
