/* Ported from nexuses-profiles HTML — keep behavior identical */
export function initProfilesPage() {
  if (typeof window === "undefined") return;
  if (window.__nexusesProfilesInit) return;
  window.__nexusesProfilesInit = true;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) document.querySelectorAll('animateMotion').forEach(function(n){ n.parentNode.parentNode.removeChild(n.parentNode); });

  /* nav */
  const nav = document.getElementById('nav'), burger = document.getElementById('burger');
  window.addEventListener('scroll', function(){ nav.classList.toggle('scrolled', window.scrollY > 8); }, {passive:true});
  burger.addEventListener('click', function(){ const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  nav.querySelectorAll('.nav-links a').forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }); });

  /* forms: demo handler. CONFIRM: replace with your real endpoint */
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      const i = f.querySelector('input'), m = f.parentNode.querySelector('.form-msg');
      if (!i.value || i.value.indexOf('@') < 1) { m.textContent = 'Enter a valid work email so we can book your demo.'; i.focus(); return; }
      m.textContent = 'Thanks. We will email ' + i.value + ' to book your 30-minute demo.';
      i.value = '';
    });
  });

  /* hero table */
  const rows = document.querySelectorAll('#rows .row'), cnt = document.getElementById('sel-count'), ex = document.getElementById('extract-hero');
  let touched = false;
  function heroCount(){
    const n = document.querySelectorAll('#rows .row[aria-checked="true"]').length;
    cnt.textContent = n;
    ex.textContent = 'Extract ' + n + (n === 1 ? ' credit' : ' credits');
    ex.disabled = n === 0;
  }
  rows.forEach(function(r){ r.addEventListener('click', function(){ touched = true; r.setAttribute('aria-checked', r.getAttribute('aria-checked') !== 'true'); heroCount(); }); });
  if (!reduce) { [0,1,3].forEach(function(idx, k){ setTimeout(function(){ if (!touched) { rows[idx].setAttribute('aria-checked','true'); heroCount(); } }, 900 + k*480); }); }
  else { [0,1,3].forEach(function(idx){ rows[idx].setAttribute('aria-checked','true'); }); heroCount(); }

  /* tabs (steps + personas) */
  function tabs(list){
    const t = Array.prototype.slice.call(list.querySelectorAll('[role=tab]'));
    const stage = list.parentNode.querySelector('.stage');
    function show(tab){
      if (stage && tab.dataset.bg) stage.dataset.bg = tab.dataset.bg;
      t.forEach(function(x){
        const on = x === tab;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
    }
    t.forEach(function(x, i){
      x.addEventListener('click', function(){ show(x); });
      x.addEventListener('pinshow', function(){ show(x); });
      x.addEventListener('keydown', function(e){
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = t[(i+1) % t.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = t[(i-1+t.length) % t.length];
        if (n) { e.preventDefault(); show(n); n.focus(); }
      });
    });
  }
  document.querySelectorAll('[data-tabs]').forEach(tabs);

  /* scroll-driven tabs (pinned sections on tall desktop viewports) */
  function pin(sec){
    if (!sec) return;
    const list = sec.querySelector('[role=tablist]'), tabsEl = list.querySelectorAll('[role=tab]');
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 700px)');
    let on = false, cur = -1;
    function range(){ return sec.offsetHeight - window.innerHeight; }
    function update(){
      if (!on) return;
      const r = range(), p = r > 0 ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / r)) : 0;
      const i = Math.min(tabsEl.length - 1, Math.floor(p * tabsEl.length));
      if (i !== cur){ cur = i; tabsEl[i].dispatchEvent(new CustomEvent('pinshow')); }
    }
    function setMode(){
      on = mq.matches;
      sec.classList.toggle('scrolly', on);
      cur = -1; update();
    }
    list.addEventListener('click', function(e){
      const b = e.target.closest('[role=tab]'); if (!b || !on) return;
      e.stopPropagation();
      const i = Array.prototype.indexOf.call(tabsEl, b);
      window.scrollTo({top: sec.getBoundingClientRect().top + window.pageYOffset + range() * (i + .5) / tabsEl.length, behavior: reduce ? 'auto' : 'smooth'});
    }, true);
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    if (mq.addEventListener) mq.addEventListener('change', setMode); else mq.addListener(setMode);
    setMode();
  }
  pin(document.getElementById('teams'));
  pin(document.getElementById('how'));

  /* page-wide motion: reveals, count-up, active nav link */
  (function(){
    const links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]')).filter(function(a){ return a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href')); });
    function onScroll(){
      const y = window.innerHeight * .4;
      let act = null;
      links.forEach(function(a){ const r = document.querySelector(a.getAttribute('href')).getBoundingClientRect(); if (r.top < y && r.bottom > y) act = a; });
      links.forEach(function(a){ a.classList.toggle('cur', a === act); });
    }
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    if (reduce || !('IntersectionObserver' in window)) return;
    const sel = '.head, .logo-row, .glass, .bcard, .tcard, .stat, .faq details, .recipe, .pq-by';
    const items = [].slice.call(document.querySelectorAll(sel)).filter(function(e){ return !e.closest('.hero') && !e.closest('#teams.scrolly'); });
    const io = new IntersectionObserver(function(es){
      es.forEach(function(x){
        if (!x.isIntersecting) return;
        const t = x.target; io.unobserve(t);
        const sib = t.parentNode ? [].slice.call(t.parentNode.children).filter(function(c){ return c.classList.contains('rv'); }) : [];
        t.style.transitionDelay = Math.min(sib.indexOf(t), 4) * 80 + 'ms';
        t.classList.add('rv-in');
        setTimeout(function(){ t.classList.remove('rv','rv-in'); t.style.transitionDelay = ''; }, 1300);
        if (t.classList.contains('stat') && !t.classList.contains('ph')) countUp(t.querySelector('b'));
      });
    }, {threshold:.15, rootMargin:'0px 0px -6% 0px'});
    items.forEach(function(e){ e.classList.add('rv'); io.observe(e); });
    function countUp(el){
      const m = el && el.textContent.match(/^(\d+)(\D*)$/); if (!m) return;
      const end = +m[1], suf = m[2];
      let t0 = null;
      function step(t){ if (!t0) t0 = t; const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); }
      el.textContent = '0' + suf; requestAnimationFrame(step);
    }
  })();

  /* select step */
  const s2 = document.querySelectorAll('#s2-list .row'), s2c = document.getElementById('s2-count');
  s2.forEach(function(r){ r.addEventListener('click', function(){ r.setAttribute('aria-checked', r.getAttribute('aria-checked') !== 'true'); s2c.textContent = document.querySelectorAll('#s2-list .row[aria-checked="true"]').length; }); });

  /* extract step */
  const doEx = document.getElementById('do-extract'), done = document.getElementById('xdone');
  doEx.addEventListener('click', function(){ done.classList.add('show'); doEx.textContent = 'Extracted'; doEx.disabled = true; });

  /* ICP builder (sample model) */
  const BASE = 131570, b = document.getElementById('builder');
  const mEl = document.getElementById('b-matches'), eEl = document.getElementById('b-extract'), bar = document.getElementById('b-bar'),
      cap = document.getElementById('b-cap'), capOut = document.getElementById('b-cap-out'), note = document.getElementById('b-note');
  function fmt(n){ return n.toLocaleString('en-US'); }
  function sum(g){ let s = 0; b.querySelectorAll('[data-g="'+g+'"][aria-pressed="true"]').forEach(function(x){ s += parseFloat(x.dataset.w); }); return Math.min(1, s); }
  function calc(){
    const m = Math.round(BASE * sum('sen') * sum('reg') * sum('siz') / 10) * 10;
    const c = parseInt(cap.value, 10), e = Math.min(c, m);
    mEl.textContent = fmt(m); eEl.textContent = fmt(e); capOut.textContent = fmt(c);
    bar.style.width = (m ? Math.max(2, e / m * 100) : 0) + '%';
    note.textContent = m === 0 ? 'Choose at least one option in each group to see matches.' : (c >= m ? 'Cap is above your matches, so you extract all ' + fmt(m) + '.' : 'You extract ' + fmt(e) + ' of ' + fmt(m) + '. The rest stays in the workspace, uncharged. Sample data.');
  }
  b.querySelectorAll('.chipbtn').forEach(function(x){ x.addEventListener('click', function(){ x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); calc(); }); });
  cap.addEventListener('input', calc); calc();

  /* pointer tilt: follows the cursor, eases back on leave. Hover devices only. */
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(function(el){
      const max = parseFloat(el.dataset.tilt) || 5;
      let rx = 0, ry = 0, tx = 0, ty = 0, raf = null, hover = false, rect = null;
      function frame(){
        rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
        const settled = Math.abs(tx - rx) < 0.01 && Math.abs(ty - ry) < 0.01;
        if (settled && !hover) { el.style.transform = ''; raf = null; return; }
        el.style.transform = 'perspective(1600px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
        raf = requestAnimationFrame(frame);
      }
      el.addEventListener('pointerenter', function(){ rect = el.getBoundingClientRect(); hover = true; });
      el.addEventListener('pointermove', function(e){
        if (!rect) rect = el.getBoundingClientRect();   /* measured before tilting, so no feedback loop */
        let x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
        x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
        ty = (x - 0.5) * 2 * max; tx = -(y - 0.5) * 2 * max;
        el.style.setProperty('--gx', (x * 100) + '%'); el.style.setProperty('--gy', (y * 100) + '%');
        if (!raf) raf = requestAnimationFrame(frame);
      });
      window.addEventListener('scroll', function(){ if (hover) rect = null; }, {passive:true});
      el.addEventListener('pointerleave', function(){ hover = false; tx = 0; ty = 0; rect = null; if (!raf) raf = requestAnimationFrame(frame); });
    });
  }

  /* promise quote: words darken as it scrolls into view (all dark for reduced motion / no JS) */
  const pq = document.getElementById('pq');
  if (pq && !reduce) {
    const qp = pq.querySelector('p');
    qp.innerHTML = qp.textContent.trim().split(/\s+/).map(function(w){ return '<span class="w">' + w + '</span>'; }).join(' ');
    const words = qp.querySelectorAll('.w'); pq.classList.add('scrub');
    function reveal(){
      const r = pq.getBoundingClientRect(), vh = window.innerHeight;
      const pr = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.45)));
      const n = Math.round(pr * words.length);
      words.forEach(function(w, i){ w.classList.toggle('on', i < n); });
    }
    window.addEventListener('scroll', reveal, {passive:true}); window.addEventListener('resize', reveal); reveal();
  }

  /* entrance animations: comparison table and roadmap */
  (function(){
    const els = document.querySelectorAll('.compare, .road');
    if (!('IntersectionObserver' in window)) { els.forEach(function(e){ e.classList.add('in'); }); return; }
    const io = new IntersectionObserver(function(es){ es.forEach(function(x){ if (x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); }, {threshold:.25});
    els.forEach(function(e){ io.observe(e); });
  })();

  /* inside: highlight groups */
  const fr = document.querySelectorAll('#frows .frow'), groups = document.querySelectorAll('.rec .rg');
  fr.forEach(function(f){
    function on(){
      fr.forEach(function(x){ x.setAttribute('aria-pressed', x === f); });
      groups.forEach(function(g){ g.classList.toggle('hl', g.dataset.g === f.dataset.hl); });
    }
    f.addEventListener('click', on); f.addEventListener('mouseenter', on); f.addEventListener('focus', on);
  });
}
