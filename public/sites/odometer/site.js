(() => {
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const btn = document.querySelector('.menu-btn'), drawer = document.getElementById('drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); drawer.inert = !open; };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    drawer.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  document.querySelectorAll('[data-planner]').forEach(p => {
    const digits = p.querySelector('.digits'), range = p.querySelector('input[type=range]'), num = p.querySelector('input[type=number]');
    const soonT = p.querySelector('[data-soon-title]'), soonD = p.querySelector('[data-soon-detail]'), slip = p.querySelector('.slip');
    const wheels = [];
    for (let i = 0; i < 6; i++) {
      const w = document.createElement('div'), s = document.createElement('span'); w.className = 'wheel';
      for (let d = 0; d <= 9; d++) { const el = document.createElement('i'); el.textContent = d; s.appendChild(el); }
      w.appendChild(s); digits.appendChild(w); wheels.push(s);
    }
    const road = p.querySelector('.road'), mini = road && road.querySelector('.mini'), signs = road ? [...road.querySelectorAll('.sign')] : [];
    const pos = m => 4 + Math.min(m, 130000) / 130000 * 88;
    signs.forEach(s => { s.style.left = pos(+s.dataset.at) + '%'; });
    let drive;
    const roll = (m, quiet) => {
      if (!road) return;
      mini.style.left = pos(m) + '%';
      const next = Math.ceil((m + 1) / 30000) * 30000;
      signs.forEach(s => { const at = +s.dataset.at; s.classList.toggle('passed', at <= m); s.classList.toggle('next', at === next); });
      if (quiet && reduce) return;
      road.classList.remove('arrive'); road.classList.add('moving');
      clearTimeout(drive); drive = setTimeout(() => { road.classList.remove('moving'); void road.offsetWidth; road.classList.add('arrive'); }, 800);
    };
    const fmt = n => n.toLocaleString('en-US');
    let last = null, timer;
    const show = (m, quiet) => {
      m = Math.max(0, Math.min(999999, Math.round(+m || 0)));
      roll(m, quiet);
      String(m).padStart(6, '0').split('').forEach((d, i) => { wheels[i].style.transform = `translateY(-${d * 10}%)`; });
      const next = Math.ceil((m + 1) / 30000) * 30000;
      const title = next <= 120000 ? `Coming up: ${next / 1000}K service` : 'Coming up: your next scheduled service';
      if (title !== last && !quiet && !reduce) { slip.classList.remove('flash'); void slip.offsetWidth; slip.classList.add('flash'); }
      last = title; soonT.textContent = title;
      soonD.textContent = next <= 120000 ? `${fmt(next - m)} miles away. Factory maintenance for your car.` : 'Past 120K it depends on your car. Call and I’ll look up your schedule.';
    };
    range.addEventListener('input', () => { num.value = range.value; show(range.value); });
    num.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { range.value = Math.min(200000, +num.value || 0); show(num.value); }, 150); });
    const start = +num.value;
    if (reduce || !p.hasAttribute('data-intro')) show(start, true);
    else { show(0, true); setTimeout(() => show(start, true), 400); }
  });

  const bayBox = document.querySelector('[data-inspect]');
  if (bayBox) {
    const checks = [...bayBox.querySelectorAll('.check')], spots = [...bayBox.querySelectorAll('.spot')], bay = bayBox.querySelector('.bay');
    const pips = [...bayBox.querySelectorAll('.pips i')], count = bayBox.querySelector('[data-count]'), note = bayBox.querySelector('[data-sheet-note]');
    const allBtn = bayBox.querySelector('[data-all]'), resetBtn = bayBox.querySelector('[data-reset]');
    const rate = ['good', 'good', 'watch', 'good', 'good', 'watch', 'good', 'good', 'fix'];
    const anim = ['brakes', 'lights', 'belts', 'fluids', 'wipers', 'tires', 'axles', 'suspension', 'exhaust'];
    const words = { good: 'Good', watch: 'Keep an eye on it', fix: 'Needs work' };
    const done = new Set(); let order = [], tour = [];
    const update = () => {
      count.textContent = done.size;
      order.forEach((i, k) => { pips[k].dataset.rate = rate[i]; });
      pips.slice(order.length).forEach(pp => pp.removeAttribute('data-rate'));
      const complete = done.size === 9;
      bayBox.classList.toggle('complete', complete);
      allBtn.hidden = complete; resetBtn.hidden = !done.size;
      note.textContent = complete ? 'Example only: exhaust needs work now, belts and tires to watch.' : 'Example ratings, not a real car.';
    };
    const inspect = i => {
      const c = checks[i], sp = spots[i];
      if (!done.has(i)) { done.add(i); order.push(i); }
      c.classList.add('rated');
      c.querySelectorAll('.bx').forEach(b => b.classList.toggle('on', b.classList.contains(rate[i])));
      c.querySelector('[data-sr]').textContent = `, example rating: ${words[rate[i]]}`;
      sp.dataset.rate = rate[i];
      sp.querySelector('.lbl').textContent = `${c.querySelector('.nm').firstChild.textContent}: ${words[rate[i]]}`;
      spots.forEach(o => o.classList.toggle('last', o === sp));
      if (!reduce) {
        bay.removeAttribute('data-anim'); sp.classList.remove('scan'); void bay.offsetWidth;
        bay.dataset.anim = anim[i]; sp.classList.add('scan');
      }
      update();
    };
    const hot = (i, on) => { checks[i].classList.toggle('hot', on); spots[i].classList.toggle('hot', on); };
    checks.forEach((c, i) => {
      c.addEventListener('click', () => inspect(i));
      c.addEventListener('mouseenter', () => hot(i, true)); c.addEventListener('mouseleave', () => hot(i, false));
      c.addEventListener('focus', () => hot(i, true)); c.addEventListener('blur', () => hot(i, false));
    });
    spots.forEach((sp, i) => {
      sp.addEventListener('click', () => inspect(i));
      sp.addEventListener('mouseenter', () => hot(i, true)); sp.addEventListener('mouseleave', () => hot(i, false));
    });
    allBtn.addEventListener('click', () => {
      tour.forEach(clearTimeout);
      const left = checks.map((_, i) => i).filter(i => !done.has(i));
      tour = left.map((i, k) => setTimeout(() => inspect(i), reduce ? 0 : k * 420));
    });
    resetBtn.addEventListener('click', () => {
      tour.forEach(clearTimeout); done.clear(); order = [];
      checks.forEach(c => { c.classList.remove('rated'); c.querySelectorAll('.bx').forEach(b => b.classList.remove('on')); c.querySelector('[data-sr]').textContent = ''; });
      spots.forEach(sp => { sp.removeAttribute('data-rate'); sp.classList.remove('last', 'scan'); sp.querySelector('.lbl').textContent = checks[+sp.dataset.i].querySelector('.nm').firstChild.textContent; });
      bay.removeAttribute('data-anim'); update(); checks[0].focus();
    });
  }

  document.querySelectorAll('.track').forEach(track => {
    const car = track.querySelector('.nova'), items = [...track.querySelectorAll('.line li')];
    let dots = [], vertical = false, cur = null, target = 0, raf = 0, idle;
    const measure = () => {
      vertical = matchMedia('(max-width:900px)').matches;
      dots = items.map(li => vertical ? li.offsetTop + 14 : li.offsetLeft + 10);
    };
    const place = v => {
      car.style.transform = vertical ? `translateY(${v}px) rotate(90deg)` : `translateX(${v - 29}px)`;
      items.forEach((li, k) => li.classList.toggle('passed', v >= dots[k] - 6));
    };
    const want = () => {
      const r = track.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.3 + r.height)));
      return dots[0] + p * (dots[dots.length - 1] - dots[0]);
    };
    const tick = () => {
      raf = 0;
      const d = target - cur;
      if (Math.abs(d) < 0.5) { cur = target; place(cur); track.classList.remove('moving'); return; }
      cur += d * 0.12; place(cur); track.classList.add('moving');
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => { target = want(); if (!raf) raf = requestAnimationFrame(tick); };
    measure();
    if (reduce) { place(dots[dots.length - 1]); return; }
    track.classList.add('live');
    cur = target = want(); place(cur);
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { addEventListener('scroll', onScroll, { passive: true }); onScroll(); }
      else removeEventListener('scroll', onScroll);
    }).observe(track);
    addEventListener('resize', () => { clearTimeout(idle); idle = setTimeout(() => { measure(); cur = target = want(); place(cur); }, 150); });
  });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
      gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="m12 16 4-5"/>',
      belt: '<circle cx="7" cy="12" r="3.5"/><circle cx="17" cy="12" r="3.5"/><path d="M7 8.5h10M7 15.5h10"/>',
      wrench: '<path d="M14 6a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3l8-8a4 4 0 0 0-2-2z"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
      car: '<path d="M4 16v-4l2-5h12l2 5v4M3 16h18M7 16v2M17 16v2"/>'
    };
    const CYCLE = [['Oil changes', 'drop'], ['30/60/90K services', 'gauge'], ['Timing belts', 'belt'], ['Repairs & estimates', 'wrench'], ['Free 9-point inspection', 'list']];
    document.querySelectorAll('a[href^="tel"]').forEach(a => { a.dataset.tag ||= 'Call Nell'; a.dataset.tagIcon = 'phone'; });
    document.querySelectorAll('[data-planner]').forEach(el => { el.dataset.tag = 'Roll your miles'; el.dataset.tagIcon = 'gauge'; });
    document.querySelectorAll('.check,.spot').forEach(el => { el.dataset.tagIcon = 'search'; });
    document.querySelectorAll('.track').forEach(el => { el.dataset.tag = "Nell's road"; el.dataset.tagIcon = 'car'; });
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const pill = tag.firstChild, svg = pill.querySelector('svg'), txt = pill.querySelector('.ctag-txt');
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; svg.innerHTML = I[icon] || I.wrench;
      if (!reduce) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * 0.9));
      tag.style.transform = `translate3d(${x + 16}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      const hide = t && t.closest('input,textarea,select,.drawer');
      tag.classList.toggle('on', !hide);
      const el = t && t.closest('[data-tag]');
      if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
  }

  document.querySelectorAll('[data-demo-form]').forEach(box => {
    const form = box.querySelector('form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll('[required]').forEach(input => {
        const field = input.closest('.field'), bad = !input.value.trim();
        field.classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad);
        if (bad && !first) first = input;
      });
      if (first) { first.focus(); return; }
      box.classList.add('sent');
      box.querySelector('.done').focus();
    });
  });
})();
