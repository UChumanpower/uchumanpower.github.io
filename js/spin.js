/* =========================================================================
   Drag-to-rotate render (vehicles page). A turntable render exported as
   numbered frames: drag, swipe or use the arrow keys to spin it.

   <figure data-spin data-frames="100" data-start="12"
           data-src="assets/images/kakahi-spin/kakahi-{n}.webp"> ... </figure>
   {n} is the frame number, padded to 3 digits (000, 001, ...).
   ========================================================================= */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-spin]").forEach(fig => {
    const stage = fig.querySelector(".spin-stage");
    const img = fig.querySelector("img");
    const total = parseInt(fig.dataset.frames, 10);
    const src = n => fig.dataset.src.replace("{n}", String(n).padStart(3, "0"));
    const frames = new Array(total);
    let current = parseInt(fig.dataset.start || "0", 10) % total;
    let loaded = 0, loading = false;

    const ok = i => frames[i] && frames[i].complete && frames[i].naturalWidth;
    const show = n => {
      n = ((Math.round(n) % total) + total) % total;
      // use this frame, or the nearest one that has loaded so the turn never freezes
      for (let d = 0; d <= total / 2; d++) {
        const a = (n + d) % total, b = (n - d + total) % total;
        if (ok(a)) { img.src = frames[a].src; break; }
        if (ok(b)) { img.src = frames[b].src; break; }
      }
      current = n;
      stage.setAttribute("aria-valuenow", String(Math.round(n * 360 / total)));
    };

    const preload = () => {
      if (loading) return;
      loading = true;
      for (let i = 0; i < total; i++) {
        const im = new Image();
        im.decoding = "async";
        im.onload = im.onerror = () => { if (++loaded === total) fig.classList.add("is-ready"); };
        im.src = src(i);
        frames[i] = im;
      }
    };

    /* ---------- drag / swipe ---------- */
    let dragging = false, startX = 0, startFrame = 0, lastX = 0, lastT = 0, velocity = 0, raf = 0;
    const stepPx = () => stage.clientWidth * 0.45 / total;   // one full turn per drag across the vehicle (just under half the stage)
    const stopAuto = () => { cancelAnimationFrame(raf); raf = 0; };
    const used = () => fig.classList.add("is-used");

    stage.addEventListener("pointerdown", e => {
      preload(); stopAuto(); used();
      dragging = true; startX = lastX = e.clientX; startFrame = current; lastT = performance.now(); velocity = 0;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
    });
    stage.addEventListener("pointermove", e => {
      if (!dragging) return;
      const now = performance.now();
      velocity = (e.clientX - lastX) / Math.max(1, now - lastT);   // px per ms
      lastX = e.clientX; lastT = now;
      show(startFrame - (e.clientX - startX) / stepPx());           // drag right = nose turns right
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      if (reduce) return;
      let v = -velocity * 16 / stepPx();                            // frames per animation frame
      const glide = () => {
        if (Math.abs(v) < 0.05) { raf = 0; return; }
        show(current + v); v *= 0.92; raf = requestAnimationFrame(glide);
      };
      raf = requestAnimationFrame(glide);
    };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);

    /* ---------- keyboard ---------- */
    stage.addEventListener("keydown", e => {
      const step = e.shiftKey ? 5 : 1;
      if (e.key === "ArrowRight") show(current - step);
      else if (e.key === "ArrowLeft") show(current + step);
      else return;
      e.preventDefault(); preload(); stopAuto(); used();
    });

    /* ---------- load when close, then one slow turn to show it moves ---------- */
    const spinOnce = () => {
      if (reduce || fig.classList.contains("is-used")) return;
      const from = current, t0 = performance.now(), dur = 4200;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        show(from + ease * total);
        if (p < 1) raf = requestAnimationFrame(tick); else raf = 0;
      };
      raf = requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es, io) => es.forEach(en => { if (en.isIntersecting) { preload(); io.disconnect(); } }),
        { rootMargin: "600px 0px" }).observe(fig);
      new IntersectionObserver((es, io) => es.forEach(en => {
        if (!en.isIntersecting) return;
        io.disconnect();
        const go = () => (fig.classList.contains("is-ready") ? spinOnce() : setTimeout(go, 150));
        go();
      }), { threshold: 0.6 }).observe(fig);
    } else {
      preload();
    }
    show(current);
  });
})();
