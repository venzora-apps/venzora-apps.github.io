// Small enhancements. Every page works and reads fine without this file:
// it adds the app filter, the tilt and pull effects and the phone demos.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

  // Keep the © year current without rebuilding.
  const year = String(new Date().getFullYear());
  $$("[data-year]").forEach((el) => (el.textContent = year));

  // A line under the header once the page scrolls.
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Replays a short CSS animation on an element.
  const replay = (el, cls) => {
    if (!el || reduce) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  };

  // A message sliding down from the top of a phone's screen.
  const say = (screen, text) => {
    const toast = screen?.querySelector("[data-toast]");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(toast._hide);
    toast._hide = setTimeout(() => toast.classList.remove("is-on"), 2800);
  };

  // ── All apps: filter by category ──────────────────────────────────────────
  // Without this script every app is listed, so the buttons only appear here.
  const shelf = document.querySelector("[data-shelf]");
  const filters = document.querySelector("[data-filters]");
  if (shelf && filters) {
    filters.hidden = false;
    const buttons = $$("[data-filter]", filters);
    const rows = $$("[data-cat]", shelf);
    const apply = (id) => {
      if (!buttons.some((b) => b.dataset.filter === id)) id = "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
      rows.forEach((row) => (row.hidden = id !== "all" && row.dataset.cat !== id));
    };
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        apply(b.dataset.filter);
        history.replaceState(null, "", b.dataset.filter === "all" ? location.pathname : `#${b.dataset.filter}`);
      })
    );
    const fromAddress = () => apply(decodeURIComponent(location.hash.slice(1)) || "all");
    addEventListener("hashchange", fromAddress);
    fromAddress();
  }

  // ── Phones that lean toward the pointer ───────────────────────────────────
  if (mouse && !reduce) {
    $$("[data-stage]").forEach((stage) => {
      const scene = stage.querySelector("[data-tilt]");
      if (!scene) return;
      let raf = 0;
      let x = 0;
      let y = 0;
      stage.addEventListener("pointermove", (e) => {
        const r = stage.getBoundingClientRect();
        x = (e.clientX - r.left) / r.width - 0.5;
        y = (e.clientY - r.top) / r.height - 0.5;
        if (!raf)
          raf = requestAnimationFrame(() => {
            raf = 0;
            scene.style.setProperty("--ry", `${(x * 20).toFixed(2)}deg`);
            scene.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
          });
      });
      stage.addEventListener("pointerleave", () => {
        scene.style.removeProperty("--rx");
        scene.style.removeProperty("--ry");
      });
    });

    // Main buttons and the big email lean slightly toward the pointer.
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.translate = `${(dx * 0.16).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
      });
      el.addEventListener("pointerleave", () => (el.style.translate = ""));
    });
  }

  // ── SpendSense: price → hours, with the app's own maths ───────────────────
  const workTime = (hours) => {
    if (!isFinite(hours) || hours <= 0) return "0 hours";
    if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} minutes`;
    const whole = Math.round(hours);
    const days = Math.floor(whole / 8);
    const rest = whole % 8;
    const parts = [];
    if (days) parts.push(`${days.toLocaleString("en-US")} work day${days === 1 ? "" : "s"}`);
    if (rest) parts.push(`${rest} hour${rest === 1 ? "" : "s"}`);
    return parts.join(" and ") || "0 hours";
  };
  $$("[data-calc]").forEach((form) => {
    const ret = Number(form.dataset.return) || 0;
    const years = Number(form.dataset.years) || 0;
    const screen = form.closest(".scr");
    const stage = form.closest("[data-stage]");
    const update = () => {
      const price = Math.max(0, Number(form.price.value) || 0);
      const rate = Number(form.rate.value);
      const text = rate > 0 ? workTime(price / rate) : "Add your pay";
      if (form.hours.value !== text) {
        form.hours.value = text;
        form.hours.classList.toggle("is-long", text.length > 12);
        replay(form.hours, "is-tick");
      }
      form.future.value = money(price * Math.pow(1 + ret / 100, years));
    };
    form.addEventListener("input", update);
    form.addEventListener("submit", (e) => e.preventDefault());
    form.querySelector("[data-skip]")?.addEventListener("click", () => {
      const price = Math.max(0, Number(form.price.value) || 0);
      say(screen, `That was the power move. ${money(price)} saved.`);
      // The savings goal next to the phone fills up.
      const goal = stage?.querySelector("[data-goal]");
      if (goal) {
        const target = Number(goal.dataset.goal);
        const saved = Math.min(target, Number(goal.dataset.current) + price);
        goal.dataset.current = String(saved);
        const pct = Math.round((saved / target) * 100);
        goal.querySelector(".u-bar span").style.width = pct + "%";
        goal.querySelector("[data-progress-label]").textContent = pct + "%";
        const label = goal.querySelector("[data-progress-text]");
        if (label) label.textContent = `${money(saved)} of ${money(target)} saved`;
        replay(goal, "is-pop");
      }
      replay(stage?.querySelector("[data-note]"), "is-pop");
    });
    form.querySelector("[data-proceed]")?.addEventListener("click", () => say(screen, "Purchase logged."));
  });

  // ── JoinDo: ask to join an activity, and get approved ─────────────────────
  $$("[data-join]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-done")) return;
      btn.classList.add("is-done");
      btn.textContent = "Requested";
      const act = btn.closest(".act");
      const stage = btn.closest("[data-stage]");
      setTimeout(() => {
        btn.textContent = "You're in";
        const going = act?.querySelector("[data-going]");
        if (going) going.textContent = String(Number(going.textContent) + 1);
        say(btn.closest(".scr"), btn.dataset.approved || `${btn.dataset.host} approved your request.`);
        const note = stage?.querySelector("[data-note]");
        const title = act?.querySelector(".u-title")?.textContent;
        const line = note?.querySelector(".u-text");
        if (line && title) line.textContent = `Your request to join ${title} was approved.`;
        replay(note, "is-pop");
      }, 1100);
    });
  });

  // ── Policies: mark the section you're reading in the Contents list ────────
  const links = $$(".toc a");
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const visible = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
      const current = sections.find((s) => visible.has(s.id));
      if (current) links.forEach((a) => a.classList.toggle("is-active", a === byId.get(current.id)));
    },
    { rootMargin: "0px 0px -60% 0px" }
  );
  sections.forEach((s) => io.observe(s));
})();
