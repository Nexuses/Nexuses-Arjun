/* Ported from nexuses-profiles HTML — keep behavior identical */
function initProfilesPage(root) {
  if (typeof window === "undefined") return function () {};

  const scope = root && root.nodeType === 1 ? root : document.querySelector(".profiles-root") || document;
  /* Tear down any prior bind (Strict Mode remount / HMR) before re-attaching */
  if (typeof scope.__profilesCleanup === "function") {
    try {
      scope.__profilesCleanup();
    } catch (_) {
      /* ignore */
    }
  }

  const ac = new AbortController();
  const { signal } = ac;
  const timers = [];
  const observers = [];
  const on = function (target, type, fn, opts) {
    if (!target) return;
    const o = opts && typeof opts === "object" ? Object.assign({}, opts, { signal }) : { signal };
    if (opts === true) o.capture = true;
    target.addEventListener(type, fn, o);
  };
  const later = function (fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  };
  if (scope.dataset) scope.dataset.profilesInit = "1";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    document.querySelectorAll("animateMotion").forEach(function (n) {
      if (n.parentNode && n.parentNode.parentNode) n.parentNode.parentNode.removeChild(n.parentNode);
    });
  }

  /* nav */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  if (nav) {
    on(window, "scroll", function () {
      nav.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
    if (burger) {
      on(burger, "click", function () {
        const o = nav.classList.toggle("open");
        burger.setAttribute("aria-expanded", o);
      });
    }
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      on(a, "click", function () {
        nav.classList.remove("open");
        if (burger) burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* forms: demo handler. CONFIRM: replace with your real endpoint */
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    on(f, "submit", function (e) {
      e.preventDefault();
      const i = f.querySelector("input");
      const m = f.parentNode && f.parentNode.querySelector(".form-msg");
      if (!i || !m) return;
      if (!i.value || i.value.indexOf("@") < 1) {
        m.textContent = "Enter a valid work email so we can book your demo.";
        i.focus();
        return;
      }
      m.textContent = "Thanks. We will email " + i.value + " to book your 30-minute demo.";
      i.value = "";
    });
  });

  /* hero table */
  const rows = document.querySelectorAll("#rows .row");
  const cnt = document.getElementById("sel-count");
  const ex = document.getElementById("extract-hero");
  let touched = false;
  function heroCount() {
    if (!cnt || !ex) return;
    const n = document.querySelectorAll('#rows .row[aria-checked="true"]').length;
    cnt.textContent = n;
    ex.textContent = "Extract " + n + (n === 1 ? " credit" : " credits");
    ex.disabled = n === 0;
  }
  rows.forEach(function (r) {
    on(r, "click", function () {
      touched = true;
      r.setAttribute("aria-checked", r.getAttribute("aria-checked") !== "true");
      heroCount();
    });
  });
  if (rows.length) {
    if (!reduce) {
      [0, 1, 3].forEach(function (idx, k) {
        later(function () {
          if (signal.aborted || touched || !rows[idx]) return;
          rows[idx].setAttribute("aria-checked", "true");
          heroCount();
        }, 900 + k * 480);
      });
    } else {
      [0, 1, 3].forEach(function (idx) {
        if (rows[idx]) rows[idx].setAttribute("aria-checked", "true");
      });
      heroCount();
    }
  }

  /* tabs (steps + personas) */
  function tabs(list) {
    const t = Array.prototype.slice.call(list.querySelectorAll("[role=tab]"));
    const stage = list.parentNode && list.parentNode.querySelector(".stage");
    function show(tab) {
      if (stage && tab.dataset.bg) stage.dataset.bg = tab.dataset.bg;
      t.forEach(function (x) {
        const isOn = x === tab;
        x.setAttribute("aria-selected", isOn);
        x.tabIndex = isOn ? 0 : -1;
        const panel = document.getElementById(x.getAttribute("aria-controls"));
        if (panel) panel.hidden = !isOn;
      });
    }
    t.forEach(function (x, i) {
      on(x, "click", function () {
        show(x);
      });
      on(x, "pinshow", function () {
        show(x);
      });
      on(x, "keydown", function (e) {
        let n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = t[(i + 1) % t.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = t[(i - 1 + t.length) % t.length];
        if (n) {
          e.preventDefault();
          show(n);
          n.focus();
        }
      });
    });
  }
  document.querySelectorAll("[data-tabs]").forEach(tabs);

  /* scroll-driven tabs (pinned sections on tall desktop viewports) */
  function pin(sec) {
    if (!sec) return;
    const list = sec.querySelector("[role=tablist]");
    if (!list) return;
    const tabsEl = list.querySelectorAll("[role=tab]");
    const mq = window.matchMedia("(min-width: 900px) and (min-height: 700px)");
    let pinOn = false;
    let cur = -1;
    function range() {
      return sec.offsetHeight - window.innerHeight;
    }
    function update() {
      if (!pinOn || signal.aborted) return;
      const r = range();
      const p = r > 0 ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / r)) : 0;
      const i = Math.min(tabsEl.length - 1, Math.floor(p * tabsEl.length));
      if (i !== cur) {
        cur = i;
        tabsEl[i].dispatchEvent(new CustomEvent("pinshow"));
      }
    }
    function setMode() {
      pinOn = mq.matches;
      sec.classList.toggle("scrolly", pinOn);
      cur = -1;
      update();
    }
    on(list, "click", function (e) {
      const b = e.target.closest("[role=tab]");
      if (!b || !pinOn) return;
      e.stopPropagation();
      const i = Array.prototype.indexOf.call(tabsEl, b);
      window.scrollTo({
        top: sec.getBoundingClientRect().top + window.pageYOffset + (range() * (i + 0.5)) / tabsEl.length,
        behavior: reduce ? "auto" : "smooth",
      });
    }, true);
    on(window, "scroll", update, { passive: true });
    on(window, "resize", update);
    if (mq.addEventListener) mq.addEventListener("change", setMode, { signal });
    else mq.addListener(setMode);
    setMode();
  }
  pin(document.getElementById("teams"));
  pin(document.getElementById("how"));

  /* page-wide motion: reveals, count-up, active nav link */
  (function () {
    const links = [].slice
      .call(document.querySelectorAll('.nav a[href^="#"]'))
      .filter(function (a) {
        return a.getAttribute("href").length > 1 && document.querySelector(a.getAttribute("href"));
      });
    function onScroll() {
      const y = window.innerHeight * 0.4;
      let act = null;
      links.forEach(function (a) {
        const el = document.querySelector(a.getAttribute("href"));
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < y && r.bottom > y) act = a;
      });
      links.forEach(function (a) {
        a.classList.toggle("cur", a === act);
      });
    }
    on(window, "scroll", onScroll, { passive: true });
    onScroll();
    if (reduce || !("IntersectionObserver" in window)) return;
    const sel = ".head, .logo-row, .glass, .bcard, .tcard, .stat, .faq details, .recipe, .pq-by";
    const items = [].slice.call(document.querySelectorAll(sel)).filter(function (e) {
      return !e.closest(".hero") && !e.closest("#teams.scrolly");
    });
    const io = new IntersectionObserver(
      function (es) {
        es.forEach(function (x) {
          if (!x.isIntersecting) return;
          const t = x.target;
          io.unobserve(t);
          const sib = t.parentNode
            ? [].slice.call(t.parentNode.children).filter(function (c) {
                return c.classList.contains("rv");
              })
            : [];
          t.style.transitionDelay = Math.min(sib.indexOf(t), 4) * 80 + "ms";
          t.classList.add("rv-in");
          later(function () {
            t.classList.remove("rv", "rv-in");
            t.style.transitionDelay = "";
          }, 1300);
          if (t.classList.contains("stat") && !t.classList.contains("ph")) countUp(t.querySelector("b"));
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    observers.push(io);
    items.forEach(function (e) {
      e.classList.add("rv");
      io.observe(e);
    });
    function countUp(el) {
      const m = el && el.textContent.match(/^(\d+)(\D*)$/);
      if (!m) return;
      const end = +m[1];
      const suf = m[2];
      let t0 = null;
      function step(t) {
        if (signal.aborted) return;
        if (!t0) t0 = t;
        const k = Math.min(1, (t - t0) / 1200);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1) requestAnimationFrame(step);
      }
      el.textContent = "0" + suf;
      requestAnimationFrame(step);
    }
  })();

  /* select step */
  const s2 = document.querySelectorAll("#s2-list .row");
  const s2c = document.getElementById("s2-count");
  if (s2c) {
    s2.forEach(function (r) {
      on(r, "click", function () {
        r.setAttribute("aria-checked", r.getAttribute("aria-checked") !== "true");
        s2c.textContent = document.querySelectorAll('#s2-list .row[aria-checked="true"]').length;
      });
    });
  }

  /* extract step */
  const doEx = document.getElementById("do-extract");
  const done = document.getElementById("xdone");
  if (doEx && done) {
    on(doEx, "click", function () {
      done.classList.add("show");
      doEx.textContent = "Extracted";
      doEx.disabled = true;
    });
  }

  /* ICP builder (sample model) */
  const BASE = 131570;
  const b = document.getElementById("builder");
  const mEl = document.getElementById("b-matches");
  const eEl = document.getElementById("b-extract");
  const bar = document.getElementById("b-bar");
  const cap = document.getElementById("b-cap");
  const capOut = document.getElementById("b-cap-out");
  const note = document.getElementById("b-note");
  if (b && mEl && eEl && bar && cap && capOut && note) {
    function fmt(n) {
      return n.toLocaleString("en-US");
    }
    function sum(g) {
      let s = 0;
      b.querySelectorAll('[data-g="' + g + '"][aria-pressed="true"]').forEach(function (x) {
        s += parseFloat(x.dataset.w);
      });
      return Math.min(1, s);
    }
    function calc() {
      const m = Math.round((BASE * sum("sen") * sum("reg") * sum("siz")) / 10) * 10;
      const c = parseInt(cap.value, 10);
      const e = Math.min(c, m);
      mEl.textContent = fmt(m);
      eEl.textContent = fmt(e);
      capOut.textContent = fmt(c);
      bar.style.width = (m ? Math.max(2, (e / m) * 100) : 0) + "%";
      note.textContent =
        m === 0
          ? "Choose at least one option in each group to see matches."
          : c >= m
            ? "Cap is above your matches, so you extract all " + fmt(m) + "."
            : "You extract " +
              fmt(e) +
              " of " +
              fmt(m) +
              ". The rest stays in the workspace, uncharged. Sample data.";
    }
    b.querySelectorAll(".chipbtn").forEach(function (x) {
      on(x, "click", function () {
        x.setAttribute("aria-pressed", x.getAttribute("aria-pressed") !== "true");
        calc();
      });
    });
    on(cap, "input", calc);
    calc();
  }

  /* pointer tilt: follows the cursor, eases back on leave. Hover devices only. */
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      const max = parseFloat(el.dataset.tilt) || 5;
      let rx = 0;
      let ry = 0;
      let tx = 0;
      let ty = 0;
      let raf = null;
      let hover = false;
      let rect = null;
      function frame() {
        if (signal.aborted) return;
        rx += (tx - rx) * 0.12;
        ry += (ty - ry) * 0.12;
        const settled = Math.abs(tx - rx) < 0.01 && Math.abs(ty - ry) < 0.01;
        if (settled && !hover) {
          el.style.transform = "";
          raf = null;
          return;
        }
        el.style.transform =
          "perspective(1600px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        raf = requestAnimationFrame(frame);
      }
      on(el, "pointerenter", function () {
        rect = el.getBoundingClientRect();
        hover = true;
      });
      on(el, "pointermove", function (e) {
        if (!rect) rect = el.getBoundingClientRect();
        let x = (e.clientX - rect.left) / rect.width;
        let y = (e.clientY - rect.top) / rect.height;
        x = Math.max(0, Math.min(1, x));
        y = Math.max(0, Math.min(1, y));
        ty = (x - 0.5) * 2 * max;
        tx = -(y - 0.5) * 2 * max;
        el.style.setProperty("--gx", x * 100 + "%");
        el.style.setProperty("--gy", y * 100 + "%");
        if (!raf) raf = requestAnimationFrame(frame);
      });
      on(window, "scroll", function () {
        if (hover) rect = null;
      }, { passive: true });
      on(el, "pointerleave", function () {
        hover = false;
        tx = 0;
        ty = 0;
        rect = null;
        if (!raf) raf = requestAnimationFrame(frame);
      });
    });
  }

  /* promise quote: words darken as it scrolls into view */
  const pq = document.getElementById("pq");
  if (pq && !reduce) {
    const qp = pq.querySelector("p");
    if (qp) {
      qp.innerHTML = qp.textContent
        .trim()
        .split(/\s+/)
        .map(function (w) {
          return '<span class="w">' + w + "</span>";
        })
        .join(" ");
      const words = qp.querySelectorAll(".w");
      pq.classList.add("scrub");
      function reveal() {
        const r = pq.getBoundingClientRect();
        const vh = window.innerHeight;
        const pr = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.45)));
        const n = Math.round(pr * words.length);
        words.forEach(function (w, i) {
          w.classList.toggle("on", i < n);
        });
      }
      on(window, "scroll", reveal, { passive: true });
      on(window, "resize", reveal);
      reveal();
    }
  }

  /* entrance animations: comparison table and roadmap */
  (function () {
    const els = document.querySelectorAll(".compare, .road");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) {
        e.classList.add("in");
      });
      return;
    }
    const io = new IntersectionObserver(
      function (es) {
        es.forEach(function (x) {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observers.push(io);
    els.forEach(function (e) {
      io.observe(e);
    });
  })();

  /* inside: highlight groups */
  const fr = document.querySelectorAll("#frows .frow");
  const groups = document.querySelectorAll(".rec .rg");
  fr.forEach(function (f) {
    function highlight() {
      fr.forEach(function (x) {
        x.setAttribute("aria-pressed", x === f);
      });
      groups.forEach(function (g) {
        g.classList.toggle("hl", g.dataset.g === f.dataset.hl);
      });
    }
    on(f, "click", highlight);
    on(f, "mouseenter", highlight);
    on(f, "focus", highlight);
  });

  function cleanup() {
    ac.abort();
    timers.forEach(clearTimeout);
    observers.forEach(function (io) {
      io.disconnect();
    });
    if (scope.dataset) delete scope.dataset.profilesInit;
    if (scope.__profilesCleanup === cleanup) scope.__profilesCleanup = null;
  }
  scope.__profilesCleanup = cleanup;
  return cleanup;
}


if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ initProfilesPage(document.body); }); else initProfilesPage(document.body);
