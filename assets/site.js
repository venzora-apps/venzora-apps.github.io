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

  // ── "Write to me": links marked data-contact open a small message box ─────
  // The message goes to the inbox through the form service in site.js
  // (contactForm). Pressing Send thanks the visitor straight away and shows
  // "Sending…" until the service confirms, so nobody waits on a frozen button.
  // If sending fails, the message comes back into the box (reopening it if it
  // was closed) and the Gmail and email-app links carry it over.
  const dlg = document.getElementById("write");
  if (dlg && typeof dlg.showModal === "function") {
    const form = dlg.querySelector("form");
    const done = dlg.querySelector(".write-done");
    const status = dlg.querySelector(".write-status");
    const state = dlg.querySelector("[data-state]");
    const stateText = dlg.querySelector("[data-state-text]");
    const send = dlg.querySelector("[data-send]");
    const gmail = dlg.querySelector("[data-gmail]");
    const mailtoLink = dlg.querySelector("[data-mailto]");
    const { endpoint, email: to, brand } = dlg.dataset;
    const enc = encodeURIComponent;
    const subject = () => {
      const about = form.about.value.trim();
      return about ? `${about} (${brand} website)` : `Message from the ${brand} website`;
    };
    const syncLinks = () => {
      const body = form.message.value;
      gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject())}&body=${enc(body)}`;
      mailtoLink.href = `mailto:${to}?subject=${enc(subject())}&body=${enc(body)}`;
    };
    const showForm = () => {
      form.hidden = false;
      done.hidden = true;
      status.textContent = "";
      status.classList.remove("is-error");
    };
    const words = {
      sending: "Sending…",
      slow: "Still sending. The mail service is slow right now; you can close this and it will keep going.",
      sent: "Sent",
    };
    const setState = (k) => {
      state.dataset.state = k === "slow" ? "sending" : k;
      stateText.textContent = words[k];
    };
    // Open the connection to the form service while the visitor types, so
    // Send has one less step to wait for.
    let warmed = false;
    const warm = () => {
      if (warmed) return;
      warmed = true;
      const l = document.createElement("link");
      l.rel = "preconnect";
      l.href = new URL(endpoint).origin;
      l.crossOrigin = "anonymous";
      document.head.append(l);
    };

    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-contact]");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const topic = link.dataset.topic || "";
      const draft = form.message.value.trim();
      if (topic || !draft) form.about.value = topic;
      if (link.dataset.message && !draft) form.message.value = link.dataset.message;
      showForm();
      syncLinks();
      warm();
      dlg.showModal();
      (form.email.value ? form.message : form.email).focus();
    });
    form.addEventListener("input", syncLinks);
    dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    // A click on the dimmed page around the box closes it.
    dlg.addEventListener("click", (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dlg.close();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const sent = { email: form.email.value.trim(), about: form.about.value.trim(), message: form.message.value.trim() };
      const subj = subject();
      const bot = Boolean(form._honey.value); // a bot filled the hidden field
      dlg.querySelector("[data-sent-to]").textContent = sent.email;
      setState(bot ? "sent" : "sending");
      form.reset();
      form.hidden = true;
      done.hidden = false;
      done.querySelector("h2").focus();
      if (bot) return;
      const slow = setTimeout(() => setState("slow"), 8000);
      // Plain form data, not JSON: the browser can send it without asking the
      // service for permission first, which saves a round trip. keepalive lets
      // it finish even if the visitor closes the box or leaves the page.
      const body = new URLSearchParams({
        email: sent.email,
        message: sent.message,
        about: sent.about || "General",
        page: location.href,
        _subject: subj,
        _replyto: sent.email,
        _template: "table",
      });
      fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body, keepalive: true })
        .then(async (res) => {
          const data = await res.json().catch(() => ({}));
          // Before the form is activated, FormSubmit holds the message and
          // delivers it after activation: that counts as sent.
          const ok = res.ok && (String(data.success) === "true" || /activat/i.test(String(data.message || "")));
          if (!ok) throw new Error(String(data.message || res.status));
          setState("sent");
        })
        .catch(() => {
          form.email.value = sent.email;
          form.about.value = sent.about;
          form.message.value = sent.message;
          showForm();
          status.textContent = "That didn't send. Your message is back in the box: try again, or send it from Gmail or your email app.";
          status.classList.add("is-error");
          syncLinks();
          if (!dlg.open) dlg.showModal();
          send.focus();
        })
        .finally(() => clearTimeout(slow));
    });
  }

  // ── Store buttons: the visitor's own store first ──────────────────────────
  // Both links work everywhere (on a phone they open the store app), this
  // just saves an Android visitor from looking past the App Store, and back.
  const ua = navigator.userAgent;
  const mine = /android/i.test(ua) ? "android" : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : "";
  if (mine) $$(".store-row").forEach((row) => { const b = row.querySelector(`[data-store="${mine}"]`); if (b) row.prepend(b); });

  // ── Testers: tick off each step once its page has been opened ─────────────
  // Saved on this device only. The group step is shared by every app, so
  // after joining once it shows as done on every app's page. A card that
  // covers several apps (on /test/) is done once any of them is. The first
  // card not yet done is marked as the next one.
  const stepLists = $$("[data-test-steps]");
  if (stepLists.length) {
    const store = (k, v) => { try { return v ? localStorage.setItem("test:" + k, v) : localStorage.getItem("test:" + k); } catch { return null; } };
    const isDone = (k) => store(k) === "1";
    let ready = false; // the first pass only sets things up: nothing "just" got done
    // The button(s) to press next wiggle (.is-nudge). In a card with one row per
    // app (/test/), that's every app still to do in it; for installing, only
    // the apps the visitor has become a tester of.
    const nudge = (card) => {
      const one = card.querySelector(":scope > .tcard > .tcard-do > a[data-step]");
      if (one) return one.classList.add("is-nudge");
      $$(".tapps li", card)
        .filter((row) => !row.classList.contains("is-done"))
        .filter((row) => !/-install$/.test(row.dataset.stepState) || isDone(row.dataset.stepState.replace(/-install$/, "-tester")))
        .forEach((row, i) => {
          const link = row.querySelector("a[data-step]");
          link.style.setProperty("--nudge-delay", i * 150 + "ms");
          link.classList.add("is-nudge");
        });
    };
    const sync = () => {
      $$("[data-step-state]").forEach((el) => {
        const done = el.dataset.stepState.split(/\s+/).some(isDone);
        if (ready && done && !el.classList.contains("is-done")) {
          el.classList.add("just-done");
          setTimeout(() => el.classList.remove("just-done"), 700);
        }
        el.classList.toggle("is-done", done);
      });
      $$(".is-nudge").forEach((el) => el.classList.remove("is-nudge"));
      stepLists.forEach((list) => {
        let next = null;
        [...list.children].filter((li) => li.matches(".tstep")).forEach((li) => {
          const isNext = !next && !li.classList.contains("is-done");
          li.classList.toggle("is-next", isNext);
          if (isNext) next = li;
        });
        if (next) nudge(next);
      });
      ready = true;
    };
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-step]");
      if (!link) return;
      store(link.dataset.step, "1");
      sync();
    });
    addEventListener("storage", sync);
    addEventListener("pageshow", sync);
    sync();
  }

  // ── Screenshots: arrow buttons for people without a trackpad ──────────────
  $$("[data-shots]").forEach((list) => {
    const nav = list.closest(".gallery")?.querySelector("[data-gallery-nav]");
    if (!nav) return;
    const [back, next] = nav.querySelectorAll("button");
    const step = () => (list.querySelector("li")?.getBoundingClientRect().width || 240) + 24;
    const sync = () => {
      const max = list.scrollWidth - list.clientWidth - 2;
      nav.hidden = max <= 0;
      back.disabled = list.scrollLeft <= 2;
      next.disabled = list.scrollLeft >= max;
    };
    nav.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      list.scrollBy({ left: Number(b.dataset.dir) * step() * (innerWidth > 900 ? 2 : 1), behavior: reduce ? "auto" : "smooth" });
    });
    list.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
  });

  // ── Policies: mark the section you're reading in the Contents list ────────
  // The section you're reading is the last one whose heading has passed a
  // "reading line" a third of the way down the screen. Near the end of the
  // page the last few sections can't scroll up that far, so over the last
  // stretch the line slides down to the bottom of the screen: every section,
  // Contact included, gets its turn.
  const links = $$(".toc a");
  if (!links.length) return;
  const toc = document.querySelector(".toc");
  const byId = new Map(links.map((a) => [decodeURIComponent(a.getAttribute("href").slice(1)), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;
  let pinned = null; // a section picked from the list stays marked until you scroll yourself
  let current = null;

  const mark = (id) => {
    if (id === current) return;
    current = id;
    links.forEach((a) => {
      const on = a === byId.get(id);
      a.classList.toggle("is-active", on);
      on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
    });
    // Keep the marked entry in view inside a list that scrolls on its own.
    const a = byId.get(id);
    if (a && toc && toc.scrollHeight > toc.clientHeight) {
      const top = a.offsetTop - toc.offsetTop;
      if (top < toc.scrollTop || top + a.offsetHeight > toc.scrollTop + toc.clientHeight) {
        toc.scrollTop = top - toc.clientHeight / 2;
      }
    }
  };

  const update = () => {
    if (pinned) return mark(pinned);
    const vh = window.innerHeight;
    const left = document.documentElement.scrollHeight - vh - window.scrollY; // px still to scroll
    const stretch = vh * 0.6;
    const ease = Math.min(1, Math.max(0, 1 - left / stretch));
    const line = vh / 3 + (vh - 24 - vh / 3) * ease;
    let id = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) id = s.id;
    mark(id);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  };
  const unpin = () => { if (pinned) { pinned = null; onScroll(); } };

  links.forEach((a) =>
    a.addEventListener("click", () => {
      pinned = decodeURIComponent(a.getAttribute("href").slice(1));
      mark(pinned);
    })
  );
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach((t) =>
    window.addEventListener(t, (e) => { if (!(t === "pointerdown" && e.target.closest?.(".toc"))) unpin(); }, { passive: true })
  );
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  if (location.hash && byId.has(decodeURIComponent(location.hash.slice(1)))) pinned = decodeURIComponent(location.hash.slice(1));
  update();
})();
