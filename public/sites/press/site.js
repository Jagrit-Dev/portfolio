
const PROCESSES = {
  spot: { name: 'Spot color', short: 'Spot<span class="long"> color</span>', say: '<b>1–8 spot colors in a single pass.</b> The 1–8 spot color is a great option for any size run.',
    first: '<b>1 spot color.</b> Where we started: one small 1 color press, in 1972.' },
  process: { name: 'Four color process', short: '4 color', say: '<b>Four color process in a single pass.</b> A great option for medium to long runs.' },
  foil: { name: 'Foil stamp', short: 'Foil', say: '<b>That extra “pop” to make your product stand out.</b> Foil versus ink, for a rich, vibrant metallic look.' },
  digital: { name: 'Digital', short: 'Digital', say: '<b>No plates, no dies, no minimum order!</b> Near photographic quality with fade resistant color, custom cut to pretty much any shape. Ideal for small to medium size runs.' },
};
const SPOT_INKS = ['#17171B', '#C8235E', '#0E8FB8', '#F2C230', '#2E8A57', '#E8772E', '#6B3FA0', '#B3261E'];
const CMYK = ['#00AEEF', '#EC008C', '#FFE600', '#17171B'];

const TYPES = [
  ['spot', '1–8 color spot color', 'Flexographic, in a single pass'],
  ['process', '4 color process', 'For medium to long runs'],
  ['foil', 'Foil stamp', 'A rich, vibrant metallic look'],
  ['digital', 'Digital', 'No plates, no dies, no minimum'],
  ['numbered', 'Consecutive numbering', 'Every label its own number'],
  ['thermal', 'Thermal', 'For thermal printers'],
  ['direct', 'Direct thermal', 'Prints with heat, no ribbon'],
  ['barcode', 'Bar code', 'Printed ready to scan'],
];

const TIMELINE = [
  ['1972', 'A shed in Millbrook', 'Tabwell Labels starts with one small 1 color press. Two people, mostly supplying local shops.'],
  ['1990', 'Ray Holt joins', 'Ray joins the company as a pressman.'],
  ['1998', 'Ray buys Tabwell', 'And the company stays family owned.'],
  ['Today', 'A full line of labels', 'From a 1 color press to a full line of ink and foil stamp labels, for customers throughout the US.'],
];

const QUOTES = [
  ['They rang me about a typo on my own artwork before they printed five thousand of it.', 'Dana', 'Northlight Soap'],
  ['Same green on the tenth order as on the first. That is all I ever wanted from a label.', 'Jonas', 'Quarry Road Coffee'],
  ['I asked for two hundred and nobody sighed.', 'Stella', 'Alder Honey'],
];

if (typeof module !== 'undefined') module.exports = { PROCESSES, SPOT_INKS, CMYK, TYPES, TIMELINE, QUOTES };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  $$('[data-press]').forEach(press => {
    const modes = $$('[data-mode]', press), range = $('input[type=range]', press), val = $('.val', press), say = $('.say', press),
      stations = $$('.st', press), status = $('.status', press), track = $('.track', press), opts = $$('[data-opt]', press), send = $('[data-send]', press);
    const state = { mode: 'spot', n: 4, k: 4, num: true, bar: false, base: 412 };
    let timer = null;

    const paint = () => {
      const { mode, n, k } = state;
      press.dataset.mode = mode; press.dataset.n = n; press.dataset.k = k;
      press.classList.toggle('num', state.num); press.classList.toggle('bar', state.bar);
      modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
      stations.forEach((s, i) => {
        let ink = null;
        if (mode === 'spot' && i < n) ink = SPOT_INKS[i];
        if (mode === 'process' && i < 4) ink = i < k ? CMYK[i] : 'off';
        if (mode === 'foil' && i < 3) ink = i < 2 ? SPOT_INKS[i] : 'foil';
        s.classList.toggle('on', !!ink && ink !== 'off'); s.classList.toggle('foil', ink === 'foil');
        s.style.setProperty('--k', ink && ink !== 'off' && ink !== 'foil' ? ink : 'transparent');
      });
      const used = mode === 'spot' ? n : mode === 'process' ? 4 : mode === 'foil' ? 3 : 0;
      status.textContent = mode === 'digital' ? 'No plates. No dies.' : mode === 'foil' ? '2 inks and a foil station' : `${used} of 8 stations inking`;
      val.textContent = mode === 'spot' ? n : mode === 'process' ? 'CMYK' : mode === 'foil' ? '2 + foil' : 'Full color';
      range.value = n; range.disabled = mode !== 'spot'; press.querySelector('.row label').textContent = mode === 'spot' ? 'Spot colors' : 'Inks'; range.setAttribute('aria-valuetext', `${n} spot color${n > 1 ? 's' : ''}`);
      say.innerHTML = mode === 'spot' && n === 1 ? PROCESSES.spot.first : PROCESSES[mode].say;
      $$('.no', press).forEach((t, i) => { t.textContent = `No. ${String(state.base + i).padStart(4, '0')}`; });
      opts.forEach(o => o.setAttribute('aria-pressed', state[o.dataset.opt]));
    };
    const summary = () => {
      const p = state.mode === 'spot' ? `Spot color, ${state.n} color${state.n > 1 ? 's' : ''}` : PROCESSES[state.mode].name;
      return [p, state.mode === 'digital' && 'custom shape', state.num && 'consecutive numbering', state.bar && 'bar code'].filter(Boolean).join(', ');
    };

    modes.forEach(b => b.addEventListener('click', () => {
      clearInterval(timer); state.mode = b.dataset.mode;
      if (state.mode === 'process' && !still) { state.k = 1; timer = setInterval(() => { state.k++; paint(); if (state.k >= 4) clearInterval(timer); }, 420); } else state.k = 4;
      paint();
    }));
    range.addEventListener('input', () => { state.n = +range.value; paint(); });
    opts.forEach(o => o.addEventListener('click', () => { state[o.dataset.opt] = !state[o.dataset.opt]; paint(); }));
    track.addEventListener('animationiteration', e => { if (e.target !== track) return; state.base++; $$('.no', press).forEach((t, i) => { t.textContent = `No. ${String(state.base + i).padStart(4, '0')}`; }); });
    const stage = $('.stage', press);
    stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); press.style.setProperty('--sx', ((e.clientX - r.left) / r.width).toFixed(3)); });
    send.addEventListener('click', () => {
      const f = $('#f-specs'), p = $('#f-process');
      if (f) { f.value = summary(); f.closest('.field').hidden = false; }
      if (p) p.value = state.mode;
    });
    paint();
  });

  $$('.stk').forEach(st => {
    let sx = 0, sy = 0, ox = 0, oy = 0, id = null;
    st.addEventListener('pointerdown', e => { id = e.pointerId; st.setPointerCapture(id); sx = e.clientX - ox; sy = e.clientY - oy; st.classList.add('drag'); });
    st.addEventListener('pointermove', e => { if (e.pointerId !== id) return; ox = e.clientX - sx; oy = e.clientY - sy; st.style.translate = `${ox}px ${oy}px`; });
    const up = () => { id = null; st.classList.remove('drag'); };
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.target.classList.contains('steps')) { if (e.isIntersecting) { e.target.classList.add('live'); io.unobserve(e.target); } }
      else e.target.classList.toggle('live', e.isIntersecting);
    }), { rootMargin: '0px 0px -15% 0px' });
    $$('.roll,.steps').forEach(el => io.observe(el));
  } else $$('.roll,.steps').forEach(el => el.classList.add('live'));

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
      spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
      cut: '<circle cx="6" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M8.5 7.5 20 18M8.5 16.5 20 6"/>',
      star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
      quote: '<path d="M7 7h4v5a5 5 0 0 1-4 5M14 7h4v5a5 5 0 0 1-4 5"/>',
      label: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h6M7 14h10"/>'
    };
    const CYCLE = [['Labels that really stick!', 'star'], ['Flexo, 1–8 colors', 'drop'], ['Foil stamp', 'spark'], ['Digital, no minimum', 'cut'], ['Millbrook, Ohio since 1972', 'label']];
    $$('a[href^="tel"]').forEach(a => { a.dataset.tag = 'Call Tabwell'; a.dataset.tagIcon = 'phone'; });
    $$('a[href^="mailto"]').forEach(a => { a.dataset.tag = 'Email sales'; a.dataset.tagIcon = 'mail'; });
    $$('.press').forEach(el => { el.dataset.tag = 'Run it through the press'; el.dataset.tagIcon = 'drop'; });
    $$('.stk').forEach(el => { el.dataset.tag = 'Peel & drag me'; el.dataset.tagIcon = 'hand'; });
    $$('.sheet li').forEach(el => { el.dataset.tag = $('b', el).textContent; el.dataset.tagIcon = el.classList.contains('t-foil') ? 'spark' : 'label'; });
    $$('.timeline li').forEach(el => { el.dataset.tag = $('.yr', el).textContent; el.dataset.tagIcon = 'star'; });
    $$('.quotes li').forEach(el => { el.dataset.tag = 'From a Tabwell customer'; el.dataset.tagIcon = 'quote'; });
    $$('.steps li').forEach(el => { el.dataset.tag = 'Step ' + $('.n', el).textContent; el.dataset.tagIcon = 'cut'; });
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.label;
      if (!still) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !still) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (still || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = still ? 0 : Math.max(-10, Math.min(10, (x - px) * 1));
      tag.style.transform = `translate3d(${x + 16}px,${y + 20}px,0) rotate(${tilt - 3}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input,textarea,select,.drawer,.stk.drag')));
      const el = t && t.closest('[data-tag]');
      if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
    let sr = 0;
    addEventListener('scroll', () => { if (!seen || sr) return; sr = requestAnimationFrame(() => { sr = 0; const t = document.elementFromPoint(mx, my), el = t && t.closest('[data-tag]'); if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); } }); }, { passive: true });
  }

  $$('[data-demo-form]').forEach(box => {
    const form = $('form', box);
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      $$('[required]', form).forEach(input => {
        const bad = !input.value.trim();
        input.closest('.field').classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad);
        if (bad && !first) first = input;
      });
      const ph = $('#f-phone', form), em = $('#f-email', form), either = !ph.value.trim() && !em.value.trim();
      em.closest('.field').classList.toggle('bad', either); em.setAttribute('aria-invalid', either);
      if (either && !first) first = ph;
      if (first) { first.focus(); return; }
      box.classList.add('sent'); $('.receipt', box).focus();
    });
  });
}
